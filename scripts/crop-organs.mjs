// Crops Blausen Medical illustrations (CC BY 3.0) into label-free organ tiles.
// Removes the thin black label lines by in-painting them from neighbouring pixels.
// Usage: node crop-organs.mjs <siteDir> <origDir>
import { createRequire } from "node:module";
import path from "node:path";
import fs from "node:fs";

const [siteDir, origDir] = process.argv.slice(2);
const require = createRequire(path.join(siteDir, "package.json"));
const sharp = require("sharp");

const outDir = path.join(siteDir, "public", "images", "organs");
fs.mkdirSync(outDir, { recursive: true });

// left, top, width, height in source pixels; all boxes are 7:8.
const crops = {
  oesophagus: ["Blausen_0316_DigestiveSystem.png", 672, 295, 352, 402],
  stomach: ["Blausen_0432_GastroIntestinalSystem.png", 690, 0, 594, 679],
  liver: ["Blausen_0428_Gallbladder-Liver-Pancreas_Location.png", 40, 110, 420, 480],
  gallbladder: ["Blausen_0428_Gallbladder-Liver-Pancreas_Location.png", 60, 300, 300, 343],
  pancreas: ["Blausen_0698_PancreasAnatomy.png", 208, 240, 784, 896],
  intestine: ["Blausen_0603_LargeIntestine_Anatomy.png", 480, 621, 540, 617],
};

function removeLines(data, w, h) {
  const n = w * h;
  let mask = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    if (mx < 140 && mx - mn < 50) mask[i] = 1; // dark and greyish = label line / outline
  }
  // straight horizontal label lines: clean a band a few pixels either side of long runs
  {
    const band = mask.slice();
    for (let y = 0; y < h; y++) {
      let start = -1;
      for (let x = 0; x <= w; x++) {
        const on = x < w && mask[y * w + x];
        if (on && start < 0) start = x;
        if (!on && start >= 0) {
          if (x - start >= 30)
            for (let yy = Math.max(0, y - 4); yy <= Math.min(h - 1, y + 4); yy++)
              for (let xx = Math.max(0, start - 3); xx < Math.min(w, x + 3); xx++) band[yy * w + xx] = 1;
          start = -1;
        }
      }
    }
    mask = band;
  }
  // grow into the light halo that Blausen draws around label lines
  for (let pass = 0; pass < 6; pass++) {
    const next = mask.slice();
    for (let y = 1; y < h - 1; y++)
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        if (mask[i]) continue;
        const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
        const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
        if (mx >= 160 && mx - mn < 45 && (mask[i - 1] || mask[i + 1] || mask[i - w] || mask[i + w])) next[i] = 1;
      }
    mask = next;
  }
  // dilate to catch anti-aliased edges
  for (let pass = 0; pass < 3; pass++) {
    const next = mask.slice();
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        if (mask[i]) continue;
        if ((x > 0 && mask[i - 1]) || (x < w - 1 && mask[i + 1]) || (y > 0 && mask[i - w]) || (y < h - 1 && mask[i + w]))
          next[i] = 1;
      }
    mask = next;
  }
  // in-paint from the outside in
  for (let pass = 0; pass < 60; pass++) {
    let left = 0;
    const next = mask.slice();
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        if (!mask[i]) continue;
        let r = 0, g = 0, b = 0, c = 0;
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) {
            const xx = x + dx, yy = y + dy;
            if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
            const j = yy * w + xx;
            if (mask[j]) continue;
            r += data[j * 3]; g += data[j * 3 + 1]; b += data[j * 3 + 2]; c++;
          }
        if (c >= 2) {
          data[i * 3] = r / c; data[i * 3 + 1] = g / c; data[i * 3 + 2] = b / c;
          next[i] = 0;
        } else left++;
      }
    mask = next;
    if (!left) break;
  }
}

for (const [id, [file, left, top, width, height]] of Object.entries(crops)) {
  const { data, info } = await sharp(path.join(origDir, file))
    .flatten({ background: "#ffffff" })
    .extract({ left, top, width, height })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  removeLines(data, info.width, info.height);
  const out = path.join(outDir, `${id}.jpg`);
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } })
    .resize(560, 640)
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(out);
  console.log(id, fs.statSync(out).size);
}
