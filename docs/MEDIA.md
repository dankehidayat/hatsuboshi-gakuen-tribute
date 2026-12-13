# Media record

Source map for official portraits, stills, loops, and audio passages. These
values are production notes only. They must never be rendered on the page.

Machine-readable copies: `scripts/cast-media-manifest.json` and
`scripts/media-manifest.json`.

## Cast portraits

Official transparent PNGs from `gakuen.idolmaster-official.jp`, converted with
`sharp` to WebP at 690 px and 420 px. Saki uses the idol index portrait; the
others use `/idol/<slug>/default.png`.

## Cast source uploads

All sources are official Hatsuboshi Gakuen uploads. The 720p downloads are
video-only AV1. Audio passages come from the official audio uploads.

| Idol | Film | Video ID |
|---|---|---|
| Saki Hanami | Fighting My Way | `T1GK55fsIhw` |
| Temari Tsukimura | Luna say maybe | `Sq5Dj0U06vQ` |
| Kotone Fujita | 世界一可愛い私 | `cHaEJgn4HYc` |
| Lilja Katsuragi | 白線 | `m4VahiqP9vA` |
| Sumika Shiun | キミとセミブルー | `Z-LWjF5J6Mw` |
| China Kuramoto | Wonder Scale | `NkC8ahzYm3k` |
| Hiro Shinosawa | め | `lYafXo-rjU8` |
| Ume Hanami | The Rolling Riceball | `FL-NhmFGQYw` |
| Misuzu Hataya | ツキノカメ | `E74wm1P6CPI` |
| Kanae Hiwatari | メタモルフォーゼ | `Y_I_NOHVwzI` |
| Mao Arimura | 見て | `nKO8cTM9jrI` |
| Rinami Himesaki | SUGAR FLAVOR | `z2WzTPOIWkE` |
| Sena Juo | 小さな野望 | `UwA_4TafA_g` |
| Tsubame Amaya | クライアイ | `Ik1VyCRlAts` |

`SUGAR FLAVOR` is an official duet with Mao Arimura.

## Cast stills

1600 px wide WebP, quality 82. Extracted with ffmpeg, converted with `sharp`.
All are 1600 x 900 except Mao, 1600 x 680 from a 2.39:1 source.

| Room | `still-01` | `still-02` | `still-03` | `still-04` | `still-05` | `still-06` |
|---|---|---|---|---|---|---|
| Saki | 20 s | 130 s | 65 s | 100 s | 170 s | 185 s |
| Temari | 39.9 s | 132.9 s | 80 s | 110 s | 180 s | 230 s |
| Kotone | 23.8 s | 131 s | 70 s | 100 s | 190 s | 220 s |
| Lilja | 10.9 s | 130.5 s | 60 s | 95 s | 175 s | 205 s |
| Sumika | 59 s | 177.2 s | 100 s | 140 s | 210 s | 225 s |
| China | 27.3 s | 191.3 s | 90 s | 140 s | 230 s | 260 s |
| Hiro | 45 s | 178 s | 100 s | 140 s | 240 s | 275 s |
| Ume | 67.1 s | 143.9 s | 35 s | 100 s | 175 s | 185 s |
| Misuzu | 85.2 s | 199 s | 45 s | 130 s | 240 s | 270 s |
| Kanae | 61.5 s | 143.4 s | 30 s | 100 s | 180 s | 195 s |
| Mao | 45.8 s | 244.4 s | 100 s | 170 s | 210 s | 280 s |
| Rinami | 28.2 s | 112.8 s | 60 s | 90 s | 150 s | 180 s |
| Sena | 81.3 s | 211.5 s | 40 s | 130 s | 270 s | 310 s |
| Tsubame | 10.6 s | 159.3 s | 60 s | 120 s | 190 s | 205 s |

## Cast loops

Silent AV1 and H.264 MP4 with a JPEG poster, encoded with the `web-video` skill.
Each loop is 10 seconds. All are 960 x 540 except Mao, 960 x 408.

| Room | Start |
|---|---|
| Saki | 18 s |
| Temari | 38 s |
| Kotone | 20 s |
| Lilja | 8 s |
| Sumika | 55 s |
| China | 24 s |
| Hiro | 42 s |
| Ume | 64 s |
| Misuzu | 82 s |
| Kanae | 60 s |
| Mao | 42 s |
| Rinami | 108 s |
| Sena | 78 s |
| Tsubame | 8 s |

## Cast audio

Each passage is 60 seconds, 96 kbps stereo MP3, with a 1.5 s fade in and a 5 s
fade out.

| Room | Start |
|---|---|
| Saki | 30 s |
| Temari | 35 s |
| Kotone | 30 s |
| Lilja | 30 s |
| Sumika | 40 s |
| China | 35 s |
| Hiro | 40 s |
| Ume | 30 s |
| Misuzu | 40 s |
| Kanae | 35 s |
| Mao | 40 s |
| Rinami | 30 s |
| Sena | 45 s |
| Tsubame | 30 s |

## Hiro archive

The seven-work archive keeps the earlier media set. Source map:
`scripts/media-manifest.json` and the tables below.

| Work | Video ID | Use |
|---|---|---|
| 光景 | `VJk2etK8I1w` | Stills, loop, audio |
| メクルメ | `DLkNQgh4Ons` | Stills, loop, audio |
| コントラスト | `4a6oeXjh8-E` | Audio only |
| サンフェーデッド | `XLwmEuM0dIw` | Stills, loop, audio |
| コンテンポラリのダンス | `82SGsHkhySg` | Stills, loop, audio |
| め | `lYafXo-rjU8` | Stills, loops, audio |
| みちなるひろがる | `qwfpgEhngVI` | Still, loop, audio |

Stills: 光景 40.8 / 68 / 95.2 / 155; メクルメ 45.6 / 91; サンフェーデッド
40 / 93 / 107 / 192; コンテンポラリのダンス 60 / 95; め 45 / 158 / 178;
みちなるひろがる 20.5, crop `1920:960:0:60`.

Loops: 光景 148 to 160; メクルメ 42 to 54; サンフェーデッド 156 to 169, crop
`960:720:160:0`; コンテンポラリのダンス 58 to 70; め 42 to 54; め closing
garden 263 to 272; みちなるひろがる 176 to 188, crop `1920:960:0:60`.

Audio: 光景 40, メクルメ 30, コントラスト 25, サンフェーデッド 45,
コンテンポラリのダンス 35, め 40, みちなるひろがる 35. Each is 60 seconds,
128 kbps stereo, with a 1.5 s fade in and a 5 s fade out.

## Rules

- Stills, portraits, and loops are official material used for identification and
  commentary. Rights remain with Bandai Namco Entertainment, ASOBINOTES, and the
  respective creators.
- No drawn likeness, generated frame, or reconstructed shot.
- No visible timecodes, durations, cut notes, or production copy.
- No YouTube iframe. Watch and Profile link to the official pages.
- Cast audio starts muted on room entry. Every loop is silent and local.
- Only one passage plays at a time.

## Cast secondary works

A second official work for every idol except Hiro, who already has the seven-work archive. Two stills per work, 1600 px wide WebP, quality 82. Most are 1600 x 900. China and Ume source art tracks are 720 x 720; China is cropped from the right side to remove the credits panel, and Ume `more-02` is a face detail.

| Idol | Work | Video ID | Label | `more-01` | `more-02` |
|---|---|---|---|---|---|
| Saki Hanami | Wildest Flower | `iiiLtE4w2pE` | Official art track | 54.512 s | 118.11 s |
| Temari Tsukimura | Unhappy Light | `QYgxhkq7Xos` | Another official film | 75.362 s | 163.285 s |
| Kotone Fujita | ふわふわ | `yS-fsWrARw8` | Another official film | 71.987 s | 155.973 s |
| Lilja Katsuragi | Fragile Heart | `LNFkXBmr44g` | Another official film | 73.337 s | 158.898 s |
| Sumika Shiun | Tame-Lie-One-Step | `O0Ylv6GNWMQ` | Another official film | 72.072 s | 156.156 s |
| China Kuramoto | 日々、発見的ステップ！ | `scgbx2NKyjY` | Official art track | 60 s, right upper crop | 60 s, right lower crop |
| Ume Hanami | つよつよ最強エクササイズ | `a1cspozHmeQ` | Official art track | 55.344 s | 55 s, face detail |
| Misuzu Hataya | VEIL | `AbxzlgJTM-I` | Another official film | 63.913 s | 138.477 s |
| Kanae Hiwatari | Campus mode!! | `l1T_2zCHTk0` | Ensemble film | 76.537 s | 165.831 s |
| Mao Arimura | Top Secret | `J8fGYM03jsU` | Another official film | 51.025 s | 110.554 s |
| Rinami Himesaki | L.U.V (石濱翔 Remix) | `XUGo3ifkaiU` | Official visualiser | 79.38 s | 171.99 s |
| Sena Juo | Choo Choo Choo | `ZhIlyzx9pK8` | Another official film | 57.45 s | 124.475 s |
| Tsubame Amaya | Agitato | `hSg9Yb28vZA` | Ensemble film | 60.587 s | 131.273 s |

China and Ume are art tracks, not narrative films. Kanae and Tsubame use ensemble films. Rinami uses an official remix visualiser. The interface labels each one honestly.
