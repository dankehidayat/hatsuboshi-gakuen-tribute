import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = '/private/var/folders/8l/mmw6yvl11mnft67j0w1v_wyh0000gn/T/opencode/cast-mv-360';
const src = fs.readFileSync('src/data/musicVideos.ts', 'utf8');
const ids = [...src.matchAll(/\bv\('([^']+)'/g)].map((m) => m[1]);
const outRoot = 'public/media/cast/mv';
const data = {};

const probe = (file, args) => execFileSync('ffprobe', ['-v','error',...args,file], { encoding: 'utf8' }).trim();

async function one(id) {
  const input = path.join(root, `${id}.mp4`);
  if (!fs.existsSync(input)) { console.log('missing', id); return; }
  const dir = path.join(outRoot, id);
  fs.mkdirSync(dir, { recursive: true });
  const mp4 = path.join(dir, 'loop.h264.mp4');
  const jpg = path.join(dir, 'loop.jpg');
  const dur = Number(probe(input, ['-show_entries','format=duration','-of','default=nw=1:nk=1']));
  const start = Math.max(1.5, Math.min(dur - 8, dur * 0.32));
  if (!fs.existsSync(mp4)) {
    execFileSync('ffmpeg', ['-nostdin','-y','-ss',String(start),'-i',input,'-t','6','-an','-vf','scale=640:-2,fps=24','-c:v','libx264','-crf','27','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart',mp4], { stdio: 'ignore' });
  }
  if (!fs.existsSync(jpg)) {
    execFileSync('ffmpeg', ['-nostdin','-y','-ss',String(start + 1),'-i',input,'-frames:v','1','-vf','scale=640:-2','-q:v','3',jpg], { stdio: 'ignore' });
  }
  const dims = probe(mp4, ['-select_streams','v:0','-show_entries','stream=width,height','-of','csv=p=0']).split(',');
  data[id] = { h264: `/media/cast/mv/${id}/loop.h264.mp4`, poster: `/media/cast/mv/${id}/loop.jpg`, width: Number(dims[0]), height: Number(dims[1]) };
  console.log('ok', id, data[id].width + 'x' + data[id].height);
}

let cursor = 0;
async function worker() { while (cursor < ids.length) { const id = ids[cursor++]; try { await one(id); } catch (e) { console.error('fail', id, e.message); } } }
await Promise.all(Array.from({ length: 4 }, worker));
fs.writeFileSync('src/data/mvLoopData.json', JSON.stringify(data, null, 2));
console.log('done', Object.keys(data).length);
