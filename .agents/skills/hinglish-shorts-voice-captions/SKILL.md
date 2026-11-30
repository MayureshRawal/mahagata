---
name: hinglish-shorts-voice-captions
description: Hinglish 60s YouTube Shorts voiceover synthesis (edge-tts hi-IN-MadhurNeural), word-level timing extraction, Montserrat title-matched Hinglish captions, Devanagari Sanskrit typography rules, SFX layering, and FFmpeg loudness verification. Use whenever creating Hinglish voiceovers and burned-in captions on 9:16 Shorts.
---

# Hinglish Neural Voiceover & Synced Montserrat Captions

Produce natural, fast-paced Hinglish storytelling audio and title-matched captions synced down to the exact word boundary.

## 1. Script & Hook Structure
- **Length:** 125–140 spoken words for a crisp 60-second Short.
- **Opening Hook:** Start directly with a Hinglish *"Did you know"* hook (`"Kya aap jaante ho?..."`) anchored cleanly within `0:00–0:08s`.
- **Easy Conversational Hinglish:** Natural everyday Hindi grammar mixed with familiar English anchor words (`cosmic egg`, `universe`, `existence`, `cycles`, `interesting number`) — easy for wide Indian & global Shorts audiences to understand.

## 2. Free Neural Hinglish Voiceover (`edge-tts` + `ffmpeg`)
- **Voice Model:** Microsoft Edge Neural `hi-IN-MadhurNeural`.
- **Delivery Tuning:** `--rate=+42% --pitch=-2Hz` for brisk, authoritative storytelling, then trim trailing silence per clip and apply `atempo=1.16` if extra tightening is needed to hold `56–58s` total speech inside `60.0s`.
- **Word Boundaries:** Save `edge-tts` WordBoundary metadata into `assets/audio/vo_timings.json` scaled proportionally to final trimmed clip durations so caption cues snap accurately to speech.
- **Font Discipline (HyperFrames Lint Safe):** Every Devanagari character inside HTML/SVG must use a declared `@font-face` (`Kokila` `assets/fonts/kokilab.ttf`). Never leave undeclared fallback fonts (e.g., `"Nirmala UI"`) in CSS — `hyperframes lint` flags them as errors.

## 3. Synced `Montserrat` Captions (`compositions/captions.html`)
- **Typeface Matching Title Text:** Load `Montserrat` Bold (`700`), ExtraBold (`800`), and Black (`900`) locally via `@font-face`.
- **Safe-Zone Placement:** `left: 120px; width: 768px; bottom: 615px;` (`y ~ 1190–1296px`) with a single soft radial `.cap-scrim` (`bottom: 565px; height: 190px;`).
- **Emphasis Style:** Body lines in `42px` `Montserrat` ExtraBold `#FFFFFF`; highlighted key nouns (`KAMA`, `BRAHMANDA`, `VISHNU`, `BRAHMA`, `PART 2 MEIN!`) in `Montserrat` Black `#F6C957`. Keep visual characters (`y <= 1180px`) cleanly above the caption lane.

## 4. Non-Overlapping SFX & Loudness Check
- Place `vo-01..vo-05` on **Track 3**, punctuation impacts/pops/whooshes/chimes on **Track 4**, and rising tension beds (`riser.mp3`) on **Track 5** with zero overlapping clips inside the same track.
- Verify post-render audio analytically using:
  `ffmpeg -nostats -i output.mp4 -af ebur128=peak=true -f null -`
- **Target Range:** `-13` to `-14 LUFS` integrated, true peak `<= -1.0 dBFS`.
