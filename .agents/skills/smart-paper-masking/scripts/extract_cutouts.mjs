// Reusable Smart Paper Cutout & Seamless Wave Helpers using Sharp
// Adapt crop boxes, RGB/saturation gates, and radial ring centers per painting.
const path = require("path");
// Resolve sharp from your project or global npx hyperframes cache:
// const sharp = require("sharp");

/**
 * Floodfill background wave/paper pixels from borders & seed coords,
 * remove isolated floating ink speckles < minCompSize pixels,
 * and apply 1px edge anti-aliasing.
 */
async function extractFloodfillCutout(sharp, srcPath, outPath, crop, seeds, opts = {}) {
  const pipeline = crop ? sharp(srcPath).extract(crop) : sharp(srcPath);
  const { data, info } = await pipeline.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width;
  const h = info.height;
  const maxSat = opts.maxSat ?? 24;
  const minLum = opts.minLum ?? 98;
  const maxLum = opts.maxLum ?? 235;
  const minCompSize = opts.minCompSize ?? 600;

  const isBg = (p) => {
    const i = p * 4;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const sat = Math.max(r, g, b) - Math.min(r, g, b);
    const lum = (r + g + b) / 3;
    return sat < maxSat && lum > minLum && lum < maxLum;
  };

  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0, tail = 0;

  const push = (px, py) => {
    if (px < 0 || px >= w || py < 0 || py >= h) return;
    const p = py * w + px;
    if (!visited[p] && isBg(p)) {
      visited[p] = 1;
      queue[tail++] = p;
    }
  };

  for (const [sx, sy] of seeds) push(sx, sy);
  for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); }
  for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }

  while (head < tail) {
    const p = queue[head++];
    const px = p % w, py = (p / w) | 0;
    if (px + 1 < w) push(px + 1, py);
    if (px - 1 >= 0) push(px - 1, py);
    if (py + 1 < h) push(px, py + 1);
    if (py - 1 >= 0) push(px, py - 1);
  }

  // Filter disconnected tiny floating wave speckles (< minCompSize pixels)
  const compId = new Int32Array(w * h);
  const compSizes = [0];
  const bfs = new Int32Array(w * h);
  let nextId = 1;

  for (let s = 0; s < w * h; s++) {
    if (visited[s] || compId[s]) continue;
    let qh = 0, qt = 0;
    compId[s] = nextId;
    bfs[qt++] = s;
    while (qh < qt) {
      const p = bfs[qh++];
      const px = p % w, py = (p / w) | 0;
      const nbs = [
        px + 1 < w ? p + 1 : -1,
        px - 1 >= 0 ? p - 1 : -1,
        py + 1 < h ? p + w : -1,
        py - 1 >= 0 ? p - w : -1,
      ];
      for (const np of nbs) {
        if (np >= 0 && !visited[np] && !compId[np]) {
          compId[np] = nextId;
          bfs[qt++] = np;
        }
      }
    }
    compSizes.push(qt);
    nextId++;
  }

  for (let i = 0; i < w * h; i++) {
    if (!visited[i] && compSizes[compId[i]] < minCompSize) visited[i] = 1;
  }

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const p = y * w + x;
      if (visited[p]) {
        data[p * 4 + 3] = 0;
      } else if (x > 0 && x < w - 1 && y > 0 && y < h - 1) {
        const nb = visited[p - 1] + visited[p + 1] + visited[p - w] + visited[p + w];
        if (nb >= 2) data[p * 4 + 3] = 120;
      }
    }
  }

  await sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toFile(outPath);
}

/**
 * Extract concentric circular disk centered precisely on (cx, cy) along a painted ink rim.
 */
async function extractConcentricDisk(sharp, srcPath, outPath, cx, cy, radius) {
  const { data, info } = await sharp(srcPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const half = Math.ceil(radius + 4);
  const size = half * 2;
  const out = Buffer.alloc(size * size * 4);
  for (let dy = -half; dy < half; dy++) {
    for (let dx = -half; dx < half; dx++) {
      const sx = cx + dx, sy = cy + dy;
      const r = Math.hypot(dx, dy);
      const oi = ((dy + half) * size + (dx + half)) * 4;
      if (sx < 0 || sx >= info.width || sy < 0 || sy >= info.height || r > radius) {
        out[oi + 3] = 0;
        continue;
      }
      const si = (sy * info.width + sx) * 4;
      out[oi] = data[si];
      out[oi + 1] = data[si + 1];
      out[oi + 2] = data[si + 2];
      out[oi + 3] = r > radius - 2 ? Math.round(((radius - r) / 2) * 255) : 255;
    }
  }
  await sharp(out, { raw: { width: size, height: size, channels: 4 } }).png().toFile(outPath);
}

module.exports = { extractFloodfillCutout, extractConcentricDisk };
