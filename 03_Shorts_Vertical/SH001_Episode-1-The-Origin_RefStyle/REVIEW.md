# Render Review — SH001 Episode 1: The Origin (RefStyle)

## Build Summary
- **Output:** `03_Shorts_Vertical/SH001_Episode-1-The-Origin_RefStyle/SH001_The-Origin_RefStyle.mp4`
- **Specs (`ffprobe`):** `1080x1920`, `30/1 fps`, `60.000000s` (`1800/1800` frames), `h264` + `aac`, `54,959,855 bytes` (`52.4 MB`)
- **Render Command:** `render --quality delivery --workers 1 -o SH001_The-Origin_RefStyle.mp4` (`3m 50.7s`)

## Applied Reference Style Decisions
- **Pacing & Zooms:** `30 fps` cadence with `10-frame` `power3.out` snap punch-ins (`4.7s` void, `5.4s` Shiva, `5.1s` Adi Shakti, double step punch-in at `2.15s` & `9.20s` Tandava) plus a `0.6s` ghost cross-dissolve (`51.0s–51.6s`) from Lasya into Cosmos.
- **Kinetic Opener & Badges:** Stacked chapter opener with crimson `#C93B2B` strikethrough stamps (`NO TIME`, `NO STARS`, `NO GODS`) in `scene-01-void.html`; top-left vertical-gold-bar character badges (`| SHIVA / THE INFINITE STILLNESS`, `| ADI SHAKTI / PRIMORDIAL ENERGY`, `| NATARAJA / THE COSMIC TANDAVA`, `| LASYA / THE GENTLE RHYTHM`); top-right gold-bordered lore box (`"Every beat sparked a galaxy."`); and closing End-Card seal in `scene-06-cosmos.html`.
- **Typography & Captions:** Bold `#FFFFFF` `Inter` sans captions with inline `#F5B82E` gold keywords and `#F5B82E` full-line punchlines (`compositions/captions.html`).
- **Voice & SFX Mix:** Kokoro `bm_george` VO on track `3` paired with onset-aligned `pop`, `ping`, `whoosh-short`, `whoosh-cinematic`, `riser`, `impact-bass-1`, `impact-bass-2`, `sparkle`, and `chime` SFX on tracks `4` & `5`.

## Verification
- **HyperFrames Check (`hyperframes check --json --safe-zone shorts`, `2656a87c-34d0-44be-96fb-34657a21f10b.json`):**
  - `ok: true`, `0` errors across `lint`, `runtime`, `layout` (`totalIssueCount: 0`), `motion`, `contrast` (`11/11` passed), `craft` (`480` samples), and `audio`.
  - Kept `1` `lint` warning (`duplicate_audio_track`, `warningCount: 1`) on Studio track `4` due to a `0.01s` overlap between `assets/sfx/impact-bass-1.mp3` (`27.04–29.16s`) and `assets/sfx/whoosh-short.mp3` (`29.15–29.72s`); `check` notes `"the mix does not change"`.
- **Audio Loudness (`ffmpeg -af ebur128`):** `-16.1 LUFS` integrated loudness, `-1.0 dBFS` true peak *(measured, not heard)*.
- **Visual Inspection:**
  - Pre-render snapshots (`contact-sheet.jpg`, `frame-00-at-3s.png`, `frame-03-at-37.5s.png`, `frame-04-at-51.3s.png`) identified `.lore-box` overlap and informed moving it from `top: 470px` to `top: 295px` in `compositions/scene-04-tandava.html`.
  - Post-render decoded MP4 frame (`decoded_ref_37_5.png` at `37.5s`) confirmed `.lore-box` sits cleanly in the upper-right safe zone above Shiva's face, eyes, and damaru alongside crisp `"Every beat of his damaru"` gold-highlighted captions.
