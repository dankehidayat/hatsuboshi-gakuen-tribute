export type IdolVariant =
  | 'score'
  | 'signal'
  | 'sticker'
  | 'window'
  | 'pool'
  | 'story'
  | 'garden'
  | 'comic'
  | 'ice'
  | 'letter'
  | 'call'
  | 'phone'
  | 'council'
  | 'ink';

const variants: Record<string, IdolVariant> = {
  saki: 'score',
  temari: 'signal',
  kotone: 'sticker',
  lilja: 'window',
  sumika: 'pool',
  china: 'story',
  hiro: 'garden',
  ume: 'comic',
  misuzu: 'ice',
  kanae: 'letter',
  mao: 'call',
  rinami: 'phone',
  sena: 'council',
  tsubame: 'ink',
};

export const variantFor = (slug: string): IdolVariant => variants[slug] ?? 'story';

export const titleStyleFor = (slug: string): IdolVariant => variants[slug] ?? 'story';
