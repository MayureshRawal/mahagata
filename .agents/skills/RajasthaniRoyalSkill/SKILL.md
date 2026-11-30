---
name: RajasthaniRoyalSkill
description: Master all-in-one skill combining HyperFrames, HyperFrames CLI, Media-Use, Scriptwriting, Indian Pahari/Rajasthani Miniature Painting art direction, Sharp smart pixel paper masking, Hinglish neural voiceover (hi-IN-MadhurNeural), and synced Montserrat + Kokila captions into a single end-to-end 60-second YouTube Shorts pipeline. Use whenever the creator asks to make a full video using RajasthaniRoyalSkill or wants all Sanatana Origins miniature skills run together at once.
---

# RajasthaniRoyalSkill — All-in-One Rajasthani/Pahari Miniature Video Suite

This unified master skill orchestrates every component required to take a topic from idea to rendered `1080x1920` (9:16) 60-second YouTube Short in the locked **Traditional Indian Rajasthani / Pahari Miniature Painting + Layered Moving Paper-Cutout** style.

It combines and activates:
- `hyperframes` & `hyperframes-cli` (composition architecture, safe-zone validation, snapshot debugging, delivery MP4 rendering)
- `script` & `media-use` (Hinglish hook storytelling, `edge-tts` neural narration, SFX layering)
- `pahari-miniature-video` (pigment palette, ink outlines, paper relief shadows, vignette scrims, archival folios)
- `smart-paper-masking` (Sharp pixel floodfill cutouts, seamless wave tiling, void inpainting, mandala ring-seam alignment)
- `hinglish-shorts-voice-captions` (`hi-IN-MadhurNeural` voice + `Montserrat` captions + `Kokila` Devanagari Sanskrit plaques)
- `sanatana-origins-episodic-template` (5-scene 60s structure & Windows verification gates)

---

## Phase 1: Script, References & Archival Folios
1. Write a **125–140 spoken word** Hinglish script divided into 5 beats across `60.0s`:
   - **Scene 1 (`0:00–0:08.5`):** Direct *"Kya aap jaante ho?"* / *"Did you know"* hook + Series/Episode hero title (`SANATANA ORIGINS`) $\rightarrow$ Scripture badge & archival manuscript folio.
   - **Scene 2 (`0:08.5–0:20.4`):** Core philosophical question + manuscript folio $\rightarrow$ Sanskrit verse plaque (`Kokila Bold`) + centerpiece reveal.
   - **Scene 3 (`0:20.4–0:30.2`):** Purana cosmogony + dual folio swap $\rightarrow$ Cracking/opening animated paper diorama reveal + Sanskrit plaque.
   - **Scene 4 (`0:30.2–0:42.7`):** Illuminated folio $\rightarrow$ High-impact scale/age comparison plaque (`4.32 BILLION vs 4.54 BILLION YEARS`) over rotating Earth mandala.
   - **Scene 5 (`0:42.7–1:00.0`):** Multi-beat confrontation diorama (**Beat A:** main character(s) resting/acting over painted waves while antagonists emerge in isolated cutouts $\rightarrow$ **Beat B:** sharp transition to protagonist threatened from behind $\rightarrow$ **Beat C:** crimson outro scrim + `PART N` cliffhanger lockup).
2. Always confirm the Hinglish script with the creator before synthesizing audio or rendering final video.
3. Gather/verify authentic public-domain archival scripture/manuscript scans into `assets/scriptures/` and authentic miniature artwork (`768x1376` portrait or cropped paintings) into `assets/miniature/`.

---

## Phase 2: Hinglish Neural Audio & Non-Overlapping SFX
1. Synthesize `assets/audio/vo-01.wav` .. `vo-05.wav` using **Microsoft Edge Neural `hi-IN-MadhurNeural`** (`--rate=+42% --pitch=-2Hz`), trim trailing silence cleanly, and speed-normalize slightly (`atempo=1.16` max if needed) so total speech stays `56–58s` inside a `60.0s` timeline.
2. Save exact per-word start/end timestamps into `assets/audio/vo_timings.json` (scaled accurately to final trimmed durations).
3. Place voice clips sequentially on **Track 3**, impact/pop/whoosh/chime SFX on **Track 4**, and rising tension beds (`riser.mp3`) on **Track 5** — never overlapping two clips on the same audio track.

---

## Phase 3: Smart Paper Masking & Seamless Backgrounds (`scripts/extract_cutouts.mjs`)
**Zero crude CSS `circle()` or `polygon()` slicing across repeating wave/petal/star patterns.** Follow these exact rules:
1. **True-Contour PNG Silhouettes:** Run `sharp` border/seed floodfill + connected-component noise filtering (`area >= 600px`) + 1px anti-aliased edge smoothing via `scripts/extract_cutouts.mjs`:
   - Extract each hero object, eggshell half, lotus blossom, god, or demon cleanly onto transparent background.
   - Visually inspect every extracted PNG via `read_file` to catch halo dots or accidentally erased light pigments (tune `maxLum` down around bright white elements like Shesha's hood).
2. **Seamless Painted Backgrounds:**
   - Never move a cutout cut from a duplicate background JPEG over itself.
   - Build continuous, unbroken wave tiles (`bg_s3_waves.jpg`, `ocean_waves.jpg`) by extracting clean internal wave strips (avoiding painted frame borders and double-crest lines) and mirroring alternating horizontal bands across `1080x1920`.
   - For isolated central reveals in empty dark voids/skies (`bg_s1_clean.jpg`, `bg_s2_clean.jpg`), cleanly fill the erased silhouette using sampled median sky/slate RGB + subtle deterministic grain.
3. **Mandala Ring-Seam Alignment:**
   - When rotating celestial wheels or globes inside concentric mandalas (`m04_earth_kalpa`), scan radially from true pixel center `(cx, cy)` to locate exact dark-ink/gold circular ring grooves. Use `extractConcentricDisk()` strictly inside an unbroken ring groove so outer petals, Sun/Moon medallions, and starry cosmos never tear or misalign.

---

## Phase 4: HyperFrames Composition Assembly & Captions
1. **Master Timeline (`index.html`):** `1080x1920`, `30 fps`, `60s`, Track 0 (5 HTML scenes) + Track 2 (`compositions/captions.html`) + Tracks 3–5 (VO + SFX).
2. **Aspect-Locked Diorama Framing:** Wrap `768x1376` layered scenes inside `width: 1080px; height: 1935px; top: -7.5px;` (`scale = 1.40625`) so overlay PNGs register pixel-for-pixel at `(srcX * 1.40625, srcY * 1.40625)`.
3. **Typography & Fonts (`@font-face` Only):**
   - Load `Montserrat` (`SemiBold 600`, `Bold 700`, `ExtraBold 800`, `Black 900`) and `Kokila Bold` (`700`) via `@font-face` in `assets/fonts/`. Never specify un-declared system fallback fonts in CSS (`hyperframes lint` fails on undeclared fonts).
   - **Captions (`captions.html`):** Place at `left: 120px; width: 768px; bottom: 615px;` (`42px` `Montserrat` ExtraBold `#FFFFFF` + Black `#F6C957` keyword highlights, single radial `.cap-scrim`). Keep bottom edges of animated characters (`Beat A`) above `y = 1180px`.
   - **Swapping Folios:** Set `background: #140D1B;` on swapping folio images so previous cards don't peek through letterboxed margins.
4. **Motion & Overlay Safety:**
   - Give every late-appearing fullscreen scrim/flash/beat layer `style="opacity: 0;"` in HTML AND `gsap.set(..., { opacity: 0 })` before timeline creation.
   - Use deterministic seeded math (`state.p`) for `<canvas>` gold/vermilion motes — zero `Math.random()`, zero CSS `rotateX`/`rotateY` card tilts.

---

## Phase 5: HyperFrames Validation, Render & FFmpeg Verification
Run HyperFrames CLI commands outside sandbox (`BypassSandbox: true`) on Windows:
1. **Validate Composition:**
   `node <HYPERFRAMES_MJS> check "<projectDir>" --json --safe-zone shorts`
   Verify `ok: true`, `lint.errorCount === 0`, `runtime.errorCount === 0`, `audio.errorCount === 0`.
2. **Snapshot Gate Frames:**
   `node <HYPERFRAMES_MJS> snapshot "<projectDir>" --at=<hook>,<mid>,<crack>,<mandala>,<beatA>,<beatB>,<outro> --no-end -o "<scratch>/snaps"`
   Inspect captured PNGs visually via `read_file` before committing to full render.
3. **Delivery Render (Windows Lock-Safe):**
   `node <HYPERFRAMES_MJS> render "<projectDir>" --quality delivery --workers 1 -o "<projectDir>/<EpisodeName>_v2.mp4"`
   *(Use a fresh versioned filename if an older `.mp4` might be held open to avoid `EPERM: operation not permitted, rename`.)*
4. **Stream, Loudness & Decoded Frame Verification:**
   - `ffprobe`: Confirm `1080x1920` H.264, `30/1` fps, `60.0s`, `48000 Hz` AAC stereo.
   - `ffmpeg -nostats -i <final.mp4> -af ebur128=peak=true -f null -`: Confirm `-13` to `-14 LUFS` integrated and `<= -1.0 dBFS` true peak.
   - Extract 3–5 decoded PNG frames directly from `<final.mp4>` across key cuts and visually inspect via `read_file`.
