/**
 * Generates the clearly-labelled PLACEHOLDER images in public/images/placeholders
 * and the favicon. These are NOT photographs of Motsamai Guest Lodge.
 *
 * Run:  npm run placeholders
 *
 * You normally never need to run this again: replace the placeholders with real
 * photography (see README -> "Images") and delete this folder if you like.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, '..', 'public', 'images', 'placeholders');
mkdirSync(outDir, { recursive: true });

/* ---------- palettes (derived from the brand colours) ---------- */
const palettes = {
  dusk: { bg: '#2F342F', far: '#3B413A', mid: '#4B5646', near: '#64745D', ground: '#222622', accent: '#D8AD36', ink: '#1B1E1B', light: '#F5F1E8', label: '#F5F1E8' },
  ivory: { bg: '#EDE6D6', far: '#E0D6BF', mid: '#C9C3A8', near: '#9AA68F', ground: '#B9AE92', accent: '#D8AD36', ink: '#3A3D37', light: '#FBF8F0', label: '#3A3D37' },
  olive: { bg: '#64745D', far: '#72826A', mid: '#56664F', near: '#3F4B3B', ground: '#34402F', accent: '#D8AD36', ink: '#1F271D', light: '#F5F1E8', label: '#F5F1E8' },
};

/* ---------- tiny deterministic random ---------- */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n) => Math.round(n * 10) / 10;

/* ---------- motifs ---------- */
function hill(w, h, base, amp, r, fill) {
  const n = 6;
  const pts = Array.from({ length: n + 1 }, (_, i) => [(w / n) * i, base + (r() - 0.5) * 2 * amp]);
  let d = `M0 ${h} L${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i - 1];
    const [x, y] = pts[i];
    d += ` Q${f(px)} ${f(py)} ${f((px + x) / 2)} ${f((py + y) / 2)}`;
  }
  d += ` L${w} ${f(pts[n][1])} L${w} ${h} Z`;
  return `<path d="${d}" fill="${fill}"/>`;
}

function acacia(x, g, H, fill) {
  const t = H * 0.03;
  return (
    `<path d="M${f(x - t)} ${f(g)} Q${f(x - t * 0.4)} ${f(g - H * 0.5)} ${f(x - t * 0.3)} ${f(g - H)} L${f(x + t * 0.3)} ${f(g - H)} Q${f(x + t * 0.6)} ${f(g - H * 0.5)} ${f(x + t)} ${f(g)} Z" fill="${fill}"/>` +
    `<ellipse cx="${f(x)}" cy="${f(g - H)}" rx="${f(H * 0.62)}" ry="${f(H * 0.13)}" fill="${fill}"/>` +
    `<ellipse cx="${f(x - H * 0.3)}" cy="${f(g - H * 1.07)}" rx="${f(H * 0.34)}" ry="${f(H * 0.09)}" fill="${fill}"/>` +
    `<ellipse cx="${f(x + H * 0.32)}" cy="${f(g - H * 1.05)}" rx="${f(H * 0.3)}" ry="${f(H * 0.08)}" fill="${fill}"/>`
  );
}

function landscape(w, h, p, r) {
  const sx = w * (0.52 + r() * 0.28);
  const sy = h * (0.3 + r() * 0.1);
  const sr = Math.min(w, h) * 0.12;
  return (
    `<rect width="${w}" height="${h}" fill="${p.bg}"/>` +
    `<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(sr)}" fill="${p.accent}"/>` +
    hill(w, h, h * 0.58, h * 0.06, r, p.far) +
    hill(w, h, h * 0.68, h * 0.06, r, p.mid) +
    hill(w, h, h * 0.8, h * 0.05, r, p.near) +
    acacia(w * (0.14 + r() * 0.12), h * 0.82, h * 0.3, p.ink) +
    acacia(w * (0.8 + r() * 0.08), h * 0.88, h * 0.17, p.ink)
  );
}

function interior(w, h, p, r) {
  const floorY = h * 0.74;
  const aw = w * 0.28;
  const ax = w * (0.08 + r() * 0.06);
  const ay = h * 0.14;
  const ah = floorY - ay - h * 0.05;
  const rad = aw / 2;
  const bw = w * 0.5;
  const bx = w * 0.42;
  const by = floorY;
  return (
    `<rect width="${w}" height="${h}" fill="${p.bg}"/>` +
    `<path d="M${f(ax)} ${f(ay + ah)} V${f(ay + rad)} A${f(rad)} ${f(rad)} 0 0 1 ${f(ax + aw)} ${f(ay + rad)} V${f(ay + ah)} Z" fill="${p.light}" opacity=".92"/>` +
    `<circle cx="${f(ax + aw / 2)}" cy="${f(ay + rad + ah * 0.2)}" r="${f(rad * 0.42)}" fill="${p.accent}"/>` +
    `<path d="M${f(ax + aw / 2)} ${f(ay)} V${f(ay + ah)} M${f(ax)} ${f(ay + ah * 0.58)} H${f(ax + aw)}" stroke="${p.bg}" stroke-width="${f(w * 0.006)}"/>` +
    `<rect y="${f(floorY)}" width="${w}" height="${f(h - floorY)}" fill="${p.ground}"/>` +
    `<rect x="${f(bx)}" y="${f(by - h * 0.3)}" width="${f(bw)}" height="${f(h * 0.3)}" fill="${p.near}"/>` +
    `<rect x="${f(bx - w * 0.01)}" y="${f(by - h * 0.1)}" width="${f(bw + w * 0.02)}" height="${f(h * 0.14)}" rx="${f(h * 0.02)}" fill="${p.light}"/>` +
    `<rect x="${f(bx + bw * 0.08)}" y="${f(by - h * 0.17)}" width="${f(bw * 0.36)}" height="${f(h * 0.075)}" rx="${f(h * 0.02)}" fill="${p.far}"/>` +
    `<rect x="${f(bx + bw * 0.56)}" y="${f(by - h * 0.17)}" width="${f(bw * 0.36)}" height="${f(h * 0.075)}" rx="${f(h * 0.02)}" fill="${p.far}"/>` +
    `<rect x="${f(bx - w * 0.01)}" y="${f(by - h * 0.03)}" width="${f(bw + w * 0.02)}" height="${f(h * 0.05)}" fill="${p.accent}" opacity=".9"/>` +
    `<rect x="${f(bx + bw + w * 0.02)}" y="${f(by - h * 0.08)}" width="${f(w * 0.05)}" height="${f(h * 0.1)}" fill="${p.mid}"/>` +
    `<circle cx="${f(bx + bw + w * 0.045)}" cy="${f(by - h * 0.13)}" r="${f(w * 0.022)}" fill="${p.accent}"/>`
  );
}

function table(w, h, p, r) {
  const cx = w / 2;
  const cy = h / 2;
  const R = Math.min(w, h) * 0.3;
  let s = `<rect width="${w}" height="${h}" fill="${p.bg}"/>`;
  const rot = r() * Math.PI;
  for (let i = 0; i < 4; i++) {
    const a = rot + (Math.PI / 2) * i;
    s += `<circle cx="${f(cx + Math.cos(a) * R * 1.5)}" cy="${f(cy + Math.sin(a) * R * 1.5)}" r="${f(R * 0.26)}" fill="${p.far}"/>`;
  }
  s += `<circle cx="${cx}" cy="${cy}" r="${f(R)}" fill="${p.light}"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${f(R * 0.92)}" fill="none" stroke="${p.accent}" stroke-width="${f(R * 0.015)}"/>`;
  for (let i = 0; i < 4; i++) {
    const a = rot + Math.PI / 4 + (Math.PI / 2) * i;
    const px = cx + Math.cos(a) * R * 0.62;
    const py = cy + Math.sin(a) * R * 0.62;
    s += `<circle cx="${f(px)}" cy="${f(py)}" r="${f(R * 0.25)}" fill="${p.mid}"/>`;
    s += `<circle cx="${f(px)}" cy="${f(py)}" r="${f(R * 0.17)}" fill="${p.light}"/>`;
    s += `<circle cx="${f(cx + Math.cos(a + 0.35) * R * 0.86)}" cy="${f(cy + Math.sin(a + 0.35) * R * 0.86)}" r="${f(R * 0.06)}" fill="${p.near}"/>`;
  }
  s += `<circle cx="${cx}" cy="${cy}" r="${f(R * 0.16)}" fill="${p.accent}"/>`;
  return s;
}

function conference(w, h, p) {
  const tw = w * 0.62;
  const th = h * 0.22;
  const tx = (w - tw) / 2;
  const ty = (h - th) / 2 + h * 0.04;
  const cw = w * 0.055;
  const ch = h * 0.07;
  let s = `<rect width="${w}" height="${h}" fill="${p.bg}"/>`;
  s += `<rect x="${f(w * 0.3)}" y="${f(h * 0.07)}" width="${f(w * 0.4)}" height="${f(h * 0.03)}" fill="${p.accent}"/>`;
  const light = p === palettes.ivory;
  const tableFill = light ? p.near : p.mid;
  const chairFill = light ? p.mid : p.near;
  s += `<rect x="${f(tx)}" y="${f(ty)}" width="${f(tw)}" height="${f(th)}" rx="${f(th * 0.12)}" fill="${tableFill}" stroke="${p.accent}" stroke-width="${f(w * 0.003)}"/>`;
  const n = 6;
  for (let i = 0; i < n; i++) {
    const x = tx + (tw / n) * i + (tw / n - cw) / 2;
    s += `<rect x="${f(x)}" y="${f(ty - ch - h * 0.02)}" width="${f(cw)}" height="${f(ch)}" rx="${f(cw * 0.25)}" fill="${chairFill}"/>`;
    s += `<rect x="${f(x)}" y="${f(ty + th + h * 0.02)}" width="${f(cw)}" height="${f(ch)}" rx="${f(cw * 0.25)}" fill="${chairFill}"/>`;
  }
  s += `<rect x="${f(tx - cw - w * 0.015)}" y="${f(ty + th / 2 - ch / 2)}" width="${f(cw)}" height="${f(ch)}" rx="${f(cw * 0.25)}" fill="${p.far}"/>`;
  s += `<rect x="${f(tx + tw + w * 0.015)}" y="${f(ty + th / 2 - ch / 2)}" width="${f(cw)}" height="${f(ch)}" rx="${f(cw * 0.25)}" fill="${p.far}"/>`;
  return s;
}

const motifs = { landscape, interior, table, conference };

/* ---------- image list: file -> what it stands in for ---------- */
const images = [
  ['hero', 'landscape', 1600, 1000, 'dusk', 'Hero - lodge exterior / gardens at golden hour'],
  ['intro', 'interior', 1000, 1250, 'ivory', 'Introduction - welcoming lodge interior'],
  ['room-1', 'interior', 1200, 900, 'olive', 'Room 1 - bedroom photo'],
  ['room-2', 'interior', 1200, 900, 'dusk', 'Room 2 - bedroom photo'],
  ['room-3', 'interior', 1200, 900, 'ivory', 'Room 3 - bedroom photo'],
  ['dining-1', 'table', 1200, 900, 'dusk', 'Dining 1 - restaurant / food photo'],
  ['dining-2', 'table', 1000, 1000, 'ivory', 'Dining 2 - table setting photo'],
  ['dining-3', 'table', 1200, 800, 'olive', 'Dining 3 - breakfast / dishes photo'],
  ['conference-1', 'conference', 1200, 800, 'dusk', 'Conference 1 - meeting room photo'],
  ['conference-2', 'conference', 1000, 1000, 'ivory', 'Conference 2 - event set-up photo'],
  ['about', 'landscape', 1200, 900, 'ivory', 'About - lodge grounds photo'],
  ['gallery-01', 'landscape', 1200, 800, 'ivory', 'Gallery 01 - grounds'],
  ['gallery-02', 'interior', 800, 1000, 'dusk', 'Gallery 02 - room'],
  ['gallery-03', 'table', 1000, 1000, 'olive', 'Gallery 03 - dining'],
  ['gallery-04', 'conference', 1200, 800, 'ivory', 'Gallery 04 - events'],
  ['gallery-05', 'landscape', 800, 1100, 'dusk', 'Gallery 05 - grounds'],
  ['gallery-06', 'interior', 1200, 800, 'ivory', 'Gallery 06 - room'],
  ['gallery-07', 'table', 800, 1000, 'dusk', 'Gallery 07 - dining'],
  ['gallery-08', 'landscape', 1200, 900, 'olive', 'Gallery 08 - grounds'],
  ['gallery-09', 'interior', 1000, 1000, 'olive', 'Gallery 09 - room'],
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

images.forEach(([file, motif, w, h, pal, label], i) => {
  const p = palettes[pal];
  const r = rng(i * 7919 + 13);
  const fs = Math.max(13, Math.round(w / 92));
  const pad = Math.round(fs * 1.1);
  const boxW = Math.round(fs * 0.62 * Math.max(label.length + 14, 30)) + pad * 2;
  const boxH = Math.round(fs * 3.3);
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">` +
    `<title>Placeholder image: ${esc(label)}</title>` +
    motifs[motif](w, h, p, r) +
    `<g font-family="ui-monospace, Menlo, Consolas, monospace" font-size="${fs}">` +
    `<rect x="${pad}" y="${h - boxH - pad}" width="${boxW}" height="${boxH}" fill="${p.ink}" opacity=".62"/>` +
    `<text x="${pad * 2}" y="${h - boxH - pad + fs * 1.45}" fill="#F5F1E8" font-weight="700" letter-spacing="1.5">PLACEHOLDER IMAGE - NOT THE LODGE</text>` +
    `<text x="${pad * 2}" y="${h - boxH - pad + fs * 2.6}" fill="#D8AD36">${esc(label)} | ${w}x${h}</text>` +
    `</g></svg>`;
  writeFileSync(join(outDir, `${file}.svg`), svg);
});

/* ---------- logo mark / favicon ---------- */
function spiral(cx, cy, rMax, turns) {
  const steps = 90;
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = t * turns * Math.PI * 2;
    const r = rMax * (0.06 + 0.94 * t);
    pts.push(`${f(cx + Math.cos(a) * r)} ${f(cy + Math.sin(a) * r)}`);
  }
  return 'M' + pts.join(' L');
}
const spiralPath = spiral(24, 24, 15.5, 2.6);
const favicon =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">` +
  `<rect width="48" height="48" rx="10" fill="#292D29"/>` +
  `<circle cx="24" cy="24" r="20" fill="none" stroke="#D8AD36" stroke-width="2.2"/>` +
  `<path d="${spiralPath}" fill="none" stroke="#D8AD36" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
writeFileSync(join(here, '..', 'public', 'favicon.svg'), favicon);
console.log(`Wrote ${images.length} placeholder images + favicon.`);
console.log('Spiral path (used in src/components/ui/Logo.jsx):\n' + spiralPath);
