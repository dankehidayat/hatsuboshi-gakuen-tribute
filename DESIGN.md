# Design

<!-- impeccable:design-schema 1 -->

## Design Read

Reading this as: an unofficial programme for the playable cast of Hatsuboshi Gakuen, with a separate seven-work archive for Shinosawa Hiro. The frame is a printed school programme on cream paper. Each idol gets one room built from one signature official film. Dials **ENERGY 3 / RHYTHM 5 / MOTION 3**.

The physical scene: a programme left open on a desk, a corridor of classroom doors, a noticeboard, and a stage. Every room is a different printed world, and the binding is only a room number, a rights line, and a next link.

## Dial Commitments

- **ENERGY 3**: a large Mincho cover and a fourteen-strip colour register. The rooms carry the volume.
- **RHYTHM 5**: no shared stage. Corridor, noticeboard, and stage grammars; fourteen room compositions.
- **MOTION 3**: one reveal observer, a names marquee, room ambience, a pausable motion switch, silent loops, and muted-on-entry audio.

## Colour

The frame is fixed by the owner. Cast rooms are full-bleed worlds sampled from their films.

| Token | Value | Role |
|---|---|---|
| `--paper` | `#f5f0e4` | Page field, cover, intros, colophon |
| `--panel` | `#efe8d7` | Inset surfaces and stairwells |
| `--line` | `#d8ccb4` | Hairlines and dividers |
| `--line-strong` | `#c3b79c` | Control edges and emphasised rules |
| `--ink` | `#2b2926` | Body text, rules, cover name |
| `--muted` | `#857b6b` | Secondary text and readouts |
| `--amber` | `#e5892b` | Progress line and playing state |
| `--amber-deep` | `#b25e12` | Links and hover |
| `--peri` | `#929fdd` | Focus ring and secondary accent |

Cast rooms:

| Room | Field | Accent | World |
|---|---|---|---|
| Saki Hanami | `#0a0a0a` | `#e21b23` | Starting lane, giant 01, scanlines |
| Temari Tsukimura | `#101cff` | `#00e5ff` | Luna broadcast, cropped type |
| Kotone Fujita | `#ffe45e` | `#ff9ec4` | Sticker sheet, hearts, classroom |
| Lilja Katsuragi | `#dff2ff` | `#8fc7ff` | White line, sky windows, track |
| Sumika Shiun | `#2ea8e6` | `#ffe45e` | Pool rings, sun, semi blue |
| China Kuramoto | `#1f5d3a` | `#d4a83a` | Storybook forest, oval frame |
| Hiro Shinosawa | `#fbf7ee` | `#f2a7c3` | Watercolour garden, RGB name |
| Ume Hanami | `#ffd9c0` | `#7fbf5f` | Comic page, rice ball, speech |
| Misuzu Hataya | `#dff8ff` | `#6fb7d9` | Ice card, frost, moon |
| Kanae Hiwatari | `#0b3d2e` | `#d4a83a` | Cream letter, wax seal, cameo |
| Mao Arimura | `#2a2230` | `#c94f6d` | Theatre, curtain, vertical 見て |
| Rinami Himesaki | `#2a0a2e` | `#d4147a` | Night call, neon, mirror |
| Sena Juo | `#0b1030` | `#d4a83a` | Star map, seal, proscenium |
| Tsubame Amaya | `#080808` | `#c8102e` | Ink ritual, brush circle |

Fixed light frame. The dark rooms are places inside the programme, not a dark mode.

## Type

- **Archivo** (400/600/800): cover Latin, room names, frame body.
- **Noto Sans JP** (500/700/900): Japanese names, titles, quotes.
- **Martian Mono** (400/600): room numbers, labels, controls, rights.
- **System Mincho** (Hiragino Mincho / Yu Mincho): 初星学園, class titles, め, コントラスト.

There is no global wordmark scale. The cover 初星学園 is the largest type. Room names are set per room, not by a shared component scale.

## Frame and Rooms

The frame is paper and ink: cover, class intros, stairwells, colophon, progress line, and register. It uses a page margin of `clamp(16px, 4.2vw, 56px)` and a fixed desktop register rail.

Rooms do not inherit the frame grid. What repeats is only:

1. The room marker: room number, room name, year.
2. The rights line and the Watch / Profile links.
3. The next room in document order.

Marker placement and type change with the grammar. No room is a recoloured copy of another room.

## Class Grammars

1. **Class 1-1, corridor.** Five doors alternating portrait and copy, a continuous hairline, pinned stills, and a loop window. Rooms use black/red, electric blue, sticker pastel, pale sky, and pool aqua.
2. **Class 1-2, noticeboard.** Five pinned notices rotated 1 to 3 degrees with tape, clips, and offset shadows. China, Hiro, Ume, Misuzu, and Kanae. Text stays inside the paper even when the cards overlap.
3. **Class 3-1, stage.** Four tall columns under a proscenium. The active column expands, the portrait lifts, and the copy opens. Buttons are real controls with `aria-expanded`; hover, focus, and click all work. Mobile stacks the columns and always shows the copy.

## Room Systems

- Saki: lane lines, giant 01, scanline stills.
- Temari: Luna type, broadcast window, checker floor.
- Kotone: sticker borders, hearts, rotated portrait.
- Lilja: pale sky, floating windows, track line.
- Sumika: circular portrait, pool rings, sun flare.
- China: storybook page, gold oval, fireflies.
- Hiro: watercolour paper, garden plates, petals, RGB name, and a link to `/hiro`.
- Ume: comic page, rice ball border, speech bubble.
- Misuzu: ice observation card, frost, moon.
- Kanae: cream letter, wax seal, cameo, steam.
- Mao: aubergine theatre, curtain, spotlight, vertical 見て.
- Rinami: magenta night, phone, mirror, neon.
- Sena: navy star map, gold seal, proscenium.
- Tsubame: ink wash, brush circle, red stroke.

## Sound and Motion

- Every room has one 60 second passage. It starts muted when the room is active. The speaker button unmutes and mutes. No Play button. One passage plays at a time.
- Loops are local, silent, and play only while at least half visible.
- The motion switch pauses reveals, marquee, room ambience, and stage expansion. The setting persists for the session.
- Reveals use opacity and transform only. No scroll jacking, no snap, no parallax on text.
- `prefers-reduced-motion` shows all content immediately and stops ambient motion.

## Component Grammar

- `src/pages/index.astro`: cast programme.
- `src/pages/hiro.astro`: seven-work archive.
- `src/data/cast.ts`: 14 idols, classes, quotes, songs, media, palettes.
- `src/data/programme.ts`: seven Hiro works.
- `CastCover`, `CastRegister`, `CastClass`, `CastStairwell`, `CastPanel`, `CastColophon`.
- `SoundPassage`, `MotionToggle`, `LoopWindow`.
- `src/scripts/reveal.ts`, `passages.ts`, `loops.ts`, `stage.ts`, `register.ts`.
- `src/styles/cast.css` for the cast page. `src/styles/global.css` for the frame and Hiro archive.

## Accessibility

One `h1` per page, `h2` per class, `h3` per room. Official portrait alt text. Japanese text carries `lang="ja"`. The speaker and motion buttons expose `aria-pressed`. The mobile index uses a native dialog, Escape, and 44 px rows. Focus is visible on every control. No hover-only content. Body text meets AA against its field. Media has width and height.

## Anti-patterns

- No hand-drawn, generated, or reconstructed likeness.
- No YouTube iframe and no copied full song.
- No visible timecodes, durations, cuts, loop, silent, rebuilt, or redrawn copy.
- No unplayable staff, no Yu Mashiro, no Gokugetsu rivals.
- No universal card grid behind the cast, no recoloured Sunfaded layout.
- No em dash in rendered copy.
