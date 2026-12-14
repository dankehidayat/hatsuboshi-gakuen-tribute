import { musicVideos, type MusicVideo } from './musicVideos';

export type MvLayout =
  | 'plate'
  | 'split'
  | 'diagonal'
  | 'poster'
  | 'stack'
  | 'strip'
  | 'vertical'
  | 'overlay'
  | 'diptych'
  | 'collage'
  | 'band'
  | 'ensemble'
  | 'remix';

export type MvTitleStyle =
  | 'sans'
  | 'serif'
  | 'jp'
  | 'outline'
  | 'stacked'
  | 'vertical'
  | 'offset';

export type MvAlign = 'left' | 'right' | 'center';
export type MvPlate = 'full' | 'medium' | 'small' | 'none';
export type MvPattern = 'none' | 'grid' | 'dots' | 'lines' | 'frame';
export type MvFrames = 'strip' | 'stack' | 'diagonal' | 'collage' | 'none';

export interface MvDesign {
  layout: MvLayout;
  title: MvTitleStyle;
  align: MvAlign;
  plate: MvPlate;
  pattern: MvPattern;
  frames: MvFrames;
}

const soloLayouts: MvLayout[] = [
  'plate',
  'split',
  'diagonal',
  'poster',
  'stack',
  'strip',
  'vertical',
  'overlay',
  'diptych',
  'collage',
];
const sharedLayouts: MvLayout[] = ['band', 'split', 'overlay'];
const ensembleLayouts: MvLayout[] = ['ensemble', 'stack'];
const remixLayouts: MvLayout[] = ['remix', 'strip'];
const titles: MvTitleStyle[] = ['sans', 'serif', 'jp', 'outline', 'stacked', 'vertical', 'offset'];
const aligns: MvAlign[] = ['left', 'right', 'center'];
const plates: MvPlate[] = ['full', 'medium', 'small'];
const patterns: MvPattern[] = ['none', 'grid', 'dots', 'lines', 'frame'];
const frames: MvFrames[] = ['strip', 'stack', 'diagonal', 'collage'];

const hash = (value: string) => {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
};

const base = (video: MusicVideo, index: number): MvDesign => {
  const seed = hash(video.id);
  const layouts =
    video.kind === 'solo'
      ? soloLayouts
      : video.kind === 'shared'
        ? sharedLayouts
        : video.kind === 'ensemble'
          ? ensembleLayouts
          : remixLayouts;
  return {
    layout: layouts[(index + seed) % layouts.length],
    title: titles[seed % titles.length],
    align: aligns[(seed >> 3) % aligns.length],
    plate: plates[(seed >> 5) % plates.length],
    pattern: patterns[(seed >> 7) % patterns.length],
    frames: frames[(seed >> 9) % frames.length],
  };
};

const overrides: Record<string, Partial<MvDesign>> = {
  // Hiro, the seven-work archive
  VJk2etK8I1w: { layout: 'collage', title: 'serif', align: 'left', plate: 'full', pattern: 'frame', frames: 'collage' },
  DLkNQgh4Ons: { layout: 'vertical', title: 'jp', align: 'center', plate: 'full', pattern: 'lines', frames: 'strip' },
  XLwmEuM0dIw: { layout: 'plate', title: 'sans', align: 'left', plate: 'full', pattern: 'none', frames: 'strip' },
  '82SGsHkhySg': { layout: 'diptych', title: 'sans', align: 'left', plate: 'medium', pattern: 'grid', frames: 'strip' },
  'lYafXo-rjU8': { layout: 'overlay', title: 'serif', align: 'center', plate: 'full', pattern: 'none', frames: 'collage' },
  // Key cast chapters
  T1GK55fsIhw: { layout: 'split', title: 'sans', align: 'left', plate: 'medium', pattern: 'grid', frames: 'strip' },
  Sq5Dj0U06vQ: { layout: 'diagonal', title: 'serif', align: 'right', plate: 'full', pattern: 'dots', frames: 'diagonal' },
  cHaEJgn4HYc: { layout: 'poster', title: 'sans', align: 'left', plate: 'medium', pattern: 'dots', frames: 'collage' },
  NkC8ahzYm3k: { layout: 'plate', title: 'serif', align: 'left', plate: 'full', pattern: 'frame', frames: 'strip' },
  UwA_4TafA_g: { layout: 'vertical', title: 'serif', align: 'left', plate: 'full', pattern: 'lines', frames: 'strip' },
  nKO8cTM9jrI: { layout: 'overlay', title: 'serif', align: 'left', plate: 'full', pattern: 'lines', frames: 'strip' },
  Ik1VyCRlAts: { layout: 'diagonal', title: 'jp', align: 'left', plate: 'full', pattern: 'lines', frames: 'diagonal' },
  Y_I_NOHVwzI: { layout: 'split', title: 'serif', align: 'right', plate: 'medium', pattern: 'frame', frames: 'strip' },
};

export const mvDesigns: Record<string, MvDesign> = Object.fromEntries(
  musicVideos.map((video, index) => [
    video.id,
    { ...base(video, index), ...overrides[video.id] },
  ]),
);

export const designForVideo = (id: string): MvDesign =>
  mvDesigns[id] ?? {
    layout: 'plate',
    title: 'sans',
    align: 'left',
    plate: 'full',
    pattern: 'none',
    frames: 'strip',
  };
