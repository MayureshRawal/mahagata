# Mahagata — Brand Design System (v1.0)

> **Channel Focus:** Storytelling, History, Mythology & Culture  
> **Archetype:** Warm Heritage & Story  
> **Primary Format:** Vertical 9:16 YouTube Shorts (`1080 × 1920`, `24 fps`)  
> **Editing Stack:** DaVinci Resolve (Edit + Fusion)  
> **Language:** Bilingual / Hinglish (Latin + Devanagari dual-script)

---

## 1. Brand Essence & Creative North Star

**Mahagata** ("Great Tale / Great Song") is built on calm authority and timeless intrigue. Where typical Shorts shout with neon boxes and frantic cuts, Mahagata slows the viewer down in the first two seconds with atmospheric darkness, warm gold highlights, textured paper/ink transitions, and resonant orchestral swells.

- **Visual Mood:** Sacred charcoal darkness lit by burnished gold and terracotta; aged parchment contrast; organic ink and paper textures.
- **Pacing:** `24 fps` filmic cadence — a 2–3s mysterious hook, a calm 3-beat narrative arc, and a lingering final question or reveal.
- **Thumbnail Rule (`Minimal Intrigue`):** One dramatic focal subject, chiaroscuro lighting, generous negative space, and **1–3 words maximum**.

---

## 2. Color System (`Sacred Charcoal & Burnished Gold`)

Follow the **60 / 30 / 10** visual balance across frames, cards, and thumbnails:

| Role | Name | Hex | RGB | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Dark (60%)** | Sacred Charcoal | `#141210` | `20, 18, 16` | Deep backgrounds, vignettes, chiaroscuro shadows, dark end-cards |
| **Surface Dark** | Deep Umber | `#1E1916` | `30, 25, 22` | Subtle card panels, quote plates, timeline bands |
| **Primary Light (30%)** | Warm Parchment | `#F2E9D8` | `242, 233, 216` | Primary caption text, editorial titles, paper transition textures |
| **Secondary Light** | Aged Ivory | `#DDD0B8` | `221, 208, 184` | Subtitles, secondary narration labels, date/location metadata |
| **Primary Accent (10%)** | Burnished Gold | `#C89B3C` | `200, 155, 60` | Keyword caption highlights, monogram seal, chapter rules, light leaks |
| **Secondary Accent** | Terracotta Seal | `#B85032` | `184, 80, 50` | Dramatic beat accents, historical stamps, tension highlights |
| **Muted Accent** | Smoked Bronze | `#8C6D3F` | `140, 109, 63` | Hairline dividers, subtle corner watermarks, secondary borders |

### Color Grading Rule in DaVinci Resolve
- **Timeline Color Space:** `Rec.709 (Scene)` / `Rec.709-A` (or `Gamma 2.4` for dark-room grading).
- **Palette Discipline:** Slightly warm midtones (`+0.03` toward amber), deep neutral-warm blacks (never crushed pure `#000000` — anchor shadow floor around `5%–7%` IRE so `#141210` feels filmic), gentle highlight roll-off toward parchment `#F2E9D8`.

---

## 3. Typography System (Bilingual English + Hinglish / Devanagari)

Download and install these free open-source Google Fonts into `00_Brand_System/03_Typography_Fonts/` so DaVinci Resolve Text+ and Fusion read them natively:

| Role | Latin Font | Devanagari Companion | Weight | DaVinci Resolve Text+ Specs (`1080×1920`) |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Title / Hook** | `Cinzel` | `Noto Serif Devanagari` | Bold (`700`) / SemiBold (`600`) | Size `0.075–0.095`, Tracking `+0.08`, Warm Parchment `#F2E9D8` or Gold `#C89B3C` |
| **Story Serif / Quotes** | `Cormorant Garamond` | `Noto Serif Devanagari` | SemiBold / Italic (`600`) | Size `0.055–0.068`, Line Spacing `1.15`, Aged Ivory `#DDD0B8` |
| **Shorts Captions (Body)** | `Plus Jakarta Sans` | `Noto Sans Devanagari` | Medium (`500`) & Bold (`700`) | Size `0.044–0.050`, Tracking `+0.02`, Centered, Soft Shadow |
| **Dates / Citations** | `Plus Jakarta Sans` | `Noto Sans Devanagari` | SemiBold (`600`) Uppercase | Size `0.028–0.032`, Tracking `+0.16`, Smoked Bronze `#8C6D3F` or Gold `#C89B3C` |

### Hinglish Mixed-Script Tip
- When writing Hinglish in Latin script (e.g., *"Yahi tha unka sabse bada rahasya"*), use **`Plus Jakarta Sans`** (clean legibility at 9:16 mobile sizes) with **Burnished Gold `#C89B3C`** on 1–2 emotional anchor words per line.
- When mixing Devanagari script alongside Latin in the same title card or quote, pair **`Noto Serif Devanagari`** with **`Cormorant Garamond`** at ~`94%` relative scale so ascenders and visual weight align cleanly.

---

## 4. 9:16 YouTube Shorts Safe Zones & Caption Grammar

Canvas: **`1080 × 1920 px`** (Vertical 9:16)

### Safe Zone Boundaries
- **Top Dead Zone (`0–220 px` / top `11.5%`):** Keep clear of critical text (Shorts header / search bar).
- **Bottom Dead Zone (`1500–1920 px` / bottom `22%`):** Keep clear (channel handle, video title, audio ticker).
- **Right Edge Dead Zone (`940–1080 px` / right `13%`):** Keep clear (`600–1500 px` vertical span holds Like, Comment, Share, Remix icons).
- **Active Visual Stage:** `x: 72 px` to `930 px`, `y: 240 px` to `1480 px`.

### Caption Style: `Editorial Centered Whisper`
- **Placement:** Centered horizontally (`x = 0.5`), positioned at **`y = 0.30` to `0.34`** from bottom (roughly `y = 1270–1340 px` from top — well above the Shorts description UI).
- **Phrase Length:** Max **4–6 words per beat**, broken into 1–2 balanced lines. Never dump full paragraphs.
- **Styling:**
  - Base text: Warm Parchment `#F2E9D8`
  - Key narrative word(s): Burnished Gold `#C89B3C` (or Terracotta `#B85032` for conflict/danger words)
  - Background: **No heavy box.** Use a subtle multi-pass soft drop shadow (`Color: #141210`, Opacity `75%`, Blur `12–18 px`, Offset `0, 4`) plus an optional very faint dark gradient scrim behind the lower third of the frame.
  - Transition: Gentle `4-frame` opacity ease (`0% → 100%`) at `24 fps`.

---

## 5. Motion, Texture & Transition Grammar (DaVinci Resolve / Fusion)

1. **Frame Rate:** `24.000 fps` (or `23.976 fps`) for true cinematic motion cadence.
2. **Beat Transitions (Signature):**
   - **Ink-Bleed Reveal:** Animated organic ink-blot luma matte (`FastNoise` + `Displacement` + `SoftGlow` in Fusion) transitioning between historical scenes or chapters.
   - **Paper-Tear / Scroll Wipe:** Subtle torn-edge parchment wipe for shifting between eras, quotes, or archival fragments.
   - **Warm Light-Leak Wash:** Amber/gold optical flare (`#C89B3C` → `#B85032`) over `8–14 frames` (`0.35s–0.6s`) to bridge intense emotional turns without harsh hard cuts.
3. **Camera Motion:** Slow, deliberate drift (`2%–5%` zoom or pan across `4–6 seconds`) — never frantic shake unless punctuating a sudden war-drum impact.
4. **Logo Seal (`Minimal Monogram Seal`):**
   - **Corner Watermark (optional on clean plates):** Top-left inside safe zone (`x: 84 px, y: 240 px`), `72 × 72 px`, `35%–45%` opacity in Smoked Bronze `#8C6D3F` or Parchment `#F2E9D8`.
   - **End-Card Signature (Final `1.5–2.0s`):** Full Burnished Gold `#C89B3C` seal centered over Sacred Charcoal `#141210` with `MAHAGATA` spaced Cinzel wordmark underneath.

---

## 6. Audio & Sound Design Signature (`Cinematic Orchestral Swell`)

- **Integrated Loudness Target:** `-14 LUFS` (YouTube standard), True Peak ceiling `-1.0 dBTP`.
- **Voiceover / Narration:** `-12 to -16 dBFS` peak, warm mid-low presence (`+1.5 dB` shelf around `120–180 Hz`, de-essed, clean noise gate).
- **Music Bed:** Moody strings, low cello/contrabass drones, building subtly into Beat 2 & Beat 3; keep under dialogue at `-20 to -26 dBFS` with gentle sidechain/EQ dip at `1–3 kHz`.
- **Plot-Turn Accents:** Deep war-drum / taiko hit (`-10 to -12 dBFS` momentary) synced precisely with ink-bleed or light-leak transitions at major narrative reveals.
- **Foley Discipline:** Subtle parchment rustle or ink-stroke transient (`-24 dBFS`) on paper-tear transitions.

---

## 7. DaVinci Resolve Export Preset (YouTube Shorts)

- **Format:** `.mp4`
- **Codec:** `H.265` (Main10 if available) or `H.264` (NVIDIA/Hardware or Native)
- **Resolution:** `1080 × 1920` (Vertical)
- **Frame Rate:** `24` (or `23.976`)
- **Bitrate:** Constant/Restrict to `22,000–30,000 Kbps` (`22–30 Mbps`)
- **Audio:** `AAC`, `48 kHz`, `320 Kbps`, Stereo

---

## 8. Locked Reference Editing Style (`v1.1` — Added 2026-11-28)

> **Source Study:** [STYLE_BREAKDOWN.md](../../research/batches/2026-11-28_mythology-style-study/STYLE_BREAKDOWN.md) (`go9Um4hxHkg`, `KYTURdsQJr0`, `qUfnho40TlE`)  
> **Canonical Rules:** [brand/style.md](../../brand/style.md) | **Reference Build:** `03_Shorts_Vertical/SH001_Episode-1-The-Origin_RefStyle/`

This extension pairs with `v1.0` above when building kinetic Shorts (`30 fps` HyperFrames workflow):

- **Frame Rate & Beat Density:** `30 fps` timeline; macro scene change every `4–10s`, with micro visual events every `1.5–3s` (badge entrance, crimson strikethrough stamp, lore box, or snap punch-in).
- **Color Extension:** Midnight void `#080818` / `#080808`, indigo `#181828`, amber-gold highlights `#F5B82E` / `#E6C46D`, badge accent gold `#E5B84B`, crimson strikethrough `#C93B2B`, slate blue `#3C6C9C`.
- **Badges & Callouts:**
  - Top-left character/beat badge (`3px` `#E5B84B` vertical gold bar + `rgba(8, 10, 18, 0.78)` panel, Gold Serif ALL-CAPS title `Playfair Display`/`Cinzel`, thin rule, White Bold Sans epithet `Inter`).
  - Centered kinetic chapter opener with crimson `#C93B2B` slash strikethroughs (`NO TIME`, `NO STARS`, `NO GODS`).
  - Upper-right `1px` gold-bordered translucent lore box kept inside Shorts safe zone above focal eyes (`top: 295px` on `1080×1920`).
- **Kinetic Captions:** Bold `Inter` (`700`) `#FFFFFF` alternating inline `#F5B82E` gold keywords and full-line `#F5B82E` gold thesis punchlines.
- **Zoom & Transition Grammar:** Slow atmospheric drift (`1.00 → 1.08`), `10-frame` `power3.out` step punch-ins (`1.00 → 1.16 → 1.28`) on key reveals, and `0.4–0.6s` ghosted cross-dissolves on calm scene bridges.
- **Audio & SFX Targets:** `-14.5 LUFS` target (`-14` to `-16 LUFS`), `-1.0 dBFS` true peak; onset-synced `pop`/`whoosh-short` on UI stamps & badges, `riser` + `impact-bass` on climaxes and punch-ins, and `chime` on the closing seal.
