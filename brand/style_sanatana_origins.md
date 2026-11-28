# Sanatana Origins — 3D Cosmic Galaxian Style Spec

> **Locked:** 2026-11-28
> **Series:** *Sanatana Origins: Tales of the Infinite*
> **Reference Episode:** `03_Shorts_Vertical/SO001_Sanatana-Origins_Ep01-Vedic-Big-Bang/`
> **Reusable Template:** `00_Brand_System/04_Motion_Templates/Sanatana-Origins-3D-Galaxian/`

## 1. Format & Pipeline
- **Resolution & FPS:** `1080 × 1920` (9:16 Vertical), `30 fps`.
- **Renderer:** HyperFrames (`render --quality delivery --workers 1`).
- **Captions Policy:** **Zero burned-in captions** (`captions-track` omitted) so subtitles are added manually in DaVinci Resolve.

## 2. Visual Aesthetic (3D Cosmic Galaxian)
- **Color Contrast (*Ramayana* IMAX Palette):** Deep space `#030612` anchor with `screen`-blended electric cyan nebula wash (`#00D4FF`) clashing against warm amber/crimson cosmic fire (`#F6C957` / `#FF6E14`).
- **3D Depth Without Random Axes:**
  - **No wireframe SVG orbital axes, triangles, or CSS `rotateX`/`rotateY` card tilts.**
  - Depth is achieved through deterministic, time-seeded `<canvas>` 3D Z-flythrough stardust particles (`x / (z * 1.4)`) in cyan (`#00D4FF`) and gold (`#FFD147` / `#FF7034`) layered over multi-beat Hubble/JWST/UE5 cosmic plates.
- **No Empty Holds:** Every beat transitions continuously (e.g. `scene-02`: cyan Pillars nebula -> quantum wave shimmer -> golden starburst + glowing `ॐ` surge).

## 3. Title & Citation Typography (`Montserrat`)
- **Fonts:** Load `Montserrat-SemiBold.otf` (600), `Montserrat-Bold.otf` (700), `Montserrat-ExtraBold.otf` (800), and `Montserrat-Black.otf` (900) locally via `@font-face` (`assets/fonts/`).
- **Series Eyebrow (`SANATANA ORIGINS`):** `34–36px` `Montserrat` ExtraBold (`800`), ALL-CAPS, `letter-spacing: 0.20–0.22em`, warm gold `#F6C957`, multi-layer dark `text-shadow`.
- **Main Title / CTA (`THE VEDIC BIG BANG`, `PART 2: MADHU & KAITABHA`):** `64–68px` `Montserrat` Black (`900`), ALL-CAPS, crisp white `#FFFFFF`, heavy multi-layer dark `text-shadow` + soft radial scrim (`.s1-hero-scrim`), kept inside YouTube Shorts safe zone (`left: 120px; width: 768px; top >= 296px`).

## 4. Authentic Archival Scripture Cards
- Whenever a scripture reference badge (`BRAHMANDA PURANA 1.1.3`, `RIG VEDA 10.129`, `VISHNU PURANA 1.2`, `BHAGAVATA PURANA 3.11`) appears, pair it directly below (`top: 378–416px`, `left: 120px`, `width: 768px`) with a flat obsidian museum card (`rgba(6, 11, 24, 0.94)`, `1px` gold/cyan border) displaying a **real manuscript/folio scan** (e.g., Wikimedia Commons / BORI / Raghunath Temple Library / Archive.org public domain scans) with a `Montserrat` Bold uppercase source caption strip and subtle Ken Burns scale (`1.0 -> 1.08`).
- Exit archival cards cleanly before climax reveals or bottom plaques (`#s1-hero`, `#s2-om`, `#s3-crack`, `#s4-kalpa`) so hero visuals remain unobstructed.

## 5. Audio Discipline
- **Voiceover:** Authoritative documentary narration (`Kokoro bm_george` or narrator VO) placed cleanly on Track 3.
- **SFX:** Impact hits, cinematic whooshes, risers, pops, and closing chime synced to visual transitions across Tracks 4–5.
- **Loudness Target:** `-14 LUFS` integrated (`~ -13.9 LUFS` measured), `-1.0 dBFS` true peak ceiling.
