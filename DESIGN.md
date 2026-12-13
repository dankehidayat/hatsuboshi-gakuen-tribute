# Design

<!-- impeccable:design-schema 1 -->

## Design Read

Reading this as: an unofficial tribute to the playable cast of Hatsuboshi Gakuen, with a separate seven-work page for Shinosawa Hiro. The frame is a bright school tribute, and each idol room is a full-bleed film world. Dials **ENERGY 3 / RHYTHM 5 / MOTION 3**.

The physical scene: a school corridor that opens into fourteen different film sets, then into a deep archive for one student. The binding is a room number, a rights line, and a next link. Everything else changes with the idol.

## Dial Commitments

- **ENERGY 3**: a bright periwinkle hero, a giant Mincho 初星学園, a fourteen-window portrait board, and rooms that fill the viewport.
- **RHYTHM 5**: three class rhythms, fourteen room compositions, seven character-page acts, and a second official film for each idol.
- **MOTION 3**: reveal transitions, a cycling portrait board, local loops, room ambience, and muted-on-entry passages. No scroll jacking.

## Colour

The frame uses the owner palette exactly. Cast rooms are full-bleed worlds sampled from their films.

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
| `--peri` | `#929fdd` | Hero field, focus, secondary accent |

The home hero is periwinkle, not ink and not amber. Amber is a room accent, never the base landing-page accent.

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

Dark rooms are film worlds, not a dark mode. The frame stays light.

## Type

- **Archivo** (400/600/800): huge song titles, room copy, character names in interface text.
- **Noto Sans JP** (500/700/900): Japanese names, quotes, and Japanese song titles.
- **Martian Mono** (400/600): room numbers, labels, controls, rights.
- **System Mincho** (Hiragino Mincho / Yu Mincho): 初星学園 and the hero title.

The largest type on the home page is 初星学園. The largest type inside a room is the signature song title, not the character name. Character names are present but smaller.

## Home

- Bright periwinkle hero.
- Giant paper Mincho 初星学園, HATSUBOSHI GAKUEN, the line "Fourteen students. Three classes. One school.", and a right arrow on "Choose a door".
- A large active portrait with the Japanese name, English name on hover or focus, and a fourteen-window portrait board.
- A static fourteen-name register under the hero.
- Three class introductions. No staircase and no elevator.
- Fourteen full-bleed rooms.

## Room Composition

Each room contains:

1. Top rule: room number, signature film, year.
2. Character English name as a small signal.
3. Japanese name.
4. The signature song as the huge title.
5. Voice actor.
6. Verified quote in Japanese and English.
7. Signature film label.
8. Sound control.
9. Open page, Watch, Profile links, and a Seven works link for Hiro.
10. Four film stills and one loop.
11. A clear official portrait.
12. A ghost name and one ambient pattern.

Frames sit behind the copy, between the copy and the portrait, or in the art layer. They never cover the face or body. The portrait is always the clearest silhouette in the room.

The Open page control is a ticket: accent field, ink border, offset shadow, circular arrow, hover lift. It is not a text link with a small arrow.

## Class Rhythms

1. **Class 1-1, corridor.** Straight room geometry, film frames scattered left and centre, portrait right, quiet scan or grid.
2. **Class 1-2, pinboard.** Rotated frames, clipped corners, paper shadows, no tape, portrait right, warmer noticeboard feel.
3. **Class 3-1, stage.** Mirrored room on desktop: art and portrait left, copy right, diagonal bands, tilted frames, ghost name left. Mobile returns to copy, film strip, portrait.

No class is a recoloured copy of another. The mirrored 3-1 room is a layout change, not a filter.

## Character Pages

Seven acts:

1. Hero: portrait, Japanese name, romaji on hover or focus, CV, verified quote, official profile.
2. Signature film overture: full-bleed still, song title, Watch link.
3. Dossier: portrait, pull quote, facts (age, birthday, height, blood type, hometown, hobby, skill).
4. Six-frame film wall from the signature film.
5. Refrain room: loop, song title, sound, Watch.
6. Quote monument: verified quote and translation over a still.
7. Neighbours: previous and next.

A second official work section sits after the film wall. It shows two more stills, the secondary title, an honest label (another official film, official art track, ensemble film, or official visualiser), and a Watch link. This gives every idol more than one film world.

Per-character worlds change geometry and surface, not only colour:

- Saki: starting grid, hard scanlines, dense left frames.
- Temari: moon broadcast, offset type, portrait left.
- Kotone: sticker diary, rotated frames, classroom colour.
- Lilja: sky window, floating frames, pale line.
- Sumika: poolside, circular portrait, full-width dossier.
- China: storybook, gold borders, forest plate.
- Hiro: watercolour, paper plate, garden RGB.
- Ume: comic lunchbox, speech plate, rounded frames.
- Misuzu: ice observatory, frost, circular loop.
- Kanae: maid letter, cream and green, seal.
- Mao: backstage mirror, curtain, portrait left.
- Rinami: night call, neon, mirror frames.
- Sena: constellation council, navy and gold.
- Tsubame: ink stage, brush circle, grayscale frames.

## Hiro Page

Hiro uses the same hero shell and footer as the other character pages. The seven chapters remain a deep archive. The page order is hero, profile, work index, seven chapters, footer. No separate cover, no duplicate footer, no old colophon.

## Sound and Motion

- Every room and character page has one 60 second passage. It starts muted when active. The speaker unmutes and mutes. No Play button. One passage at a time.
- Loops are local, silent, and play only while at least half visible.
- Reveals use opacity and transform only.
- Ambient patterns are subtle and never reduce text contrast.
- `prefers-reduced-motion` shows all content immediately and stops ambience and loops.
- No stairwell, elevator, Three.js, or WebGL.

## Component Grammar

- `src/pages/index.astro`: cast tribute home.
- `src/pages/[slug].astro`: thirteen idol pages.
- `src/pages/hiro.astro`: Hiro's seven-work page.
- `src/data/cast.ts`: 14 idols, classes, quotes, signature works, secondary works, palettes, media.
- `src/data/programme.ts`: seven Hiro works.
- `src/components/cast/`: `CastCover`, `CastClass`, `CastPanel`, `CastColophon`.
- `src/components/idol/`: `IdolPage`.
- `src/components/HiroHero.astro`.
- `SoundPassage`, `LoopWindow`, `Chapter`, `Plate`, `Filters`.
- `src/scripts/reveal.ts`, `passages.ts`, `loops.ts`.

## Accessibility

One `h1` per page. `h2` per class or act, `h3` per room. Official portrait alt text. Japanese text carries `lang="ja"`. Sound controls expose `aria-pressed`. Focus is visible on every control. No hover-only content. Body text meets AA against its field. Media has width and height. No viewport zoom lock.

## Anti-Patterns

- No hand-drawn or generated character art.
- No YouTube iframes.
- No visible timecodes, durations, cuts, loops, silent-playback, rebuild, or redraw copy.
- No fixed register rail, mobile index bar, progress line, or pause-motion button.
- No staircase or elevator.
- No copying one room composition across all fourteen.
- No frames over faces.
- No orange base accent on the landing page.
- No em dash in rendered copy.
