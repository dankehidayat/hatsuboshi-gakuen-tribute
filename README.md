# 初星学園 / Hatsuboshi Gakuen Tribute

An unofficial tribute to the 14 playable idols of Hatsuboshi Gakuen from Gakuen Idolmaster, built as a static Astro site.

## What this is

This is a fan-made tribute, not an official product. It presents the fourteen playable idols of 初星学園 in their three classes, using official portraits, video stills, moving clips, and short audio passages. The site is static and has no backend.

Every idol has a dedicated page with a per-character profile, a themed works index, and every official music video featuring that idol as its own moving chapter. The catalogue contains 81 videos across solo, shared, ensemble, and remix works. Hiro Shinosawa also has a separate seven-work archive.

## The fourteen idols

| Japanese name | English name | Class | Signature music video |
|---|---|---|---|
| 花海 咲季 | Saki Hanami | 1-1 | [ファイティングマイウェイ](https://www.youtube.com/watch?v=T1GK55fsIhw) / Fighting My Way |
| 月村 手毬 | Temari Tsukimura | 1-1 | [Luna say maybe](https://www.youtube.com/watch?v=Sq5Dj0U06vQ) |
| 藤田 ことね | Kotone Fujita | 1-1 | [世界一可愛い私](https://www.youtube.com/watch?v=cHaEJgn4HYc) / Sekaiichi Kawaii Watashi |
| 葛城 リーリヤ | Lilja Katsuragi | 1-1 | [白線](https://www.youtube.com/watch?v=m4VahiqP9vA) / Hakusen |
| 紫雲 清夏 | Sumika Shiun | 1-1 | [キミとセミブルー](https://www.youtube.com/watch?v=Z-LWjF5J6Mw) / Kimi to Semi Blue |
| 倉本 千奈 | China Kuramoto | 1-2 | [Wonder Scale](https://www.youtube.com/watch?v=NkC8ahzYm3k) |
| 篠澤 広 | Hiro Shinosawa | 1-2 | [め](https://www.youtube.com/watch?v=lYafXo-rjU8) / Me |
| 花海 佑芽 | Ume Hanami | 1-2 | [ザ・ローリングライスボール](https://www.youtube.com/watch?v=FL-NhmFGQYw) / The Rolling Riceball |
| 秦谷 美鈴 | Misuzu Hataya | 1-2 | [ツキノカメ](https://www.youtube.com/watch?v=E74wm1P6CPI) / Tsukinokame |
| 氷渡 香名江 | Kanae Hiwatari | 1-2 | [メタモルフォーゼ](https://www.youtube.com/watch?v=Y_I_NOHVwzI) / Metamorphose |
| 有村 麻央 | Mao Arimura | 3-1 | [見て](https://www.youtube.com/watch?v=nKO8cTM9jrI) / Face Me |
| 姫崎 莉波 | Rinami Himesaki | 3-1 | [SUGAR FLAVOR](https://www.youtube.com/watch?v=z2WzTPOIWkE) |
| 十王 星南 | Sena Juo | 3-1 | [小さな野望](https://www.youtube.com/watch?v=UwA_4TafA_g) / Chiisana Yabou |
| 天羽 つばめ | Tsubame Amaya | 3-1 | [クライアイ](https://www.youtube.com/watch?v=Ik1VyCRlAts) / Kuraiai |

Class 1-1 and Class 1-2 each have five idols. Class 3-1 has four. SUGAR FLAVOR is an official duet with Mao Arimura.

## What is on the site

### Home (`/`)

The home page opens with an official orange hero, white type, and a geometric school pattern: the 初星学園 title, the line "Fourteen students. Three classes. One school.", a 14-window portrait board, and a 14-name register. The portrait board cycles through the cast and pauses on hover or focus.

The cast is grouped into three class wings. Class 1-1 uses a corridor rhythm, Class 1-2 a pinboard rhythm, and Class 3-1 a mirrored stage rhythm. Each room is a full-bleed world with the signature song as its huge title, the idol's name and voice actor, a verified quote, a sound control, official links, four video stills, a moving clip, a clear official portrait, and a quiet ambient pattern. Each room has a different song-title typography treatment. Frames sit behind the copy and never cover the face.

### Idol pages (`/saki`, `/temari`, and so on)

Thirteen idols have a dedicated page. Each page has a full-bleed hero, a per-character profile with story paragraphs and ten fact cards, a themed works index, every official music video as its own chapter, a quote section, and previous and next links. The profile, works index, and video chapters share the idol's palette but use different layouts and type treatments.

The music video chapters use nine structural families: overlay, poster, diptych, contact, vertical, split, frame, remix, and diagonal. Each chapter has its own palette from selected frames, its own title treatment, alignment, background pattern, plate size, and frame arrangement. Every chapter has a moving clip. The catalogue includes solo, shared, ensemble, and remix videos.

For Hiro Shinosawa, the room opens `/hiro`, the separate seven-work page described below.

### Hiro's seven works (`/hiro`)

Hiro's page opens with the same hero shell as the idol pages, then a profile, a seven-work index, and seven chapters in release order: 光景, メクルメ, コントラスト, サンフェーデッド, コンテンポラリのダンス, め, and みちなるひろがる. The set is six solo songs, five solo music videos, and one duet with 倉本千奈. コントラスト is audio only and has no images. The page ends with the shared quote section and the footer.

### Sound

Every standard idol page and every Hiro chapter has one 60 second passage. A passage starts muted when it enters view. The speaker control unmutes it; pressing the control again mutes it. Only one passage plays at a time, and leaving the passage stops it. The site does not start audible sound on load and has no Play button.

### Motion

The hero portrait board stops cycling when `prefers-reduced-motion: reduce` is set. Entrance reveals show immediately, ambient room patterns stop, and moving clips do not start. Without that preference, clips play only while at least half visible and pause when they leave view.

### Navigation

Desktop has a paper top bar with Cast, Music videos, Credits, and a Characters mega menu listing all 14 idols by class. Mobile has a Menu button that opens a full-screen dialog with the same links and character list. There is no fixed right rail, no bottom index bar, and no pause-motion button.

### Footer credits

Both pages end with a light cream credit footer. It credits Danke Hidayat with links to the creator website, GitHub profile, and this repository. It also links to the official YouTube channel, official site, official label, WEB SHOP, and Asobi Store. It shows the 14 room colours as a register, the official WEB SHOP banner and logo assets, and repeats the unofficial status and rights notice.

## Stack and structure

Astro 5 with static output. No client-side framework, no React, no GSAP, no Three.js, no YouTube iframes. Styling is vanilla CSS; client behavior is TypeScript. Media is local: WebP portraits and stills, H.264 and AV1 loops, and MP3 passages.

| Path | What it holds |
|---|---|
| `src/pages/index.astro` | Cast home page |
| `src/pages/[slug].astro` | Standard idol pages, generated from the cast data |
| `src/pages/hiro.astro` | Hiro's seven-work page |
| `src/components/cast/` | Home hero, class wings, full-bleed rooms, footer |
| `src/components/idol/` | Idol page, profile, quote, works index, music video chapters |
| `src/components/chapters/` | Seven Hiro work chapters |
| `src/data/` | Cast, profiles, music videos, per-video designs, loops, frames, themes, notes |
| `src/scripts/` | Reveals, loop visibility, sound, parallax, navigation |
| `src/styles/` | `global.css`, `cast.css`, `idol.css`, `footer.css`, `nav.css` |
| `public/media/` | Local portraits, stills, video frames, loops, passages |
| `scripts/` | Media manifests, frame and loop builders, source notes |
| `docs/MEDIA.md` | Media source map and encoding notes |

## Local development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
npm run preview  # serves the build
```

The build output is static and requires no server runtime.

## Media and rights

Portraits, stills, clips, and audio passages are official material used for identification and commentary. Rights remain with Bandai Namco Entertainment, ASOBINOTES, and the credited owners. The music videos and songs belong to their respective rights holders.

This is a non-commercial fan tribute. It is not affiliated with or endorsed by Bandai Namco Entertainment, ASOBINOTES, or their credited owners. No license is granted for the media assets in this repository.

All media is served locally. No YouTube iframe is used. Watch links open the official uploads. Audio passages are 60 second excerpts; clips are silent. No image is drawn, generated, or reconstructed. Source times and encoding notes live in `scripts/` and `docs/MEDIA.md`, not in the page copy.

## Credits

Site by [Danke Hidayat](https://dankehidayat.my.id). GitHub: [@dankehidayat](https://github.com/dankehidayat).

Repository: [dankehidayat/hatsuboshi-gakuen-tribute](https://github.com/dankehidayat/hatsuboshi-gakuen-tribute).

Official sources:

- [Hatsuboshi Gakuen official YouTube channel](https://www.youtube.com/@hatsuboshi_gakuen)
- [Gakuen Idolmaster official site](https://gakuen.idolmaster-official.jp/)
- [Hatsuboshi Gakuen official label](https://gakuen-label.idolmaster-official.jp/)
- [Hatsuboshi Gakuen WEB SHOP](https://webstore.game-gakuen-idolmaster.jp/)
- [Asobi Store category](https://shop.asobistore.jp/category/10107/)
- [Hiro Shinosawa character page](https://gakuen.idolmaster-official.jp/idol/hiro/)
