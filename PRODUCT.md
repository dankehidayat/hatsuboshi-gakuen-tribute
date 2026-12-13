# Product

## What this is

An unofficial tribute to the fourteen playable idols of Hatsuboshi Gakuen from *Gakuen Idolmaster*. It is a static Astro site with no backend, no account, and no tracking.

Two kinds of page:

- `/` is the cast tribute: a bright hero, three class wings, and fourteen full-bleed character rooms.
- `/hiro` is the seven-work archive for Shinosawa Hiro.
- `/saki`, `/temari`, `/kotone`, `/lilja`, `/sumika`, `/china`, `/ume`, `/misuzu`, `/kanae`, `/mao`, `/rinami`, `/sena`, and `/tsubame` are dedicated character pages.

## Who it is for

Fans of *Gakuen Idolmaster* who want one considered object for the playable cast, and fans of Shinosawa Hiro who want her seven works kept together. Most visitors read on a phone, often at night, and may arrive from a music video or a search.

## What it does

The home page introduces the school, then opens into three class rhythms and fourteen rooms. Each room gives one idol:

- A full-bleed field sampled from their films.
- The signature song as the largest type.
- Japanese and English names.
- Voice actor.
- One verified quote and translation.
- Signature film and a Watch link.
- A muted-on-entry 60 second passage with a speaker control.
- Four official film stills and one local loop.
- A clear official portrait.
- Links to the official profile and their dedicated page.

Each character page adds:

- A hero with the official portrait and quote.
- A signature film overture.
- A dossier with age, birthday, height, blood type, hometown, hobby, and skill.
- A six-frame film wall from the signature film.
- A signature loop room and audio passage.
- A quote monument.
- A second official work with two more stills, an honest label, and a Watch link.
- Previous and next navigation.

The second work is labelled for what it is: another official film, an official art track, an ensemble film, or an official visualiser. It is never presented as a solo music video when it is not.

Hiro's page keeps the seven-work deep archive: 光景, メクルメ, コントラスト, サンフェーデッド, コンテンポラリのダンス, め, and みちなるひろがる. Each work has its own chapter. コントラスト is audio only.

## Visual direction

A bright periwinkle hero with ink text and a paper Mincho 初星学園. The hero portrait board cycles through the cast. Class wings use three rhythms: corridor, pinboard, stage. The 3-1 stage rooms mirror the layout on desktop and stack on mobile. Rooms are full-bleed worlds, not cards. Film frames sit behind the copy and never cover faces. The Open page control is a ticket, not a text link.

The frame palette is fixed:

`#f5f0e4` paper, `#efe8d7` panel, `#d8ccb4` line, `#c3b79c` line strong, `#2b2926` ink, `#857b6b` muted, `#e5892b` amber, `#b25e12` amber deep, `#929fdd` periwinkle.

## Sound

Every idol has one 60 second passage. It starts muted when the room or page is active. The speaker button unmutes it, and pressing it again mutes it. Only one passage plays at a time. Leaving the room stops it. The site never starts audible sound on load and has no Play button.

## Motion

The hero portrait board cycles and pauses on hover or focus. Rooms reveal with opacity and transform. Each idol has a subtle ambient pattern. Loops play only while at least half visible. `prefers-reduced-motion` stops the board, ambience, reveals, and loops. There is no staircase, elevator, Three.js, or WebGL.

## Content rules

- Only official portraits, stills, loops, and audio.
- No hand-drawn or generated character art.
- No YouTube iframes. Watch links open the official upload.
- No visible timecodes, durations, cuts, loop or silent-playback language, rebuild or redraw language, or production copy.
- Source times live only in `scripts/cast-media-manifest.json` and `docs/MEDIA.md`.
- No invented facts, quotes, or credits.
- No em dash in rendered copy.

## Roster and classes

Class 1-1: Saki Hanami, Temari Tsukimura, Kotone Fujita, Lilja Katsuragi, Sumika Shiun.

Class 1-2: China Kuramoto, Hiro Shinosawa, Ume Hanami, Misuzu Hataya, Kanae Hiwatari.

Class 3-1: Mao Arimura, Rinami Himesaki, Sena Juo, Tsubame Amaya.

## Signature films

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

## Secondary works

| Idol | Work | Video ID | Label |
|---|---|---|---|
| Saki Hanami | Wildest Flower | `iiiLtE4w2pE` | Official art track |
| Temari Tsukimura | Unhappy Light | `QYgxhkq7Xos` | Another official film |
| Kotone Fujita | ふわふわ | `yS-fsWrARw8` | Another official film |
| Lilja Katsuragi | Fragile Heart | `LNFkXBmr44g` | Another official film |
| Sumika Shiun | Tame-Lie-One-Step | `O0Ylv6GNWMQ` | Another official film |
| China Kuramoto | 日々、発見的ステップ！ | `scgbx2NKyjY` | Official art track |
| Ume Hanami | つよつよ最強エクササイズ | `a1cspozHmeQ` | Official art track |
| Misuzu Hataya | VEIL | `AbxzlgJTM-I` | Another official film |
| Kanae Hiwatari | Campus mode!! | `l1T_2zCHTk0` | Ensemble film |
| Mao Arimura | Top Secret | `J8fGYM03jsU` | Another official film |
| Rinami Himesaki | L.U.V (石濱翔 Remix) | `XUGo3ifkaiU` | Official visualiser |
| Sena Juo | Choo Choo Choo | `ZhIlyzx9pK8` | Another official film |
| Tsubame Amaya | Agitato | `hSg9Yb28vZA` | Ensemble film |

## Evidence and claims

Every video ID, name, class, CV, quote, and song title was checked against official pages or official uploads before shipping. Source times are recorded in `docs/MEDIA.md` and `scripts/cast-media-manifest.json`. There are no invented statistics, testimonials, or claims.

## Stack

Astro 5, static output, no client framework, no GSAP, no Three.js. Vanilla CSS and TypeScript. Local WebP portraits and stills, AV1 and H.264 loops, MP3 passages. Public repository: `dankehidayat/hatsuboshi-gakuen-tribute`. Creator: Danke Hidayat, `https://dankehidayat.my.id`.
