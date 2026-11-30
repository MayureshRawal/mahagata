# Sanatana Origins — Rajasthani / Pahari Miniature Paper-Cutout Style Spec

> **Updated:** 2026-11-30 (supersedes initial 2026-11-28 3D Cosmic Galaxian draft)
> **Master Skill:** `.agents/skills/RajasthaniRoyalSkill/SKILL.md`
> **Reference Episode:** `03_Shorts_Vertical/SO001_Sanatana-Origins_Ep01-Vedic-Big-Bang/`

## 1. Format & Pipeline
- **Resolution & FPS:** `1080 × 1920` (9:16 Vertical), `30 fps`, `60.0s` (`1800` frames).
- **Renderer:** HyperFrames (`render --quality delivery --workers 1`).
- **Voiceover:** Microsoft Edge Neural Hinglish (`hi-IN-MadhurNeural`, `--rate=+42% --pitch=-2Hz`, trimmed & tempo-matched) on Track 3 with exact word boundary JSON (`vo_timings.json`).
- **Burned-In Captions:** Synced **Montserrat** ExtraBold (`#FFFFFF`) & Black (`#F6C957`) Hinglish cues (`bottom: 615px`, single `.cap-scrim`) on Track 2 matching the hero title font.

## 2. Visual Aesthetic (Rajasthani / Pahari Miniature + Layered Cutout Motion)
- **Pigments & Textures:** Flat, vivid mineral pigments with delicate dark ink outlines (`#140D1B` indigo/crimson anchor, warm parchment gold `#F6C957`, vermilion `#E85D3F`, emerald/olive greens, lapis blue waves). Zero neon cyan sci-fi washes.
- **Smart Masking Over Unbroken Backgrounds:**
  - Isolate hero objects (`cut_s1_egg_top`, `cut_s2_lotus`, `cut_s3_world`, `cut_vishnu_shesha`, `cut_madhu`, `cut_kaitabha`) cleanly via pixel floodfill + connected-component filtering — never use naive CSS circles or rectangles across repeating waves/petals.
  - Keep patterned wave/mandala backgrounds continuous behind cutouts (`bg_s1_clean`, `bg_s2_clean`, `bg_s3_waves`, `ocean_waves`), align concentric dials strictly along painted ink rims (`cut_s4_earth`), and use feathered radial masks for multi-plane depth (`m05_brahma_monsters`).
- **Canvas Micro-Life:** Seeded deterministic gold-leaf & vermilion motes driven strictly by GSAP progress (`state.p`).

## 3. Typography & Archival Scripture Folios
- **Hero & Outro Titles (`Montserrat` ExtraBold/Black):** Gold series eyebrow (`SANATANA ORIGINS`, `34px`) + white Black headline (`THE VEDIC BIG BANG` / `PART 2: MADHU & KAITABHA`, `64px`) inside `left: 120px; width: 768px`.
- **Sanskrit Verses:** Rendered in local `@font-face` **`Kokila` Bold (`40px`)** `#F6C957` inside dark indigo parchment plaques (`top: 416px`). No undeclared CSS font fallbacks.
- **Archival Manuscript Cards (`assets/scriptures/`):** Real public-domain scans paired cleanly with citation badges (`#F6C957` accent bar), opaque `#140D1B` backing during folio swaps, and early retraction before climax beats.

## 4. Audio Mixing & Verification
- **Tracks 4–5:** Non-overlapping bass impacts, pops, whooshes, risers, and closing chime tuned under Track 3 voiceover.
- **Target Loudness:** `-13` to `-14 LUFS` integrated (`-13.2 LUFS` achieved in Ep. 01), `<= -1.0 dBFS` true peak.
