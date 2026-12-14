import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const sourceDir = '/private/var/folders/8l/mmw6yvl11mnft67j0w1v_wyh0000gn/T/opencode/cast-mv-360';
const frameDir = path.join(root, 'public/media/cast/mv');
const tempDir = '/private/var/folders/8l/mmw6yvl11mnft67j0w1v_wyh0000gn/T/opencode/mv-frames-temp';
const sheetDir = '/private/var/folders/8l/mmw6yvl11mnft67j0w1v_wyh0000gn/T/opencode/mv-sheets';
fs.mkdirSync(tempDir, { recursive: true });
fs.mkdirSync(sheetDir, { recursive: true });

const source = fs.readFileSync(path.join(root, 'src/data/musicVideos.ts'), 'utf8');
const re = /v\('([^']+)',\s*'([^']*)',\s*'([^']*)',\s*'(solo|shared|ensemble|remix)'/g;
const videos = [];
for (const match of source.matchAll(re)) {
  videos.push({ id: match[1], jp: match[2], en: match[3], kind: match[4] });
}
console.log('videos', videos.length);

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const hex = (n) => n.toString(16).padStart(2, '0');
const toHex = (r, g, b) => `#${hex(Math.round(r))}${hex(Math.round(g))}${hex(Math.round(b))}`;
const rgbToHsl = (r, g, b) => {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      default: h = (r - g) / d + 4;
    }
    h /= 6;
  }
  return [h * 360, s, l];
};
const hslToRgb = (h, s, l) => {
  h = ((h % 360) + 360) % 360 / 360;
  if (s === 0) return [l * 255, l * 255, l * 255];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hue = (t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  return [hue(h + 1 / 3) * 255, hue(h) * 255, hue(h - 1 / 3) * 255];
};
const hslHex = (h, s, l) => {
  const [r, g, b] = hslToRgb(h, s, l);
  return toHex(r, g, b);
};

const frameRecords = {};
const themeRecords = {};
const missing = [];

for (const video of videos) {
  const src = path.join(sourceDir, `${video.id}.mp4`);
  if (!fs.existsSync(src)) {
    missing.push(video.id);
    continue;
  }
  const probe = JSON.parse(execFileSync('ffprobe', [
    '-v', 'error', '-show_entries', 'format=duration', '-of', 'json', src,
  ]).toString());
  const duration = Number(probe.format.duration);
  if (!Number.isFinite(duration) || duration < 10) {
    missing.push(video.id);
    continue;
  }
  const start = duration * 0.28;
  const end = duration * 0.62;
  const times = Array.from({ length: 8 }, (_, i) => start + (end - start) * (i / 7));
  const candidates = [];
  for (let i = 0; i < times.length; i += 1) {
    const png = path.join(tempDir, `${video.id}-${i}.png`);
    try {
      execFileSync('ffmpeg', [
        '-y', '-ss', String(times[i]), '-i', src, '-frames:v', '1',
        '-vf', 'scale=1200:-2', '-q:v', '2', png,
      ], { stdio: 'ignore' });
    } catch {
      continue;
    }
    const stats = await sharp(png).stats();
    const mean = stats.channels.slice(0, 3).reduce((sum, channel) => sum + channel.mean, 0) / 3;
    const darkPenalty = mean < 18 ? 1.2 : mean > 238 ? 1.2 : 0;
    const score = (stats.entropy ?? 0) + (stats.sharpness ?? 0) * 0.08 - darkPenalty;
    candidates.push({ png, time: times[i], score, dominant: stats.dominant });
  }
  if (candidates.length < 4) {
    missing.push(video.id);
    continue;
  }
  candidates.sort((a, b) => b.score - a.score);
  const chosen = candidates.slice(0, 4).sort((a, b) => a.time - b.time);
  const outDir = path.join(frameDir, video.id);
  fs.mkdirSync(outDir, { recursive: true });
  const frames = [];
  for (let i = 0; i < chosen.length; i += 1) {
    const name = `frame-${String(i + 1).padStart(2, '0')}.webp`;
    const out = path.join(outDir, name);
    await sharp(chosen[i].png).webp({ quality: 78 }).toFile(out);
    frames.push(`/media/cast/mv/${video.id}/${name}`);
  }
  frameRecords[video.id] = { range: [Math.round(start), Math.round(end)], frames };

  const dominant = chosen
    .map((c) => c.dominant)
    .sort((a, b) => {
      const sa = rgbToHsl(a.r, a.g, a.b)[1];
      const sb = rgbToHsl(b.r, b.g, b.b)[1];
      return sb - sa;
    })[0] ?? { r: 80, g: 80, b: 80 };
  const [h, s, l] = rgbToHsl(dominant.r, dominant.g, dominant.b);
  const fieldL = clamp(l, 0.2, 0.6);
  const fieldS = clamp(s, 0.3, 0.7);
  themeRecords[video.id] = {
    field: hslHex(h, fieldS, fieldL),
    ink: fieldL > 0.5 ? '#2b2926' : '#f5f0e4',
    accent: hslHex(h + 18, 0.72, 0.56),
    accent2: hslHex(h + 48, 0.62, 0.62),
  };

  const sheet = path.join(sheetDir, `${video.id}.jpg`);
  const tiles = await Promise.all(chosen.map(async (c, i) => ({
    input: await sharp(c.png).resize(300, 169, { fit: 'cover' }).toBuffer(),
    left: i * 300,
    top: 0,
  })));
  await sharp({ create: { width: 1200, height: 169, channels: 3, background: '#111111' } })
    .composite(tiles)
    .jpeg({ quality: 80 })
    .toFile(sheet);
  console.log(video.id, video.kind, Math.round(start), Math.round(end), frames.length);
}

const frameSource = `export interface MvFrameSet {
  range?: [number, number];
  frames: string[];
}

export const mvFrames: Record<string, MvFrameSet> = ${JSON.stringify(frameRecords, null, 2)};

export const framesFor = (id: string): string[] => mvFrames[id]?.frames ?? [];
`;
fs.writeFileSync(path.join(root, 'src/data/mvFrames.ts'), frameSource);

const themeSource = `export interface MvTheme {
  field: string;
  ink: string;
  accent: string;
  accent2: string;
}

export const mvThemes: Record<string, MvTheme> = ${JSON.stringify(themeRecords, null, 2)};

export const themeFor = (id: string): MvTheme =>
  mvThemes[id] ?? { field: '#2b2926', ink: '#f5f0e4', accent: '#e5892b', accent2: '#929fdd' };
`;
fs.writeFileSync(path.join(root, 'src/data/mvThemes.ts'), themeSource);

console.log('missing', missing.length, missing.join(', '));
