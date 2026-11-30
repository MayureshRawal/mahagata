# Sanatana Origins & Mahagata Skills Guide

This directory contains your reusable video-production, masking, voiceover, and YouTube strategy skills.

---

## Quick Start: All-in-One Master Skill

### `RajasthaniRoyalSkill`
**Path:** [RajasthaniRoyalSkill/SKILL.md](RajasthaniRoyalSkill/SKILL.md)

**How to use it:**
Mention `RajasthaniRoyalSkill` directly in any chat prompt when you want a complete video built end to end:
> *"Make Sanatana Origins Episode 2 on Samudra Manthan using `RajasthaniRoyalSkill` — send me the Hinglish script first before generating the video."*

**What it is capable of:**
- Runs the entire 60-second vertical (`1080x1920`, `30 fps`) production pipeline in one workflow, automatically combining `script`, `media-use`, `hyperframes`, `hyperframes-cli`, and all 4 custom miniature skills below.
- Writes a 125–140 word Hinglish script opening with a *"Kya aap jaante ho?"* hook, confirms the script with you, synthesizes `hi-IN-MadhurNeural` voiceovers with exact word timings, isolates/animates Indian Rajasthani & Pahari miniature paper cutouts over seamless wave/mandala backgrounds, syncs `Montserrat` captions + `Kokila` Sanskrit plaques, runs `hyperframes check --safe-zone shorts`, renders `--quality delivery`, and verifies final streams + `ebur128` loudness + decoded frames.

---

## Modular Custom Skills (Use Individually Anytime)

### 1. `pahari-miniature-video`
**Path:** [pahari-miniature-video/SKILL.md](pahari-miniature-video/SKILL.md)

- **How to use it:** Ask to apply the *Pahari / Rajasthani miniature painting style* when creating scenes, moodboards, or art-directed HTML animations (e.g. *"Style this scene with `pahari-miniature-video`"*).
- **What it is capable of:**
  - Enforces traditional miniature painting look & feel: flat vivid mineral pigments, delicate dark ink outlines, wavy hand-painted cosmic oceans, deep indigo-crimson vignettes (`#140D1B`), and paper-relief drop shadows (`drop-shadow`).
  - Replaces sci-fi cyan washes with warm antique gold-leaf (`#F6C957`) & vermilion (`#E85D3F`) deterministic `<canvas>` dust flecks.
  - Styles top manuscript citation badges, dark vignette scrims over bright parchment art, `Kokila Bold` Sanskrit verse plaques, and opaque `#140D1B` folio swap frames so portrait margins never bleed across crossfades.

### 2. `smart-paper-masking`
**Path:** [smart-paper-masking/SKILL.md](smart-paper-masking/SKILL.md) | **Helper:** [extract_cutouts.mjs](smart-paper-masking/scripts/extract_cutouts.mjs)

- **How to use it:** Invoke whenever objects, gods, demons, cracking shells, lotuses, or celestial globes must move independently over patterned waves/skies without line breaks (e.g. *"Use `smart-paper-masking` so the background waves don't break"*).
- **What it is capable of:**
  - **True-Contour PNG Extraction:** Uses `sharp` floodfill + connected-component speckle cleanup (`>= 600px`) + 1px edge anti-aliasing so irregular characters/shells extract cleanly instead of using crude CSS circles or rectangles.
  - **Seamless Wave & Void Backgrounds:** Builds unbroken horizontal cosmic wave tiles (`ocean_waves.jpg`, `bg_s3_waves.jpg`) and fills erased center voids with matching grain (`bg_s1_clean.jpg`, `bg_s2_clean.jpg`).
  - **Mandala Ring-Seam Alignment:** Measures true center `(cx, cy)` and inner dark-ink circular seams so spinning globes (`cut_s4_earth.png`) never slice lotus petals, stars, Sun, or Moon medallions.
  - **Aspect-Locked Diorama Wrapper:** Uses exact `1080x1935` (`top: -7.5px`) wrappers for `768x1376` plates for zero alignment drift.

### 3. `hinglish-shorts-voice-captions`
**Path:** [hinglish-shorts-voice-captions/SKILL.md](hinglish-shorts-voice-captions/SKILL.md)

- **How to use it:** Invoke when adding realistic Hindi/Hinglish voice narration, burned-in captions, or Devanagari verses to a Short (e.g. *"Generate Hinglish VO and synced Montserrat captions with `hinglish-shorts-voice-captions`"*).
- **What it is capable of:**
  - Synthesizes brisk natural narration via free Microsoft Edge Neural (`hi-IN-MadhurNeural`, `--rate=+42% --pitch=-2Hz`, trailing silence trimmed) and extracts exact word-level timing (`vo_timings.json`).
  - Syncs 42px `Montserrat` ExtraBold (`#FFFFFF`) / Black (`#F6C957`) captions (`bottom: 615px`) with a single soft radial scrim while enforcing safe clearance for foreground characters (`y <= 1180px`).
  - Prevents HyperFrames lint font failures by using local `@font-face` (`Montserrat` & `Kokila Bold`) with zero undeclared CSS fallbacks, layers Track 3 VO + Track 4/5 non-overlapping SFX, and checks final `ffmpeg ebur128` loudness (`-13` to `-14 LUFS`, `<= -1.0 dBFS` true peak).

### 4. `sanatana-origins-episodic-template`
**Path:** [sanatana-origins-episodic-template/SKILL.md](sanatana-origins-episodic-template/SKILL.md)

- **How to use it:** Invoke to scaffold a new 60-second episode in the repeatable *Sanatana Origins* format (e.g. *"Start Ep 02 using `sanatana-origins-episodic-template`"*).
- **What it is capable of:**
  - Provides the locked 5-scene timing structure: Hook (`0–8.5s`) $\rightarrow$ Primordial Question (`8.5–20.4s`) $\rightarrow$ Cosmogony Burst (`20.4–30.2s`) $\rightarrow$ Scale/Time Comparison (`30.2–42.7s`) $\rightarrow$ Multi-Beat Confrontation & `PART N` Cliffhanger (`42.7–60.0s`).
  - Enforces pre-flight HyperFrames & Windows guardrails: `style="opacity: 0;"` + `gsap.set` for reveal overlays, `BypassSandbox` Chromium execution on Windows, versioned `.mp4` naming to dodge locked-file `EPERM` errors, and post-render decoded frame inspection.

---

## Core Companion Skills Used in Video Production
- **`hyperframes`** ([hyperframes/SKILL.md](hyperframes/SKILL.md)): HTML/GSAP multi-track timeline composition, responsive 9:16 layout rules, and deterministic animation patterns.
- **`hyperframes-cli`** ([hyperframes-cli/SKILL.md](hyperframes-cli/SKILL.md)): Composition validation (`check --json --safe-zone shorts`), frame inspection (`snapshot`), and final video encoding (`render --quality delivery --workers 1`).
- **`media-use`** ([media-use/SKILL.md](media-use/SKILL.md)): Neural TTS audio generation (`edge-tts`), SFX sourcing/mixing, and automated asset extraction.
- **`script`** ([script/SKILL.md](script/SKILL.md)): Hook craftsmanship (*"Did you know / Kya aap jaante ho?"*), conversational Hinglish pacing, and cliffhanger retention structure.
