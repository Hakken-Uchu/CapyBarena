// Génère les icônes PWA (192, 512, maskable 512, apple-touch 180) en PNG,
// sans dépendance : dessin simple de la mascotte capybara spartiate
// (casque bronze à crête rouge, orange sur la tête, bouclier Λ)
// rastérisé en sur-échantillonnage puis encodé en PNG via zlib.
import { deflateSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'icons');
mkdirSync(outDir, { recursive: true });

// --- primitives (coordonnées dans un espace 512x512) ---
const circle = (cx, cy, r) => (x, y) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r;
const ellipse = (cx, cy, rx, ry) => (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
const rrect = (x0, y0, w, h, r) => (x, y) => {
  const dx = Math.max(x0 + r - x, x - (x0 + w - r), 0);
  const dy = Math.max(y0 + r - y, y - (y0 + h - r), 0);
  return x >= x0 && x <= x0 + w && y >= y0 && y <= y0 + h && dx * dx + dy * dy <= r * r;
};
const poly = (pts) => (x, y) => {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
const seg = (x1, y1, x2, y2, w) => (x, y) => {
  const dx = x2 - x1, dy = y2 - y1;
  const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy)));
  return (x - (x1 + t * dx)) ** 2 + (y - (y1 + t * dy)) ** 2 <= (w / 2) ** 2;
};
const arc = (cx, cy, r, w, a0, a1) => (x, y) => {
  const d = Math.hypot(x - cx, y - cy);
  if (Math.abs(d - r) > w / 2) return false;
  let a = Math.atan2(y - cy, x - cx);
  if (a < 0) a += Math.PI * 2;
  return a >= a0 && a <= a1;
};
const ring = (cx, cy, r, w) => (x, y) => Math.abs(Math.hypot(x - cx, y - cy) - r) <= w / 2;

// Couleurs du site : bronze, rouge sombre, brun capybara, orange.
const C = {
  bronze: [176, 141, 87], bronzeDark: [140, 109, 63], gold: [227, 179, 65],
  red: [163, 22, 33], redDark: [109, 20, 26], cape: [143, 29, 34],
  fur: [169, 116, 79], furDark: [138, 90, 59], muzzle: [201, 141, 94],
  dark: [36, 22, 16], orange: [255, 140, 26], leaf: [90, 125, 42],
  sand: [232, 220, 192], wood: [138, 90, 59],
};

// Formes de la mascotte, peintes dans l'ordre.
const SHAPES = [
  // cape rouge derrière, à gauche
  [poly([[150, 210], [84, 300], [96, 452], [196, 452], [176, 300]]), C.cape],
  [poly([[150, 210], [112, 300], [120, 452], [150, 452], [146, 300]]), C.redDark],
  // lance à droite
  [seg(404, 150, 448, 452, 13), C.wood],
  [poly([[404, 96], [424, 152], [384, 152]]), C.sand],
  // oreilles
  [circle(158, 196, 34), C.fur], [circle(354, 196, 34), C.fur],
  [circle(158, 196, 16), C.furDark], [circle(354, 196, 16), C.furDark],
  // tête
  [rrect(116, 176, 280, 252, 96), C.fur],
  // museau
  [rrect(182, 308, 148, 100, 48), C.muzzle],
  [ellipse(224, 344, 11, 15), C.dark], [ellipse(288, 344, 11, 15), C.dark],
  [seg(256, 362, 256, 378, 7), C.dark],
  [arc(232, 372, 24, 7, 0.15 * Math.PI, 0.85 * Math.PI), C.dark],
  [arc(280, 372, 24, 7, 0.15 * Math.PI, 0.85 * Math.PI), C.dark],
  // yeux
  [circle(196, 286, 14), C.dark], [circle(316, 286, 14), C.dark],
  [circle(201, 281, 5), [255, 255, 255]], [circle(321, 281, 5), [255, 255, 255]],
  // crête spartiate rouge (arc au-dessus du casque)
  [arc(256, 262, 132, 44, Math.PI * 1.02, Math.PI * 1.98), C.red],
  [arc(256, 262, 146, 10, Math.PI * 1.08, Math.PI * 1.92), C.redDark],
  // casque bronze : bandeau + protège-joues
  [arc(256, 262, 118, 34, Math.PI * 1.0, Math.PI * 2.0), C.bronze],
  [arc(256, 262, 132, 8, Math.PI * 1.02, Math.PI * 1.98), C.bronzeDark],
  [rrect(112, 250, 40, 108, 18), C.bronze],
  [rrect(360, 250, 40, 108, 18), C.bronze],
  [rrect(112, 250, 40, 20, 10), C.bronzeDark],
  [rrect(360, 250, 40, 20, 10), C.bronzeDark],
  // orange sur la tête
  [circle(256, 112, 44), C.orange],
  [ellipse(240, 96, 14, 10), [255, 178, 92]],
  [poly([[256, 70], [268, 44], [298, 40], [292, 66], [268, 76]]), C.leaf],
  // bouclier bronze au Λ, en bas à gauche
  [circle(150, 404, 72), C.bronzeDark],
  [circle(150, 404, 64), C.bronze],
  [ring(150, 404, 50, 6), C.bronzeDark],
  [seg(122, 440, 150, 374, 15), C.redDark],
  [seg(178, 440, 150, 374, 15), C.redDark],
];

function colorAt(x, y, scale, withRing) {
  // fond : dégradé brun sombre -> rouge sombre
  const t = y / 512;
  let rgb = [
    Math.round(36 + (74 - 36) * t),
    Math.round(23 + (15 - 23) * t),
    Math.round(8 + (20 - 8) * t),
  ];
  if (withRing && ring(256, 256, 240, 7)(x, y)) rgb = C.bronze;
  // mascotte centrée, réduite pour la zone sûre maskable
  const mx = 256 + (x - 256) / scale;
  const my = 256 + (y - 256) / scale;
  for (const [shape, color] of SHAPES) if (shape(mx, my)) rgb = color;
  return rgb;
}

function render(size, scale, withRing) {
  const SS = 3, big = size * SS;
  const acc = new Float64Array(size * size * 3);
  for (let by = 0; by < big; by++) {
    const y = ((by + 0.5) / big) * 512;
    for (let bx = 0; bx < big; bx++) {
      const x = ((bx + 0.5) / big) * 512;
      const [r, g, b] = colorAt(x, y, scale, withRing);
      const i = (Math.floor(by / SS) * size + Math.floor(bx / SS)) * 3;
      acc[i] += r; acc[i + 1] += g; acc[i + 2] += b;
    }
  }
  const raw = Buffer.alloc(size * (size * 3 + 1));
  for (let y = 0; y < size; y++) {
    raw[y * (size * 3 + 1)] = 0; // filtre PNG : none
    for (let x = 0; x < size; x++) {
      const src = (y * size + x) * 3, dst = y * (size * 3 + 1) + 1 + x * 3;
      for (let c = 0; c < 3; c++) raw[dst + c] = Math.round(acc[src + c] / (SS * SS));
    }
  }
  return encodePng(size, size, raw);
}

// --- encodage PNG minimal (RGB 8 bits) ---
const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf) {
  let c = 0xffffffff;
  for (const byte of buf) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
function encodePng(width, height, raw) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; ihdr[9] = 2; // 8 bits, RGB
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const files = [
  ['icon-192.png', render(192, 0.94, true)],
  ['icon-512.png', render(512, 0.94, true)],
  ['icon-maskable-512.png', render(512, 0.76, false)],
  ['apple-touch-icon.png', render(180, 0.94, false)],
];
for (const [name, png] of files) {
  writeFileSync(join(outDir, name), png);
  console.log(name, png.length, 'octets');
}
