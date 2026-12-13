# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 5, static output, no client framework. Two routes: `/` for the cast programme and `/hiro` for the seven-work Shinosawa Hiro archive. Media is local AV1 / H.264 MP4, WebP, and MP3. Client scripts handle reveal, motion preference, loop visibility, room audio, stage expansion, the register, and the mobile index.

## Users

Fans of *Gakuen Idolmaster* who want one considered object for the playable cast, and fans of Shinosawa Hiro who want her seven works kept together. Secondary: people who arrive from one music video or a search, with no prior context. Most read on a phone, often at night.

## Product Purpose

An unofficial programme for the fourteen playable idols of Hatsuboshi Gakuen. The home page is the cast: three classes, one signature official film per idol, one verified line in their own words, and one palette per room. It is not a wiki and not a discography. The Hiro page is a separate archive for her seven works, where each song gets a room of its own.

Success means a visitor leaves knowing the range of the cast, the visual world of each signature film, and where the official material lives.

## Positioning

A printed school programme, not a database. A wiki can list every track; this page chooses one film per idol and gives each room its own design. The cover is a fourteen-strip colour register, so the index itself shows that no two rooms look the same. The Hiro archive is linked from her room as `Seven works / 全七作`.

## Operating Context

A long single scroll on the cast page. The visitor may have a music video open in another tab. The page is an object brought to screen: paper, ink, grain, and full-bleed film rooms. No account, no data collection, no comments.

## Capabilities and Constraints

- Static, no backend.
- 14 playable idols, three classes, one signature official film each.
- Seven Hiro works on `/hiro`: six solo songs, five solo films, one duet film.
- Every cast room has two official stills, one 10 second silent loop, and one 60 second audio passage.
- Every Hiro work has a local 60 second passage. Five solo films and the duet have loops; コントラスト is audio only.
- Audio starts muted when a room becomes active. A speaker button unmutes. No Play button, no autoplay sound.
- One passage at a time. Loops play only while at least half visible. A motion switch pauses all ambient motion.
- Official stills and portraits are local WebP files. No image is drawn, generated, or reconstructed.
- No YouTube iframe. Watch and Profile links open the official pages.
- Visible captions state title, year, and rights only. Source times, durations, cuts, and encodings live in `scripts/cast-media-manifest.json`, `scripts/media-manifest.json`, and `docs/MEDIA.md`.
- Unofficial. No affiliation is claimed.

## Brand Commitments

- Palette fixed by the owner: paper `#f5f0e4`, panel `#efe8d7`, line `#d8ccb4`, line-strong `#c3b79c`, ink `#2b2926`, muted `#857b6b`, amber `#e5892b`, amber-deep `#b25e12`, periwinkle `#929fdd`.
- The frame is paper and ink. Each room is built from its own film's palette, grid, type, and texture.
- No single-room skin across the page. Sunfaded print language belongs to the Sunfaded room on the Hiro archive.
- Real film material and typographic craft carry the page. No illustration of any character, no AI likeness, no invented artwork.
- No visible production copy. The object should feel found, not explained.
- No hype register. Specifics over adjectives.

## Evidence on Hand

Verified from the official Hatsuboshi Gakuen character pages, the official channel, and the publishing channels' metadata. Every video ID was checked before shipping.

**Classes and voice actors**

- Class 1-1: Saki Hanami (Aoi Nagatsuki), Temari Tsukimura (Nao Ojika), Kotone Fujita (Hikaru Iida), Lilja Katsuragi (Kana Hanaiwa), Sumika Shiun (Miya Minato).
- Class 1-2: China Kuramoto (Mao Ito), Hiro Shinosawa (Rena Kawamura), Ume Hanami (Ayane Matsuda), Misuzu Hataya (Dan Harusaki), Kanae Hiwatari (Sayaka Abe).
- Class 3-1: Mao Arimura (Tsumugi Nanase), Rinami Himesaki (Yuri Usui), Sena Juo (Mashiro Hitaka), Tsubame Amaya (Yukari Amane).
- Kanae Hiwatari is the fourteenth playable idol, added 2026-11-16. She is China Kuramoto's live-in maid and closest aide.

**Signature films**

| Idol | Film | Video ID | Year |
|---|---|---|---|
| Saki Hanami | Fighting My Way | `T1GK55fsIhw` | 2024 |
| Temari Tsukimura | Luna say maybe | `Sq5Dj0U06vQ` | 2024 |
| Kotone Fujita | 世界一可愛い私 | `cHaEJgn4HYc` | 2024 |
| Lilja Katsuragi | 白線 | `m4VahiqP9vA` | 2024 |
| Sumika Shiun | キミとセミブルー | `Z-LWjF5J6Mw` | 2026 |
| China Kuramoto | Wonder Scale | `NkC8ahzYm3k` | 2024 |
| Hiro Shinosawa | め | `lYafXo-rjU8` | 2026 |
| Ume Hanami | The Rolling Riceball | `FL-NhmFGQYw` | 2024 |
| Misuzu Hataya | ツキノカメ | `E74wm1P6CPI` | 2025 |
| Kanae Hiwatari | メタモルフォーゼ | `Y_I_NOHVwzI` | 2026 |
| Mao Arimura | 見て | `nKO8cTM9jrI` | 2025 |
| Rinami Himesaki | SUGAR FLAVOR | `z2WzTPOIWkE` | 2026 |
| Sena Juo | 小さな野望 | `UwA_4TafA_g` | 2024 |
| Tsubame Amaya | クライアイ | `Ik1VyCRlAts` | 2026 |

`SUGAR FLAVOR` is an official duet film with Mao Arimura.

**Hiro archive works**

1. 光景 / Koukei. 1st single, 2024.09.25. Film `VJk2etK8I1w`, 2024.05.06. Written by 長谷川白紙.
2. メクルメ / Mekurume. Birthday single, 2024.12.21. Lyric film `DLkNQgh4Ons`. Written by フロクロ.
3. コントラスト / Contrast. 2nd single, 2025.03.19. Official audio `4a6oeXjh8-E`. No official film.
4. サンフェーデッド / Sunfaded. 3rd single, 2026.01.28. Film `XLwmEuM0dIw`. Written by 長谷川白紙.
5. コンテンポラリのダンス / contemporary dance. Single, 2026.05.28. Film `82SGsHkhySg`.
6. め / Me. Single, 2026.09.20. Film `lYafXo-rjU8`.
7. みちなるひろがる / Michinaru Hirogaru. Duet with 倉本千奈, 2026.01.27. Film `qwfpgEhngVI`. Written by いよわ.

**Material**

- Portraits, stills, and loops are official material used for identification and commentary. Rights remain with Bandai Namco Entertainment, ASOBINOTES, and the respective creators.
- Audio passages are cut from the official audio uploads at 60 seconds, with short fades. They are not full songs and are not downloadable as releases.
- コントラスト has no film, so its Hiro chapter uses no image.

Absent and not invented: track durations, sales, streaming counts, catalogue numbers, prices, staff quotes, testimonials, fan numbers, or writers for works not verified above.

## Product Principles

1. The cast is the subject on `/`. Hiro is the subject on `/hiro`, not the title of the whole site.
2. One signature film per idol. One room per film. No full discography on the cast home.
3. Each room gets its own visual system. If two rooms could swap backgrounds, one of them is wrong.
4. The idol's own verified words carry the character. No invented bio.
5. Material first: official portraits, official frames, official sound.
