---
name: pahari-miniature-video
description: Visual direction, palette, layered paper-cutout depth, lighting, and archival folio styling for Indian Rajasthani / Pahari mythological miniature painted videos in HyperFrames. Use when generating or styling miniature painting art, animated museum dioramas, warm gold-and-vermilion particle fields, or high-contrast dark scrims over bright painted backgrounds.
---

# Pahari & Rajasthani Miniature Paper-Cut Video Style

Transform traditional flat mythological miniature paintings (Pahari / Kangra / Basohli / Rajasthani school) into living 2.5D animated museum dioramas without losing authentic hand-painted charm.

## 1. Visual Aesthetic Rules
- **Authentic Pigments:** Bold, delicate dark-ink outlines defining every character, mountain, serpent coil, lotus petal, and wave. Flat, vivid mineral pigments (warm parchment gold `#F6C957`, vermilion `#E85D3F`, indigo `#140D1B`, olive green, coral red, lapis blue) instead of photorealistic 3D shading or neon cyber glows.
- **No Sci-Fi Washes:** Never apply synthetic neon cyan or chrome lighting (`rgba(0, 212, 255, ...)`). Use subtle antique gold-leaf luminescence (`rgba(246, 201, 87, 0.25)`) and crimson-indigo shadows.
- **Layered 2.5D Paper Relief:** Separate hero silhouettes onto independent z-layers with soft warm-black paper drop shadows (`filter: drop-shadow(0 18px 28px rgba(10, 5, 16, 0.85))`) so animated figures gently hover above flowing painted waves.

## 2. Deterministic Texture & Motion
- **Canvas Micro-Life:** Render subtle seeded gold-leaf and vermilion dust motes (`#F6C957` and `#E85D3F` / `#FFF4CC`) on an HTML5 `<canvas>` driven strictly by GSAP progress (`state.p`). Never use `Math.random()` inside render loops or CSS `rotateX`/`rotateY` flips.
- **Wave & Cosmos Contrast Scrims:** Because painted waves and parchment borders are lighter than outer space, apply a dual vertical vignette (`linear-gradient(180deg, rgba(16,10,22,0.56) 0%, rgba(16,10,22,0.08) 28%, rgba(16,10,22,0.14) 58%, rgba(12,7,16,0.82) 100%)`) on every scene stage so white typography and badges maintain high contrast.

## 3. Archival Manuscript Cards & Sanskrit Plaques
- **Citation Badges:** Anchor at `left: 120px; top: 295px;` with dark indigo parchment fill (`rgba(16, 10, 22, 0.92)`), gold accent bar (`#FFD147`), and gold border.
- **Archival Manuscript Cards:** Display genuine manuscript/folio scans inside `left: 120px; width: 768px; top: 378–416px` (`background: rgba(18, 11, 24, 0.95)`). Always set an opaque background (`background: #140D1B;`) on swapping images so portrait margins never leak the previous slide underneath during crossfades.
- **Sanskrit Plaques:** Render verses in `Kokila` Bold (`40px`, `#F6C957`) at `top: 416px`, clearing out before major climax diorama beats.
