# Product

## What this is

An unofficial tribute to the fourteen playable idols of Hatsuboshi Gakuen from *Gakuen Idolmaster*. It is a static Astro site with no backend, no account, and no tracking.

Pages:

- `/` is the cast tribute: an official orange hero, three class wings, and fourteen full-bleed character rooms.
- `/hiro` is the seven-work archive for Shinosawa Hiro.
- `/saki`, `/temari`, `/kotone`, `/lilja`, `/sumika`, `/china`, `/ume`, `/misuzu`, `/kanae`, `/mao`, `/rinami`, `/sena`, and `/tsubame` are dedicated character pages.

## Who it is for

Fans of *Gakuen Idolmaster* who want one considered object for the playable cast, and fans of Shinosawa Hiro who want her seven works kept together. Most visitors read on a phone, often at night, and may arrive from a music video or a search.

## What it does

The home page introduces the school, then opens into three class rhythms and fourteen rooms. Each room gives one idol:

- A full-bleed field sampled from their music videos.
- The signature song as the largest type, with a per-character type treatment.
- Japanese and English names.
- Voice actor.
- One verified quote and translation.
- Signature music video and a Watch link.
- A muted-on-entry 60 second passage with a speaker control.
- Four official video stills and one moving loop.
- A clear official portrait.
- Links to the official profile and their dedicated page.

Each character page has:

- A hero with the official portrait and quote.
- A per-character profile with story paragraphs, a quote, a profile line, and a fact sheet.
- A themed works index covering every official music video featuring that idol.
- Every music video as its own chapter, with its own palette, composition, typography, and moving clip.
- A quote section.
- Previous and next navigation.

The music video catalogue contains 81 official videos. Each is grouped as solo, shared, ensemble, or remix, and each is rendered as a moving chapter. The nine chapter families are overlay, poster, diptych, contact, vertical, split, frame, remix, and diagonal. Remixes are labelled as remixes. Shared and ensemble works list the featured idols.

Hiro's page keeps the seven-work deep archive: 光景, メクルメ, コントラスト, サンフェーデッド, コンテンポラリのダンス, め, and みちなるひろがる. Each work has its own chapter. コントラスト is audio only. Hiro's page also uses the shared profile, quote, and works index shell.

## Visual direction

An official orange hero with white text, a geometric school pattern, and a paper Mincho 初星学園. The hero portrait board cycles through the cast. Class wings use three rhythms: corridor, pinboard, stage. The 3-1 stage rooms mirror the layout on desktop and stack on mobile. Rooms are full-bleed worlds, not cards. Video frames sit behind the copy and never cover faces. The Open page control is a ticket, not a text link.

The frame palette is fixed:

`#f5f0e4` paper, `#efe8d7` panel, `#d8ccb4` line, `#c3b79c` line strong, `#2b2926` ink, `#857b6b` muted, `#e5892b` amber, `#b25e12` amber deep, `#929fdd` periwinkle.

The hero field is official orange `#ff6900` with white type and a geometric school pattern. The footer is light cream `#fff8ef` with orange and ink type. No green hero, no dark footer. Amber remains a room accent.

## Sound

Every idol has one 60 second passage. It starts muted when the room or page is active. The speaker button unmutes it, and pressing it again mutes it. Only one passage plays at a time. Leaving the room stops it. The site never starts audible sound on load and has no Play button.

## Motion

The hero portrait board cycles and pauses on hover or focus. Rooms reveal with opacity and transform. Each idol has a subtle ambient pattern. Every music video chapter has a local moving clip. Clips play only while at least half visible and pause when they leave view. `prefers-reduced-motion` stops the board, ambience, reveals, and clips. There is no staircase, elevator, Three.js, or WebGL.

## Content rules

- Only official portraits, stills, clips, and audio.
- No hand-drawn or generated character art.
- No YouTube iframes. Watch links open the official upload.
- No visible timecodes, durations, cuts, loop or silent-playback language, rebuild or redraw language, or production copy.
- No `film`, `movie`, `cinema`, `programme`, or similar production words in rendered copy. Use `music video`, `video`, `song`, `work`, or `tribute`.
- Source times live only in `scripts/cast-media-manifest.json` and `docs/MEDIA.md`.
- No invented facts, quotes, or credits.
- No em dash in rendered copy.

## Roster and classes

Class 1-1: Saki Hanami, Temari Tsukimura, Kotone Fujita, Lilja Katsuragi, Sumika Shiun.

Class 1-2: China Kuramoto, Hiro Shinosawa, Ume Hanami, Misuzu Hataya, Kanae Hiwatari.

Class 3-1: Mao Arimura, Rinami Himesaki, Sena Juo, Tsubame Amaya.

## Signature music videos

| Idol | Music video | Video ID |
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

## Music video catalogue

The full catalogue is in `src/data/musicVideos.ts`. It includes every official solo, shared, ensemble, and remix video. Counts per idol range from 1 for Kanae Hiwatari to 15 for Hiro Shinosawa. Every chapter has a moving clip. Signature and secondary works use higher resolution loops; the rest use generated 6 second clips from the official uploads.

## Evidence and claims

Every video ID, name, class, CV, quote, and song title was checked against official pages or official uploads before shipping. Source times are recorded in `docs/MEDIA.md` and `scripts/cast-media-manifest.json`. There are no invented statistics, testimonials, or claims.

## Stack

Astro 5, static output, no client framework, no GSAP, no Three.js. Vanilla CSS and TypeScript. Local WebP portraits and stills, H.264 and AV1 loops, MP3 passages. Public repository: `dankehidayat/hatsuboshi-gakuen-tribute`. Creator: Danke Hidayat, `https://dankehidayat.my.id`.
