# Youtube Mahagata Channel — Video Editing Workspace

## Folder Structure

- `00_Brand_System/` — Channel-wide brand identity, logos, color palettes, LUTs, fonts, motion templates, thumbnail templates, and brand guidelines.
- `01_Channel_Library/` — Shared evergreen assets reused across episodes (music beds, SFX packs, reusable B-roll, intro/outro stingers).
- `02_Episodes/` — Long-form video projects. Duplicate `_TEMPLATE_Episode` for each new video.
- `03_Shorts_Vertical/` — 9:16 YouTube Shorts projects. Duplicate `_TEMPLATE_Short` for each new short.
- `99_Archive/` — Completed and backed-up episode folders.
- `.agents/skills/` — Installed `ytb-research-skills` (11 YouTube research, hook, channel analysis & scriptwriting skills) and `hyperframes` (9 HTML-to-video creation, registry, media & conversion skills).
- `tools/`, `brand/`, `research/`, `GEMINI.md` — Companion CLI scripts (`yt.py`, `reel_fetch.py`, `thumbs.py`, `script_check.py`) and research/brand context directories for the skills.

## Research Skills Setup (Optional Next Steps)

1. Install Python packages: `pip install -r requirements.txt`
2. Install FFmpeg (for `watch` / `reel_fetch.py` frame extraction): `winget install Gyan.FFmpeg`
3. Add a free YouTube Data API v3 key to `tools/.env` (see [tools/YT_API_KEY_SETUP.md](tools/YT_API_KEY_SETUP.md)) for channel outlier scans, view counts, and comments.

## Naming Convention

Use consistent, sortable names for every new episode folder and export:

- **Episode Folder:** `EP001_YYYY-MM-DD_Short-Topic-Slug`
- **Project File:** `EP001_Short-Topic-Slug_v01`
- **Draft Export:** `EP001_Short-Topic-Slug_DRAFT_v01.mp4`
- **Final Export:** `EP001_Short-Topic-Slug_FINAL_4K.mp4`
- **Thumbnail:** `EP001_Short-Topic-Slug_THUMB_v01.png`
