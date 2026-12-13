# Media

All portraits, stills, clips, and passages are official material, cropped and
re-encoded for this unofficial programme. Rights remain with Bandai Namco
Entertainment, ASOBINOTES, and the respective creators. Nothing here is drawn,
generated, or reconstructed.

## Layout

```
public/media/cast/
  <slug>.webp               official portrait, 690 px
  <slug>-420.webp           official portrait, 420 px
  <slug>/
    still-01.webp           official still, 1600 px
    still-02.webp           official still, 1600 px
    loop.av1.mp4            silent room loop, AV1
    loop.h264.mp4           silent room loop, H.264
    loop.jpg                poster
    passage.mp3             60 s audio passage with fades

public/media/programme/<slug>/
  still-0n.webp             official still, Hiro archive
  loop.av1.mp4              silent loop, AV1
  loop.h264.mp4             silent loop, H.264
  loop.jpg                  poster
  garden.*                  second closing loop, め only
  passage.mp3               60 s audio passage with fades
```

Cast slugs: `saki`, `temari`, `kotone`, `lilja`, `sumika`, `china`, `hiro`,
`ume`, `misuzu`, `kanae`, `mao`, `rinami`, `sena`, `tsubame`.

Hiro archive slugs: `koukei`, `mekurume`, `contrast`, `sunfaded`,
`contemporary`, `me`, `duet`. `contrast` has only `passage.mp3`.

## Rules

- Do not expose source times, durations, cuts, or encoding notes in the page.
  The visible captions are title, year, and rights only.
- Source times and encodings live in `scripts/cast-media-manifest.json`,
  `scripts/media-manifest.json`, and `docs/MEDIA.md`.
- Cast portraits are official transparent WebP files at 690 and 420 px.
- Loops are silent, local, and played only while in view. No YouTube iframe.
- Room audio starts muted on entry. The speaker button unmutes. No Play button.
- A room's stills are official crops. Do not add an illustrated or generated
  frame to fill a gap.
- Keep the AV1 and H.264 pair. Safari falls back to H.264.

## Encoding

Video uses the `web-video` skill:

```sh
bash ~/.agents/skills/web-video/scripts/web-video.sh \
  --no-audio --max-width 960 --poster-at 5 --fast --h264-crf 30 \
  -o public/media/cast/<slug> <source>.mp4
```

Cast stills use `sharp` at quality 82 and 1600 px wide. Cast passages are 60 s,
96 kbps stereo, with a 1.5 s fade in and a 5 s fade out. The Hiro archive keeps
its 128 kbps passages and 1200 px stills from the earlier programme build.
