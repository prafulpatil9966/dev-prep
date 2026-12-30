// Generates the PWA / iOS home-screen icon set as real PNG files.
// Pure Node (zlib only, no image dependency) so the icon set is
// reproducible and can be re-run any time the brand mark changes.
import { writeFileSync, mkdirSync } from "node:fs";
import { deflateSync } from "node:zlib";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "public", "icons");
mkdirSync(outDir, { recursive: true });

// ---- brand colors (kept in sync with the Tailwind theme tokens) ----
const CHARCOAL = hexToRgb("#262220"); // dark ink background
const PAPER = hexToRgb("#F7F3EC"); // warm off-white glyph

// ---- tiny "?" bitmap glyph (7 x 9), used as the placeholder mark ----
const GLYPH = [
  "0111100",
  "1000010",
  "1000010",
  "0000010",
  "0000100",
  "0001000",
  "0010000",
  "0000000",
  "0010000",
];
const GLYPH_W = GLYPH[0].length;
const GLYPH_H = GLYPH.length;

function hexToRgb(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function dist(x, y, cx, cy) {
  return Math.sqrt((x - cx) ** 2 + (y - cy) ** 2);
}

// ---- minimal PNG encoder (RGBA, filter 0, no interlace) ----
const crcTable = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, "ascii");
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([len, body, crcBuf]);
}

function encodePNG(width, height, getPixel) {
  const raw = Buffer.alloc((width * 4 + 1) * height);
  let offset = 0;
  for (let y = 0; y < height; y++) {
    raw[offset++] = 0; // no scanline filter
    for (let x = 0; x < width; x++) {
      const [r, g, b, a] = getPixel(x, y);
      raw[offset++] = r;
      raw[offset++] = g;
      raw[offset++] = b;
      raw[offset++] = a;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type: truecolor + alpha
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([
    signature,
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

function renderIcon({ size, rounded, glyphRatio = 0.5, bg = CHARCOAL, fg = PAPER }) {
  const radius = rounded ? size * 0.22 : 0;
  const glyphBoxSize = size * glyphRatio;
  const cell = glyphBoxSize / Math.max(GLYPH_W, GLYPH_H);
  const glyphPixelW = cell * GLYPH_W;
  const glyphPixelH = cell * GLYPH_H;
  const glyphX0 = (size - glyphPixelW) / 2;
  const glyphY0 = (size - glyphPixelH) / 2;

  return encodePNG(size, size, (x, y) => {
    if (rounded) {
      const corners = [
        [radius, radius, x < radius && y < radius],
        [size - radius, radius, x > size - radius && y < radius],
        [radius, size - radius, x < radius && y > size - radius],
        [size - radius, size - radius, x > size - radius && y > size - radius],
      ];
      for (const [cx, cy, inBox] of corners) {
        if (inBox && dist(x, y, cx, cy) > radius) return [0, 0, 0, 0];
      }
    }
    const gx = Math.floor((x - glyphX0) / cell);
    const gy = Math.floor((y - glyphY0) / cell);
    if (gx >= 0 && gx < GLYPH_W && gy >= 0 && gy < GLYPH_H && GLYPH[gy][gx] === "1") {
      return [...fg, 255];
    }
    return [...bg, 255];
  });
}

const targets = [
  { file: "icon-192.png", size: 192, rounded: true, glyphRatio: 0.5 },
  { file: "icon-512.png", size: 512, rounded: true, glyphRatio: 0.5 },
  { file: "icon-512-maskable.png", size: 512, rounded: false, glyphRatio: 0.4 },
  { file: "apple-touch-icon.png", size: 180, rounded: false, glyphRatio: 0.5 },
  { file: "favicon-32.png", size: 32, rounded: true, glyphRatio: 0.6 },
  { file: "favicon-16.png", size: 16, rounded: false, glyphRatio: 0.7 },
];

for (const t of targets) {
  writeFileSync(path.join(outDir, t.file), renderIcon(t));
  console.log("generated", t.file);
}

const startupWidth = 1170;
const startupHeight = 2532;
const startupTileSize = 280;
const startupGlyphBox = startupTileSize * 0.5;
const startupCell = startupGlyphBox / Math.max(GLYPH_W, GLYPH_H);
const startupGlyphPixelW = startupCell * GLYPH_W;
const startupGlyphPixelH = startupCell * GLYPH_H;
const startupTileX = (startupWidth - startupTileSize) / 2;
const startupTileY = (startupHeight - startupTileSize) / 2;
const startupGlyphX = (startupWidth - startupGlyphPixelW) / 2;
const startupGlyphY = (startupHeight - startupGlyphPixelH) / 2;

writeFileSync(
  path.join(outDir, "apple-startup.png"),
  encodePNG(startupWidth, startupHeight, (x, y) => {
    const insideTile =
      x >= startupTileX && x < startupTileX + startupTileSize &&
      y >= startupTileY && y < startupTileY + startupTileSize;
    if (insideTile) {
      const gx = Math.floor((x - startupGlyphX) / startupCell);
      const gy = Math.floor((y - startupGlyphY) / startupCell);
      if (gx >= 0 && gx < GLYPH_W && gy >= 0 && gy < GLYPH_H && GLYPH[gy][gx] === "1") {
        return [...PAPER, 255];
      }
      return [...CHARCOAL, 255];
    }
    return [...PAPER, 255];
  })
);
console.log("generated apple-startup.png");
