/**
 * The programme. Seven works by 篠澤広, verified against the official label,
 * the character page, and the publishing channel's own uploads.
 *
 * No rendered field carries a source time. Cutting times live in
 * scripts/media-manifest.json and are read only by the media script.
 */

export type Still = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Loop = {
  av1: string;
  h264: string;
  poster: string;
  width: number;
  height: number;
  label: string;
};

export type Work = {
  no: string;
  slug: string;
  jp: string;
  en: string;
  date: string;
  year: string;
  format: 'single' | 'birthday' | 'audio' | 'duet';
  formatLabel: string;
  writer?: string;
  videoId?: string;
  watchUrl?: string;
  watchLabel: 'Watch' | 'Listen';
  field: string;
  deep: string;
  accent: string;
  ink: string;
  lede: string;
  stills: Still[];
  loop?: Loop;
  closingLoop?: Loop;
  passage?: string;
  credits: string;
  swatches: [string, string, string, string];
};

const credit = (jp: string, kind = 'Official video') =>
  `${jp}. ${kind}. © Bandai Namco Entertainment Inc.`;

export const works: Work[] = [
  {
    no: '01',
    slug: 'koukei',
    jp: '光景',
    en: 'Koukei',
    date: '2024.09.25',
    year: '2024',
    format: 'single',
    formatLabel: '1st single',
    writer: '長谷川白紙',
    videoId: 'VJk2etK8I1w',
    watchUrl: 'https://www.youtube.com/watch?v=VJk2etK8I1w',
    watchLabel: 'Watch',
    field: '#cfe9df',
    deep: '#8fcfc4',
    accent: '#e8735f',
    ink: '#22302c',
    lede: 'The world arrives before she has a word for it. She looks back anyway.',
    stills: [
      {
        src: '/media/programme/koukei/still-01.webp',
        alt: 'Hiro in a mint paper collage of flowers, objects, and a crow.',
        width: 1600,
        height: 900,
      },
      {
        src: '/media/programme/koukei/still-02.webp',
        alt: 'A pale figure surrounded by cut flowers, frames, and collected objects.',
        width: 1200,
        height: 675,
      },
      {
        src: '/media/programme/koukei/still-03.webp',
        alt: 'A teal matrix of leaves and small flowers with a figure at its edge.',
        width: 1200,
        height: 675,
      },
      {
        src: '/media/programme/koukei/still-04.webp',
        alt: 'A dark cosmic field with a giant eye and a falling figure.',
        width: 1200,
        height: 675,
      },
    ],
    loop: {
      av1: '/media/programme/koukei/loop.av1.mp4',
      h264: '/media/programme/koukei/loop.h264.mp4',
      poster: '/media/programme/koukei/loop.jpg',
      width: 960,
      height: 540,
      label: 'The eye and the falling figure in 光景',
    },
    credits: credit('光景'),
    passage: '/media/programme/koukei/passage.mp3',
    swatches: ['#cfe9df', '#8fcfc4', '#e8735f', '#22302c'],
  },
  {
    no: '02',
    slug: 'mekurume',
    jp: 'メクルメ',
    en: 'Mekurume',
    date: '2024.12.21',
    year: '2024',
    format: 'birthday',
    formatLabel: 'Birthday single',
    writer: 'フロクロ',
    videoId: 'DLkNQgh4Ons',
    watchUrl: 'https://www.youtube.com/watch?v=DLkNQgh4Ons',
    watchLabel: 'Watch',
    field: '#0b0b0d',
    deep: '#1a1a1e',
    accent: '#ff2d8a',
    ink: '#f2f2ef',
    lede: 'She was kept, and she was hatching. The difference is the whole song.',
    stills: [
      {
        src: '/media/programme/mekurume/still-01.webp',
        alt: 'Close-up of Hiro\u2019s amber eyes under glitch lines.',
        width: 1600,
        height: 900,
      },
      {
        src: '/media/programme/mekurume/still-02.webp',
        alt: 'Stacked Japanese lyrics over white line drawings on a black screen.',
        width: 1200,
        height: 675,
      },
    ],
    loop: {
      av1: '/media/programme/mekurume/loop.av1.mp4',
      h264: '/media/programme/mekurume/loop.h264.mp4',
      poster: '/media/programme/mekurume/loop.jpg',
      width: 960,
      height: 540,
      label: 'The eye and scanline passage in メクルメ',
    },
    credits: credit('メクルメ', 'Official lyric video'),
    passage: '/media/programme/mekurume/passage.mp3',
    swatches: ['#0b0b0d', '#ff2d8a', '#35d0e0', '#f2f2ef'],
  },
  {
    no: '03',
    slug: 'contrast',
    jp: 'コントラスト',
    en: 'Contrast',
    date: '2025.03.19',
    year: '2025',
    format: 'audio',
    formatLabel: 'Single, audio only',
    videoId: '4a6oeXjh8-E',
    watchUrl: 'https://www.youtube.com/watch?v=4a6oeXjh8-E',
    watchLabel: 'Listen',
    field: '#f5f0e4',
    deep: '#2a2a2a',
    accent: '#111111',
    ink: '#111111',
    lede: 'She could do everything. Then she found the one thing she couldn\u2019t.',
    stills: [],
    credits: 'コントラスト. Official audio. © Bandai Namco Entertainment Inc.',
    passage: '/media/programme/contrast/passage.mp3',
    swatches: ['#111111', '#f5f0e4', '#2a2a2a', '#f5f0e4'],
  },
  {
    no: '04',
    slug: 'sunfaded',
    jp: 'サンフェーデッド',
    en: 'Sunfaded',
    date: '2026.01.28',
    year: '2026',
    format: 'single',
    formatLabel: '3rd single',
    writer: '長谷川白紙',
    videoId: 'XLwmEuM0dIw',
    watchUrl: 'https://www.youtube.com/watch?v=XLwmEuM0dIw',
    watchLabel: 'Watch',
    field: '#f5f0e4',
    deep: '#efe8d7',
    accent: '#e5892b',
    ink: '#2b2926',
    lede: 'She is watched, and she dances anyway. The light stays after she closes her eyes.',
    stills: [
      {
        src: '/media/programme/sunfaded/still-01.webp',
        alt: 'A manga panel from the music video: a girl and a crow on a utility wire, a speech bubble reading ひ.',
        width: 1200,
        height: 675,
      },
      {
        src: '/media/programme/sunfaded/still-02.webp',
        alt: 'The title card: SUNFADED in white across a window grid and a dark street.',
        width: 1200,
        height: 675,
      },
      {
        src: '/media/programme/sunfaded/still-03.webp',
        alt: 'Shattered glass carrying pieces of the girl\u2019s reflection.',
        width: 1200,
        height: 675,
      },
      {
        src: '/media/programme/sunfaded/still-04.webp',
        alt: 'The end card: SUNFADED over the wave mark, with the name set vertically.',
        width: 1200,
        height: 675,
      },
    ],
    loop: {
      av1: '/media/programme/sunfaded/loop.av1.mp4',
      h264: '/media/programme/sunfaded/loop.h264.mp4',
      poster: '/media/programme/sunfaded/loop.jpg',
      width: 960,
      height: 720,
      label: 'The figure walking through the print room in サンフェーデッド',
    },
    credits: credit('サンフェーデッド'),
    passage: '/media/programme/sunfaded/passage.mp3',
    swatches: ['#f5f0e4', '#e5892b', '#929fdd', '#2b2926'],
  },
  {
    no: '05',
    slug: 'contemporary',
    jp: 'コンテンポラリのダンス',
    en: 'contemporary dance',
    date: '2026.05.28',
    year: '2026',
    format: 'single',
    formatLabel: 'Single',
    videoId: '82SGsHkhySg',
    watchUrl: 'https://www.youtube.com/watch?v=82SGsHkhySg',
    watchLabel: 'Watch',
    field: '#f7efd7',
    deep: '#f0e2bd',
    accent: '#e94b35',
    ink: '#1c1c1c',
    lede: 'She would rather be unfinished than correct. Falling is not the end of the sentence.',
    stills: [
      {
        src: '/media/programme/contemporary/still-01.webp',
        alt: 'Hiro with one arm raised, drawn in thick lines on a flat cyan field.',
        width: 1600,
        height: 900,
      },
      {
        src: '/media/programme/contemporary/still-03.webp',
        alt: 'Hiro deadpan behind a mask, on a flat orange field.',
        width: 1200,
        height: 675,
      },
    ],
    loop: {
      av1: '/media/programme/contemporary/loop.av1.mp4',
      h264: '/media/programme/contemporary/loop.h264.mp4',
      poster: '/media/programme/contemporary/loop.jpg',
      width: 960,
      height: 540,
      label: 'The deadpan dance in コンテンポラリのダンス',
    },
    credits: credit('コンテンポラリのダンス'),
    passage: '/media/programme/contemporary/passage.mp3',
    swatches: ['#f7efd7', '#e94b35', '#2aa9c4', '#f08a2e'],
  },
  {
    no: '06',
    slug: 'me',
    jp: 'め',
    en: 'Me',
    date: '2026.09.20',
    year: '2026',
    format: 'single',
    formatLabel: 'Single',
    videoId: 'lYafXo-rjU8',
    watchUrl: 'https://www.youtube.com/watch?v=lYafXo-rjU8',
    watchLabel: 'Watch',
    field: '#fbf7ee',
    deep: '#f5eddf',
    accent: '#f2a7c3',
    ink: '#2b2926',
    lede: 'She is not asking to be understood. She is asking to be seen.',
    stills: [
      {
        src: '/media/programme/me/still-01.webp',
        alt: 'Hiro in a watercolour garden of flowers and eyes.',
        width: 1600,
        height: 900,
      },
      {
        src: '/media/programme/me/still-02.webp',
        alt: 'A white-line hand open among pastel flowers.',
        width: 1200,
        height: 675,
      },
      {
        src: '/media/programme/me/still-03.webp',
        alt: 'A giant eye with RGB fringing in a pale cloud field.',
        width: 1200,
        height: 675,
      },
    ],
    loop: {
      av1: '/media/programme/me/loop.av1.mp4',
      h264: '/media/programme/me/loop.h264.mp4',
      poster: '/media/programme/me/loop.jpg',
      width: 960,
      height: 540,
      label: 'The watercolour garden in め',
    },
    closingLoop: {
      av1: '/media/programme/me/garden.av1.mp4',
      h264: '/media/programme/me/garden.h264.mp4',
      poster: '/media/programme/me/garden.jpg',
      width: 720,
      height: 406,
      label: 'The live-action garden at the end of め',
    },
    credits: credit('め'),
    passage: '/media/programme/me/passage.mp3',
    swatches: ['#fbf7ee', '#f2a7c3', '#8fce72', '#8bd7e5'],
  },
  {
    no: '07',
    slug: 'duet',
    jp: 'みちなるひろがる',
    en: 'Unknown Unbound',
    date: '2026.01.27',
    year: '2026',
    format: 'duet',
    formatLabel: 'Duet with 倉本千奈',
    writer: 'いよわ',
    videoId: 'qwfpgEhngVI',
    watchUrl: 'https://www.youtube.com/watch?v=qwfpgEhngVI',
    watchLabel: 'Watch',
    field: '#f4e6cf',
    deep: '#e8d2b3',
    accent: '#e98a4a',
    ink: '#2b2926',
    lede: 'She dreamed the road would widen. Then someone took her hand.',
    stills: [
      {
        src: '/media/programme/duet/still-01.webp',
        alt: 'Two figures on a paper stage at dusk.',
        width: 1600,
        height: 800,
      },
    ],
    loop: {
      av1: '/media/programme/duet/loop.av1.mp4',
      h264: '/media/programme/duet/loop.h264.mp4',
      poster: '/media/programme/duet/loop.jpg',
      width: 960,
      height: 480,
      label: 'The two hands and the city in みちなるひろがる',
    },
    credits: credit('みちなるひろがる'),
    passage: '/media/programme/duet/passage.mp3',
    swatches: ['#f4e6cf', '#e98a4a', '#7ec8e3', '#1d2b4a'],
  },
];

export const bySlug = Object.fromEntries(works.map((work) => [work.slug, work])) as Record<
  string,
  Work
>;

export const thesis = works.find((work) => work.slug === 'contrast')!;
