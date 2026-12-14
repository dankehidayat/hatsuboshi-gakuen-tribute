# Media

All media is local and served from `public/media/`. Source timestamps and encoding ranges live in `scripts/cast-media-manifest.json` and are never rendered as page copy.

## Cast portraits

- `public/media/cast/{slug}.webp`, 690 x 947, transparent WebP.
- `public/media/cast/{slug}-420.webp`, 420 x 577, transparent WebP.
- Official portraits for all 14 playable idols.
- Used in the home hero, rooms, profiles, and navigation.

## Signature stills

- `public/media/cast/{slug}/still-01.webp` through `still-06.webp`.
- 1600 px wide, WebP quality 82.
- Extracted from each idol's signature official upload.
- Mao Arimura stills are 1600 x 680 because the source is 2.39:1.

## Secondary stills

- `public/media/cast/{slug}/more-01.webp` and `more-02.webp`.
- 1600 px wide, WebP quality 82.
- Extracted from a second official upload for each idol.
- China and Ume sources are square art tracks; China is cropped to 16:9 to remove the credit strip. Ume images remain square.

## Music video frames

- `public/media/cast/mv/{videoId}/frame-01.webp` through `frame-04.webp`.
- 81 official uploads, four selected frames each, 324 files.
- 1200 px wide, WebP quality 78.
- Selected from the ranges recorded in `src/data/mvFrames.ts`.
- Used as secondary plates, contact grids, and palette sources.
- Remix visualisers can produce graphic-heavy frames. Remix chapters use the official thumbnail as the main plate and frames as supporting material.

## Moving clips

### Generated clips for all 81 videos

- `public/media/cast/mv/{videoId}/loop.h264.mp4`
- `public/media/cast/mv/{videoId}/loop.jpg`
- 6 seconds, 640 x 360, H.264, no audio.
- Generated from the official 360p source copies.
- One clip per official video, including solo, shared, ensemble, and remix works.
- Used by every music video chapter. Clips play only while at least half visible.

### Higher resolution signature and secondary clips

- `public/media/cast/{slug}/loop.av1.mp4`, `loop.h264.mp4`, `loop.jpg`.
- `public/media/cast/{slug}/more-loop.av1.mp4`, `more-loop.h264.mp4`, `more-loop.jpg`.
- 6 to 10 seconds, 960 x 540, no audio.
- Signature and secondary works use these higher resolution clips in their chapters.
- Mao Arimura clips may be 960 x 408 because the source is 2.39:1.

## Audio passages

- `public/media/cast/{slug}/passage.mp3`.
- 60 seconds, 96 kbps stereo, 44.1 kHz.
- 1.5 second fade in and 5 second fade out.
- One passage per idol, used on the room and character page.
- Starts muted. The speaker control unmutes and mutes. No Play button.

## Hiro archive

- `public/media/programme/{work}/` holds the seven-work archive media.
- Seven works: 光景, メクルメ, コントラスト, サンフェーデッド, コンテンポラリのダンス, め, and みちなるひろがる.
- コントラスト is audio only.
- Still, loop, and passage paths are defined in `src/data/programme.ts`.
- Hiro's cast page also uses the shared cast portrait, stills, clips, and passage.

## Source map

`scripts/cast-media-manifest.json` records:

- 14 cast entries with signature video IDs, still times, loop ranges, and passage starts.
- 13 secondary works with video IDs, labels, and still times.
- Music video frame count and path pattern.
- Music video loop count, duration, size, and path pattern.
- Rights note.

`src/data/mvFrames.ts` records the selected frame range for each of the 81 videos. `src/data/mvLoopData.json` records the generated clip and poster path for each video. `src/data/mvThemes.ts` records the per-video palette.

## Rights

Portraits, stills, clips, and audio are official material used for identification and commentary. Rights remain with Bandai Namco Entertainment, ASOBINOTES, and the credited owners. This is a non-commercial fan tribute with no license granted for the media assets.

No YouTube iframe is used. Watch links open the official uploads. No image is drawn, generated, or reconstructed. Source times and encoding notes live here and in `scripts/`, not in the page copy.


## Official assets

- `public/media/official/logo_color_w.png`: official white Hatsuboshi Gakuen logo, 1104x416.
- `public/media/official/logo_text_or.svg`: official orange logotype.
- `public/media/official/bg_logo.png`: official crest/background logo, 331x332.
- `public/media/official/webshop.png`: official WEB SHOP banner, 1188x243.

Official material, credited to Bandai Namco Entertainment and ASOBINOTES. Used only in the credits and official shop links.
