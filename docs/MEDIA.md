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

| Room | `still-01` | `still-02` |
|---|---|---|
| Saki | 20 s | 130 s |
| Temari | 39.9 s | 132.9 s |
| Kotone | 23.8 s | 131 s |
| Lilja | 10.9 s | 130.5 s |
| Sumika | 59 s | 177.2 s |
| China | 27.3 s | 191.3 s |
| Hiro | 45 s | 178 s |
| Ume | 67.1 s | 143.9 s |
| Misuzu | 85.2 s | 199 s |
| Kanae | 61.5 s | 143.4 s |
| Mao | 45.8 s | 244.4 s |
| Rinami | 28.2 s | 112.8 s |
| Sena | 81.3 s | 211.5 s |
| Tsubame | 10.6 s | 159.3 s |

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
