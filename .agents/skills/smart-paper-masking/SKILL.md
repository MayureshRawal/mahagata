---
name: smart-paper-masking
description: Pixel-accurate silhouette extraction, floodfill segmentation, seamless painted wave tiling, background inpainting, and mandala ring-seam alignment using Sharp for HyperFrames motion graphics. Use instead of naive CSS circle/polygon slicing whenever animating painted characters, cracking eggshells, lotuses, or rotating celestial wheels over patterned backgrounds.
---

# Smart Paper Masking & Seamless Background Continuity

Never slice across repeating wave lines, celestial stars, or lotus petals with naive CSS `clip-path: circle()` or rectangular `polygon()` cutouts over a duplicated JPEG. Whenever an element rotates, scales, or shifts, broken background patterns immediately give away the mask.

## Core Principles (Learned from Production)
1. **True-Contour PNG Silhouettes First:** Use `sharp` pixel floodfill + connected-component filtering (`scripts/extract_cutouts.mjs`) to isolate exact object contours (cracked eggshells, golden lotus petals + flame seeds, resting gods, horned demons) into transparent PNGs.
2. **Seamless Clean Backgrounds Behind Cutouts:**
   - **Scene/Void Inpainting:** Fill the erased silhouette inside the empty dark sky/slate void cleanly using sampled median background RGB + deterministic grain (`bg_s1_clean.jpg`, `bg_s2_clean.jpg`) so surrounding hand-drawn waves never break or duplicate.
   - **Seamless Repeating Waves:** Build dedicated wave-only backdrops (`bg_s3_waves.jpg`, `ocean_waves.jpg`) by extracting pure wave strips (avoiding frame borders and double-crest seams) and vertically mirroring/alternating strips across `1080x1920`.
3. **Mandala Ring-Seam Alignment (Never Cut Across Petals/Stars):**
   - Scan radially from true pixel center `(cx, cy)` to find exact solid dark-ink/gold concentric ring borders.
   - Only extract/rotate inner disks strictly along a continuous solid ring seam (e.g., Earth globe disk centered at `(cx, cy)` inside its solid black/gold border), keeping outer Sun/Moon medallions and pointed lotus petals continuous with the starry sky.
4. **Aspect-Locked Diorama Wrapper:**
   - If source plates are `768x1376` (`0.558` aspect) and target is `1080x1920` (`0.5625` aspect), wrap full-plate layers in a shared `width: 1080px; height: 1935px; top: -7.5px;` container (`scale = 1.40625`) rather than relying on ambiguous `object-fit: cover` crops, ensuring pixel-exact overlay registration (`left = srcX * 1.40625`, `top = srcY * 1.40625`).
5. **Feathered Multi-Plane Depth:**
   - When separating foreground figures from looming background characters in the same painted frame (e.g., Brahma meditating in front of surging Madhu & Kaitabha), pair a subtle unclipped base layer with `radial-gradient` `-webkit-mask-image` / `mask-image` radial feathers so zero horizontal polygon edges appear.

## Helper Script
Run or adapt `scripts/extract_cutouts.mjs` inside this skill folder to test floodfill tolerances, speckle connected-component thresholds (`area >= 600px`), and 1px edge anti-aliasing. Always visually inspect extracted `.png` alpha channels and test frames before running full delivery renders.
