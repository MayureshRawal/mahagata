---
name: sanatana-origins-episodic-template
description: Repeatable 60-second 5-scene Sanatana Origins Shorts blueprint (Hook -> Rig Veda Void -> Cosmic Egg Reveal -> Kalpa Number Comparison -> Multi-beat Mythological Confrontation & Part 2 Cliffhanger) plus HyperFrames Windows render & pre-flight checklist. Use to launch new Sanatana Origins episodes fast without rebuilding boilerplate.
---

# Sanatana Origins — 60s Episodic Shorts Blueprint

Use this repeatable 5-scene timeline structure for `1080x1920`, `30 fps`, `60.0s` (`1800` frames) episodes of *Sanatana Origins*.

## 1. Standard 5-Scene Timeline (`index.html`)
| Scene | Time Window | Storytelling Beat | Visual Layering Rule |
|---|---|---|---|
| **Scene 1: Hook** | `0.0s – 8.5s` | `"Kya aap jaante ho?"` + Title lockup (`0–2.15s`) $\rightarrow$ Purana badge + Manuscript folio (`2.55–8.05s`) | Hinged/cracked miniature shell silhouettes opening over continuous sky waves (`bg_s1_clean.jpg`) + radial `.s1-hero-scrim`. |
| **Scene 2: Primordial** | `8.5s – 20.4s` | Vedic question (`"Before everything"`) + Manuscript card (`0.35–3.8s`) $\rightarrow$ Sanskrit verse plaque (`4.25–11.2s`) | Unbroken ink swirl background (`bg_s2_clean.jpg`) + spinning inner rays + blooming Lotus cutout + `ॐ` pulse. |
| **Scene 3: Mechanism** | `20.4s – 30.2s` | Purana concept + Dual folio swap (`0.4–6.2s`) $\rightarrow$ Physical burst reveal (`6.75s`) + Sanskrit verse | Seamless flowing wave ocean (`bg_s3_waves.jpg`) behind true-contour egg/shell halves parting to reveal miniature emerald world. |
| **Scene 4: Scale / Science** | `30.2s – 42.7s` | Illuminated folio (`0.4–5.6s`) $\rightarrow$ Number comparison plaque (`6.1–11.8s`, e.g., `4.32B vs 4.54B YEARS`) | Aspect-locked mandala frame (`1080x1935`) with pixel-centered inner Earth globe turning smoothly inside its solid gold bezel. |
| **Scene 5: Cliffhanger** | `42.7s – 60.0s` | **Beat A (`0–10.5s`):** Setup + Villain birth (`cut_vishnu_shesha`, ear spark, `cut_madhu`, `cut_kaitabha` stepping in over `ocean_waves`) $\rightarrow$ **Beat B (`10.5–13.3s`):** Cut to Brahma with looming monsters (`m05_brahma_monsters` radial feather) $\rightarrow$ **Beat C (`13.55–17.3s`):** `PART N` Outro lockup | Elevate Beat A actors cleanly (`top <= 680px`) so clawed feet stay above captions (`y = 1190px`); apply crimson outro scrim before final fade to black (`16.65–17.3s`). |

## 2. Production Guardrails & Windows Render Checklist
- **Reveal Overlays Safely:** Any fullscreen scrim, flash, or Beat-B group revealed mid-scene MUST include `style="opacity: 0;"` in HTML AND `gsap.set(..., { opacity: 0 })` before timeline tweens (required for zero HyperFrames lint errors).
- **Bundle Asset Size:** Compress large transparent PNG cutouts (`< 2 MB` where practical with `sharp().png({ palette: true })`) if self-contained HTML bundling is required.
- **Run CLI Outside Sandbox on Windows:** Launch `hyperframes.mjs` (`check`, `snapshot`, `render`) with `BypassSandbox: true` so Chromium headless GPU capture does not hit sandbox exit code `2147483651`.
- **Avoid Windows File Locks (`EPERM`):** When re-rendering an episode MP4 that may be open in a media player or preview pane, render to a versioned output filename (e.g., `*_v2.mp4`) rather than overwriting in-place.
- **Final Verification Gate (Required Every Episode):**
  1. `hyperframes check <dir> --json --safe-zone shorts` $\rightarrow$ `ok: true`, `0` lint/runtime/audio errors.
  2. `ffprobe` confirm `1080x1920`, `30/1`, `60.0s`, `48000 Hz` AAC.
  3. `ffmpeg -af ebur128=peak=true` confirm `-13` to `-14 LUFS`, `<= -1.0 dBFS`.
  4. Extract decoded PNG frames from the **final MP4** across every scene transition and visually inspect via `read_file`.
