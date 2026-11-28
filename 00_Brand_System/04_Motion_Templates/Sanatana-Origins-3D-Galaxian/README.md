# Sanatana Origins — 3D Cosmic Galaxian Template

Reusable HyperFrames template extracted from **Ep. 01: The Vedic Big Bang**.

## Included
- `index.html` — 9:16 vertical timeline (`1080×1920`, `30 fps`, no burned-in captions so subtitles can be added in DaVinci Resolve).
- `compositions/scene-01-hook.html` .. `scene-06-outro.html` — 3D seeded `<canvas>` fly-through cyan/gold stardust layers, *Ramayana*-palette plasma washes, Montserrat ExtraBold/Black hero titles, and archival scripture manuscript cards.
- `assets/fonts/` — Local `Montserrat` (`SemiBold`, `Bold`, `ExtraBold`, `Black`).
- `assets/logos/` — `mahagata_seal_gold.svg` & `mahagata_seal_stamp.svg`.

## New Episode Setup
1. Duplicate this folder into `03_Shorts_Vertical/SO00X_Sanatana-Origins_<Slug>/`.
2. Add episode cosmic plates into `assets/scenes/`, scripture scans into `assets/scriptures/`, narration (`vo-*.wav`) into `assets/audio/`, and SFX into `assets/sfx/` (shared SFX can be copied from `01_Channel_Library/`).
3. Update `index.html` durations & audio cues, run `hyperframes check --safe-zone shorts`, then `hyperframes render --quality delivery`.

See [brand/style_sanatana_origins.md](../../../brand/style_sanatana_origins.md) for the full design spec.
