import { cast } from './cast';

export type MusicVideoKind = 'solo' | 'shared' | 'ensemble' | 'remix';

export interface MusicVideo {
  id: string;
  jp: string;
  en: string;
  kind: MusicVideoKind;
  appearsIn: string[];
  year?: string;
}

const allExceptKanae = cast.filter((idol) => idol.slug !== 'kanae').map((idol) => idol.slug);

const v = (
  id: string,
  jp: string,
  en: string,
  kind: MusicVideoKind,
  appearsIn: string[],
  year?: string,
): MusicVideo => ({ id, jp, en, kind, appearsIn, year });

export const musicVideos: MusicVideo[] = [
  // Solo music videos
  v('T1GK55fsIhw', 'ファイティングマイウェイ', 'Fighting My Way', 'solo', ['saki'], '2024'),
  v('-6ukHEaeBzU', 'EGO', 'EGO', 'solo', ['saki'], '2025'),
  v('iiiLtE4w2pE', 'Wildest Flower', 'Wildest Flower', 'solo', ['saki'], '2026'),
  v('Sq5Dj0U06vQ', 'Luna say maybe', 'Luna say maybe', 'solo', ['temari'], '2024'),
  v('QYgxhkq7Xos', 'Unhappy Light', 'Unhappy Light', 'solo', ['temari'], '2025'),
  v('PE_iyDsY5xM', '一体いつから', 'Itsu kara', 'solo', ['temari'], '2026'),
  v('cHaEJgn4HYc', '世界一可愛い私', 'Sekaiichi Kawaii Watashi', 'solo', ['kotone'], '2024'),
  v('yS-fsWrARw8', 'ふわふわ', 'Fuwafuwa', 'solo', ['kotone'], '2025'),
  v('WCDLyXJgbIo', '自己肯定感爆上げ↑↑しゅきしゅきソング', 'Jiko Kouteikan Bakuage Song', 'solo', ['kotone'], '2026'),
  v('m4VahiqP9vA', '白線', 'Hakusen', 'solo', ['lilja'], '2024'),
  v('LNFkXBmr44g', 'Fragile Heart', 'Fragile Heart', 'solo', ['lilja'], '2025'),
  v('R9PEnLmv6zI', 'Atmosphere', 'Atmosphere', 'solo', ['lilja'], '2026'),
  v('O0Ylv6GNWMQ', 'Tame-Lie-One-Step', 'Tame-Lie-One-Step', 'solo', ['sumika'], '2025'),
  v('IwWo55RUPCc', 'Kira Kira', 'Kira Kira', 'solo', ['sumika'], '2026'),
  v('YzBr_c61TsU', 'Love & Joy', 'Love & Joy', 'solo', ['sumika'], '2026'),
  v('NkC8ahzYm3k', 'Wonder Scale', 'Wonder Scale', 'solo', ['china'], '2024'),
  v('scgbx2NKyjY', '日々、発見的ステップ！', 'Hibi, Hakken-teki Step!', 'solo', ['china'], '2024'),
  v('9tMj2ytElGo', 'ときめきのソルフェージュ', 'Tokimeki no Solfege', 'solo', ['china'], '2025'),
  v('WxFmsuy4nrM', '空と約束', 'Sora to Yakusoku', 'solo', ['china'], '2026'),
  v('VJk2etK8I1w', '光景', 'Koukei', 'solo', ['hiro'], '2024'),
  v('DLkNQgh4Ons', 'メクルメ', 'Mekurume', 'solo', ['hiro'], '2024'),
  v('XLwmEuM0dIw', 'サンフェーデッド', 'Sunfaded', 'solo', ['hiro'], '2026'),
  v('82SGsHkhySg', 'コンテンポラリのダンス', 'Contemporary no Dance', 'solo', ['hiro'], '2026'),
  v('lYafXo-rjU8', 'め', 'Me', 'solo', ['hiro'], '2026'),
  v('FL-NhmFGQYw', 'The Rolling Riceball', 'The Rolling Riceball', 'solo', ['ume'], '2024'),
  v('YbyjjPC6wUQ', '金の斧、銀の斧、エメラルドの斧', 'Kin no Ono, Gin no Ono, Emerald no Ono', 'solo', ['ume'], '2025'),
  v('zpDB6GzOXq0', '真っ白いページと水彩の主人公', 'Masshiroi Page to Suisai no Shujinkou', 'solo', ['ume'], '2026'),
  v('a1cspozHmeQ', 'つよつよ最強エクササイズ', 'Tsuyotsuyo Saikyou Exercise', 'solo', ['ume'], '2026'),
  v('E74wm1P6CPI', 'ツキノカメ', 'Tsukinokame', 'solo', ['misuzu'], '2025'),
  v('AbxzlgJTM-I', 'VEIL', 'VEIL', 'solo', ['misuzu'], '2026'),
  v('X1xcOhkgc4c', 'ヨルニテ', 'Yorunite', 'solo', ['misuzu'], '2026'),
  v('Y_I_NOHVwzI', 'メタモルフォーゼ', 'Metamorphose', 'solo', ['kanae'], '2026'),
  v('nKO8cTM9jrI', '見て', 'Mite', 'solo', ['mao'], '2025'),
  v('J8fGYM03jsU', 'Top Secret', 'Top Secret', 'solo', ['mao'], '2026'),
  v('4AcOcsvGluY', 'Fluorite', 'Fluorite', 'solo', ['mao'], '2026'),
  v('ND5MsmApfTE', 'clumsy trick', 'clumsy trick', 'solo', ['rinami'], '2025'),
  v('szxn42peP3M', '36℃ U・B・U', '36°C U.B.U', 'solo', ['rinami'], '2026'),
  v('7i27l7uvTd4', '歌声は君いろ', 'Utagoe wa Kimi Iro', 'solo', ['rinami'], '2026'),
  v('XUGo3ifkaiU', 'L.U.V (石濱翔 Remix)', 'L.U.V (Ishihama Sho Remix)', 'remix', ['rinami'], '2026'),
  v('UwA_4TafA_g', '小さな野望', 'Chiisana Yabou', 'solo', ['sena'], '2024'),
  v('ZhIlyzx9pK8', 'Choo Choo Choo', 'Choo Choo Choo', 'solo', ['sena'], '2025'),
  v('Mdyk3h5-TQE', 'Roar', 'Roar', 'solo', ['sena'], '2026'),
  v('afh9Sq0Dtq4', '赤裸々', 'Sekirara', 'solo', ['sena'], '2026'),
  v('Ik1VyCRlAts', 'クライアイ', 'Kuraiai', 'solo', ['tsubame'], '2026'),
  v('0ZWUdwVQOJA', '理論武装して', 'Riron Busou shite', 'solo', ['tsubame'], '2026'),

  // Shared music videos
  v('RVazZ92UGL8', 'がむしゃらに行こう！', 'Gamushara ni Ikou!', 'shared', ['saki', 'temari', 'kotone'], '2024'),
  v('SPXHpau0jJI', '雨上がりのアイリス', 'Ameagari no Iris', 'shared', ['saki', 'temari', 'kotone'], '2026'),
  v('E8G7BMd2a7g', '冠菊', 'Kanmuri Kiku', 'shared', ['saki', 'kotone', 'lilja'], '2025'),
  v('CcA49B2t7j4', '桜フォトグラフ', 'Sakura Photograph', 'shared', ['saki', 'lilja', 'sumika'], '2025'),
  v('hSg9Yb28vZA', 'Agitato', 'Agitato', 'shared', ['saki', 'lilja', 'ume'], '2026'),
  v('8YNzp2vRS9I', '仮装狂騒曲', 'Kasou Kyousoukyoku', 'shared', ['temari', 'china', 'hiro'], '2024'),
  v('ZnUy-qYDhAo', '雪解けに', 'Yukidoke ni', 'shared', ['temari', 'china', 'mao'], '2025'),
  v('ebTsJRw7e0c', 'ねえ、言っちゃうよ。', 'Nee, Icchau yo.', 'shared', ['temari', 'misuzu', 'sena'], '2026'),
  v('MXWTuX-QC00', 'White Night! White Wish!', 'White Night! White Wish!', 'shared', ['kotone', 'lilja', 'ume'], '2025'),
  v('QulHtowM_6o', 'ときめきエモーション', 'Tokimeki Emotion', 'shared', ['lilja', 'sumika'], '2024'),
  v('NBJ67a459u8', 'Howling over the World', 'Howling over the World', 'shared', ['lilja', 'china', 'rinami'], '2026'),
  v('Z-LWjF5J6Mw', 'キミとセミブルー', 'Kimi to Semi Blue', 'shared', ['sumika', 'mao', 'rinami'], '2026'),
  v('dp-x87l413o', 'ミラクルナナウ(ﾟ∀ﾟ)！', 'Miracle Nanau!', 'shared', ['sumika', 'hiro', 'mao'], '2024'),
  v('qwfpgEhngVI', 'みちなるひろがる', 'Michinaru Hirogaru', 'shared', ['china', 'hiro'], '2026'),
  v('AON5aAVG3QU', 'ハッピーミルフィーユ', 'Happy Mille-feuille', 'shared', ['hiro', 'rinami', 'sena'], '2025'),
  v('j38KXTf08Rs', 'ENDLESS DANCE', 'ENDLESS DANCE', 'shared', ['ume', 'misuzu', 'sena'], '2024'),
  v('qmTXRvV7Dk4', 'わかし・さわがし・スカパンク', 'Wakashi Sawagashi Ska Punk', 'shared', ['ume', 'misuzu', 'sena'], '2025'),
  v('BLkCR5h_Sv4', 'Star-mine', 'Star-mine', 'shared', ['ume', 'misuzu', 'sena'], '2026'),
  v('z2WzTPOIWkE', 'SUGAR FLAVOR', 'SUGAR FLAVOR', 'shared', ['mao', 'rinami'], '2026'),
  v('kMGWOyHvOi0', 'アンバランス', 'Unbalance', 'shared', ['mao', 'tsubame'], '2024'),

  // Ensemble music videos
  v('O9oCfxSJXTY', 'ガラクタロード', 'Garakuta Road', 'ensemble', allExceptKanae, '2026'),
  v('TZ7LwdN--FI', '標', 'Shirushi', 'ensemble', allExceptKanae, '2026'),
  v('l1T_2zCHTk0', 'Campus mode!!', 'Campus mode!!', 'ensemble', allExceptKanae, '2026'),

  // Official remixes
  v('UGFUHmpMZ7I', 'EGO (Nor Remix)', 'EGO (Nor Remix)', 'remix', ['saki'], '2026'),
  v('-P0WvzRp-ZI', 'Luna say maybe (gaburyu Remix)', 'Luna say maybe (gaburyu Remix)', 'remix', ['temari'], '2026'),
  v('e-6E34o9QmU', '仮装狂騒曲 (原口沙輔 Remix)', 'Kasou Kyousoukyoku (Sasuke Haraguchi Remix)', 'remix', ['temari', 'china', 'hiro'], '2026'),
  v('VRuCluZFeBU', 'Yellow Big Bang！ (cosMo＠暴走P Remix)', 'Yellow Big Bang! (cosMo@Bousou-P Remix)', 'remix', ['kotone'], '2026'),
  v('2V8Jicraa_M', '白線 (やしきん Remix)', 'Hakusen (Yashikin Remix)', 'remix', ['lilja'], '2026'),
  v('AUqf24HCNk0', 'Kira Kira (r-906 Remix)', 'Kira Kira (r-906 Remix)', 'remix', ['sumika'], '2026'),
  v('OgifeukdXnU', 'ミラクルナナウ(ﾟ∀ﾟ)！ (佐藤貴文 Remix)', 'Miracle Nanau! (Takafumi Sato Remix)', 'remix', ['sumika', 'hiro', 'mao'], '2026'),
  v('xOrm8rPXdOk', '憧れをいっぱい (Tomggg Remix)', 'Akogare wo Ippai (Tomggg Remix)', 'remix', ['china'], '2026'),
  v('byvZ-mQcKcU', 'メクルメ (PAS TASTA Remix)', 'Mekurume (PAS TASTA Remix)', 'remix', ['hiro'], '2026'),
  v('BdLHmP0QTo4', 'The Rolling Riceball (LindaAI-CUE Remix)', 'The Rolling Riceball (LindaAI-CUE Remix)', 'remix', ['ume'], '2026'),
  v('yYxEvHKhQCA', 'ツキノカメ (Shinpei Nasuno Remix)', 'Tsukinokame (Shinpei Nasuno Remix)', 'remix', ['misuzu'], '2026'),
  v('XV3piOXbFPs', 'Feel Jewel Dream (James Landino Remix)', 'Feel Jewel Dream (James Landino Remix)', 'remix', ['mao'], '2026'),
  v('FFQJpcD9wg4', 'Cosmetic (REDALiCE Remix)', 'Cosmetic (REDALiCE Remix)', 'remix', ['sena'], '2026'),
];

const order: Record<MusicVideoKind, number> = {
  solo: 0,
  shared: 1,
  ensemble: 2,
  remix: 3,
};

export const videosFor = (slug: string): MusicVideo[] =>
  musicVideos
    .filter((video) => video.appearsIn.includes(slug))
    .sort((a, b) => order[a.kind] - order[b.kind] || (a.year ?? '').localeCompare(b.year ?? '') || a.en.localeCompare(b.en));

export const kindLabel: Record<MusicVideoKind, string> = {
  solo: 'Solo music video',
  shared: 'Shared music video',
  ensemble: 'Ensemble music video',
  remix: 'Official remix',
};

export const thumbFor = (id: string) => `/media/cast/videos/${id}.webp`;
