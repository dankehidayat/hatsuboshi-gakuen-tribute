# Design

<!-- impeccable:design-schema 1 -->

## Design Read

Reading this as: an unofficial tribute to the playable cast of Hatsuboshi Gakuen, with a separate seven-work page for Shinosawa Hiro. The frame is an orange school tribute, and each idol room is a full-bleed music-video world. Dials **ENERGY 3 / RHYTHM 5 / MOTION 3**.

The physical scene: a school corridor that opens into fourteen different video sets, then into a deep archive for one student. The binding is a room number, a rights line, and a next link. Everything else changes with the idol.

## Dial Commitments

- **ENERGY 3**: an official orange hero, a giant white Mincho 初星学園, a fourteen-window portrait board, and rooms that fill the viewport.
- **RHYTHM 5**: three class rhythms, fourteen room compositions, fourteen per-character title treatments, and every music video as its own chapter.
- **MOTION 3**: reveal transitions, a cycling portrait board, moving clips in every chapter, room ambience, and muted-on-entry passages. No scroll jacking.

## Colour

The frame uses the owner palette exactly. Cast rooms are full-bleed worlds sampled from their music videos.

| Token | Value | Role |
|---|---|---|
| `--paper` | `#f5f0e4` | Page field, hero type, light rooms |
| `--panel` | `#efe8d7` | Inset surfaces |
| `--line` | `#d8ccb4` | Hairlines and dividers |
| `--line-strong` | `#c3b79c` | Control edges |
| `--ink` | `#2b2926` | Body text, rules, hero ink |
| `--muted` | `#857b6b` | Secondary text |
| `--amber` | `#e5892b` | Warm accent inside rooms |
| `--amber-deep` | `#b25e12` | Links and hover |
| `--peri` | `#929fdd` | Focus and secondary accent |

The home hero is official orange `#ff6900` with white type and a geometric school pattern. The footer is light cream `#fff8ef` with orange and ink type. Amber remains a room accent.

Cast rooms:

| Room | Field | Accent | World |
|---|---|---|---|
| Saki Hanami | `#0a0a0a` | `#e21b23` | Starting lane, scanlines, red type |
| Temari Tsukimura | `#101cff` | `#00e5ff` | Luna broadcast, dot grid, cropped type |
| Kotone Fujita | `#ffe45e` | `#ff9ec4` | Sticker sheet, classroom, hearts |
| Lilja Katsuragi | `#dff2ff` | `#8fc7ff` | White line, sky windows, track |
| Sumika Shiun | `#2ea8e6` | `#ffe45e` | Pool rings, sun, semi blue |
| China Kuramoto | `#1f5d3a` | `#d4a83a` | Storybook forest, gold frame |
| Hiro Shinosawa | `#fbf7ee` | `#f2a7c3` | Watercolour garden, RGB name |
| Ume Hanami | `#ffd9c0` | `#7fbf5f` | Comic page, rice ball, speech |
| Misuzu Hataya | `#dff8ff` | `#6fb7d9` | Ice card, frost, moon |
| Kanae Hiwatari | `#0b3d2e` | `#d4a83a` | Cream letter, wax seal |
| Mao Arimura | `#2a2230` | `#c94f6d` | Theatre, curtain, spotlight |
| Rinami Himesaki | `#2a0a2e` | `#d4147a` | Night call, neon, mirror |
| Sena Juo | `#0b1030` | `#d4a83a` | Star map, seal, proscenium |
| Tsubame Amaya | `#080808` | `#c8102e` | Ink ritual, brush circle |

Dark rooms are video worlds, not a dark mode. The frame stays light.

## Type

- **Archivo** (300/400/600/800): huge song titles, room copy, character names in interface text.
- **Noto Sans JP** (500/700/900): Japanese names, quotes, Japanese song titles, and the heavier display treatments.
- **Martian Mono** (400/600): room numbers, labels, controls, rights.
- **System Mincho** (Hiragino Mincho / Yu Mincho): 初星学園, the hero title, and the serif song-title treatments.

The largest type on the home page is 初星学園. The largest type inside a room is the signature song title, not the character name. Character names are present but smaller.

Each idol has a different main-page song-title treatment. The treatments are score, signal, sticker, window, pool, story, garden, comic, ice, letter, call, phone, council, and ink. They vary font family, weight, case, letter spacing, rotation, outline, and shadow. Hiro uses Mincho for `Me`, matching the `め` chapter. Temari uses Mincho. Kotone uses a sticker treatment with a pink offset shadow. Sumika uses an outline. Rinami uses an outline with a glow. The full mapping is in `src/data/idolVariants.ts`.

## Home

- Pale sage hero.
- Giant ink Mincho 初星学園, HATSUBOSHI GAKUEN, the line "Fourteen students. Three classes. One school.", and a right arrow on "Choose a door".
- A large active portrait with the Japanese name, English name on hover or focus, and a fourteen-window portrait board.
- A static fourteen-name register under the hero.
- Three class introductions. No staircase and no elevator.
- Fourteen full-bleed rooms.
- A desktop character mega menu and a mobile full-screen menu in the shared navigation. No fixed right rail and no bottom index bar.

## Room Composition

Each room contains:

1. Top rule: room number, character name, year.
2. Character English name as a small signal.
3. Japanese name.
4. The signature song as the huge title, with a per-character type treatment.
5. Voice actor.
6. Verified quote in Japanese and English.
7. Signature music video label.
8. Sound control.
9. Open page, Watch, and Profile links.
10. Four video stills and one moving loop.
11. A clear official portrait.
12. A ghost name and one ambient pattern.

Frames sit behind the copy, between the copy and the portrait, or in the art layer. They never cover the face or body. The portrait is always the clearest silhouette in the room.

The Open page control is a ticket: ink field, paper text, offset shadow, circular arrow, hover lift. It is not a text link with a small arrow.

## Class Rhythms

1. **Class 1-1, corridor.** Straight room geometry, frames scattered left and centre, portrait right, quiet scan or grid.
2. **Class 1-2, pinboard.** Rotated frames, clipped corners, paper shadows, no tape, portrait right, warmer noticeboard feel.
3. **Class 3-1, stage.** Mirrored room on desktop: portrait left, copy right, diagonal bands, tilted frames, ghost name left. Mobile returns to copy, frame strip, portrait.

No class is a recoloured copy of another. The mirrored 3-1 room is a layout change, not a filter.

## Character Pages

Each character page has:

1. Hero: portrait, Japanese name, romaji on hover or focus, CV, verified quote, official profile.
2. Profile: per-character layout, story paragraphs, quote, profile line, ten fact cards, image-colour swatch, voice note.
3. Themed works index: every official music video featuring the idol, grouped by Solo, Shared, Ensemble, and Remixes, with internal anchors and official links.
4. Every music video as its own chapter.
5. Quote section.
6. Previous and next navigation.

The profile and works index use the same per-character variant as the rest of the page: score, signal, sticker, window, pool, story, garden, comic, ice, letter, call, phone, council, or ink.

## Music Video Chapters

There are 81 official videos in the catalogue. Each one is a moving chapter. The nine structural families are:

- **Overlay**: full-bleed moving clip, field veil, copy on a field plate.
- **Poster**: type-dominant poster, small rotated media inset.
- **Diptych**: two frames, title and copy plate across the composition.
- **Contact**: title margin plus a frame grid, with the first frame moving.
- **Vertical**: vertical title column, tall moving media, note below.
- **Split**: media and copy columns, optional accent band.
- **Frame**: centred framed media, copy below.
- **Remix**: compact type-led strip with a square moving cover.
- **Diagonal**: clipped media, second rotated frame, copy plate.

Each chapter has its own palette derived from selected frames, its own title treatment, alignment, background pattern, plate size, and frame arrangement. Titles use Archivo, Mincho, Noto Sans JP, outline, stacked, vertical, and offset treatments. Not every chapter uses the same grid.

Every chapter has a moving clip. Signature and secondary works use higher resolution loops. The rest use generated 6 second clips from the official uploads. Clips are muted, loop, play only while at least half visible, and pause under reduced motion.

## Hiro Page

Hiro uses the same hero, profile, works index, quote section, and footer shell as the other character pages. The seven chapters remain a deep archive. The page order is hero, profile, seven-work index, seven chapters, quote, footer. No separate cover, no duplicate footer, no old colophon.

## Sound and Motion

- Every room and character page has one 60 second passage. It starts muted when active. The speaker unmutes and mutes. No Play button. One passage at a time.
- Every music video chapter has a local moving clip. Clips are silent and play only while at least half visible.
- Reveals use opacity and transform only.
- Ambient patterns are subtle and never reduce text contrast.
- `prefers-reduced-motion` shows all content immediately and stops ambience and clips.
- No stairwell, elevator, Three.js, or WebGL.

## Component Grammar

- `src/pages/index.astro`: cast tribute home.
- `src/pages/[slug].astro`: thirteen idol pages.
- `src/pages/hiro.astro`: Hiro's seven-work page.
- `src/data/cast.ts`: 14 idols, classes, quotes, signature works, secondary works, palettes, media.
- `src/data/musicVideos.ts`: 81 official videos, kinds, featured idols.
- `src/data/programme.ts`: seven Hiro works.
- `src/data/mvDesigns.ts`: per-video layout, title, alignment, plate, pattern, frames.
- `src/data/mvLoops.ts`, `mvLoopData.json`: moving clips for all 81 videos.
- `src/data/mvFrames.ts`: selected frame ranges and frame paths.
- `src/data/mvThemes.ts`: per-video palettes.
- `src/data/mvNotes.ts`: per-video notes.
- `src/data/idolWorks.ts`, `idolBios.ts`, `idolVariants.ts`: works copy, profiles, per-character variants.
- `src/components/cast/`: `CastCover`, `CastClass`, `CastPanel`, `CastColophon`.
- `src/components/idol/`: `IdolPage`, `IdolProfile`, `IdolQuote`, `MvIndex`, `MvChapter`, `MvMedia`.
- `SiteNav`, `HiroHero`, `SoundPassage`, `LoopWindow`, `Chapter`, `Plate`, `Filters`.
- `src/scripts/reveal.ts`, `passages.ts`, `loops.ts`, `parallax.ts`.

## Accessibility

One `h1` per page. `h2` per class or act, `h3` per room. Official portrait alt text. Japanese text carries `lang="ja"`. Sound controls expose `aria-pressed`. Focus is visible on every control. No hover-only content. Body text meets AA against its field. Media has width and height. No viewport zoom lock. The mobile menu is a native dialog with Escape and focus return.

## Anti-Patterns

- No hand-drawn or generated character art.
- No YouTube iframes.
- No visible timecodes, durations, cuts, loop or silent-playback language, rebuild or redraw copy.
- No `film`, `movie`, `cinema`, `programme`, or similar production words in rendered copy.
- No fixed register rail, mobile index bar, progress line, or pause-motion button.
- No staircase or elevator.
- No copying one room composition across all fourteen.
- No copying one music video chapter grid across all videos.
- No frames over faces.
- No orange base accent on the landing page.
- No em dash in rendered copy.
