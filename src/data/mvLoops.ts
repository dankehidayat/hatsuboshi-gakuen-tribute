import loopData from './mvLoopData.json';
import { cast } from './cast';

export interface MvLoop {
  av1?: string;
  h264: string;
  poster: string;
  width: number;
  height: number;
  label: string;
}

export const mvLoops: Record<string, MvLoop> = {};

for (const [id, data] of Object.entries(loopData)) {
  mvLoops[id] = {
    h264: data.h264,
    poster: data.poster,
    width: data.width,
    height: data.height,
    label: id,
  };
}

for (const idol of cast) {
  mvLoops[idol.videoId] = idol.loop;
  const extra = idol.moreWorks?.[0];
  if (extra) {
    mvLoops[extra.videoId] = {
      av1: `/media/cast/${idol.slug}/more-loop.av1.mp4`,
      h264: `/media/cast/${idol.slug}/more-loop.h264.mp4`,
      poster: `/media/cast/${idol.slug}/more-loop.jpg`,
      width: 960,
      height: 540,
      label: extra.en,
    };
  }
}

export const loopFor = (id: string): MvLoop | undefined => mvLoops[id];
