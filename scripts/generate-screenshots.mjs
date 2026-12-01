// Generates placeholder screenshots (stylised app windows) into public/screenshots/<slug>/.
// Run: node scripts/generate-screenshots.mjs
// Replace the files with real screenshots whenever you have them.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const apps = [
  { slug: "pulse", name: "Pulse", accent: ["#c6f432", "#22c55e"] },
  { slug: "clipstack", name: "ClipStack", accent: ["#a78bfa", "#6366f1"] },
  { slug: "renamr", name: "Renamr", accent: ["#fb923c", "#f43f5e"] },
  { slug: "snapframe", name: "Snapframe", accent: ["#38bdf8", "#3b82f6"] },
  { slug: "portwatch", name: "Portwatch", accent: ["#2dd4bf", "#0ea5e9"] },
  { slug: "tidydisk", name: "Tidy Disk", accent: ["#facc15", "#f97316"] },
];

const W = 1600;
const H = 1000;
const SIDEBAR = 300;

// Deterministic pseudo-random numbers, so regenerating gives the same pictures.
function rng(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

const bar = (x, y, w, h, fill, opacity = 1, r = h / 2) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" opacity="${opacity}"/>`;

function chrome(app) {
  const items = Array.from({ length: 6 }, (_, i) => {
    const y = 190 + i * 62;
    const active = i === 0;
    return (
      (active ? bar(24, y - 14, SIDEBAR - 48, 48, "#fff", 0.07, 12) : "") +
      bar(44, y, 20, 20, active ? "url(#a)" : "#fff", active ? 1 : 0.18, 6) +
      bar(80, y + 4, 90 + ((i * 37) % 70), 12, "#fff", active ? 0.8 : 0.22)
    );
  }).join("");
  return `
  <rect width="${W}" height="${H}" rx="24" fill="#0e0f13"/>
  <rect width="${SIDEBAR}" height="${H}" rx="24" fill="#14151b"/>
  <rect x="${SIDEBAR - 24}" width="24" height="${H}" fill="#14151b"/>
  <rect x="${SIDEBAR}" width="1" height="${H}" fill="#fff" opacity="0.06"/>
  <circle cx="40" cy="40" r="8" fill="#ff5f57"/><circle cx="66" cy="40" r="8" fill="#febc2e"/><circle cx="92" cy="40" r="8" fill="#28c840"/>
  <rect x="32" y="92" width="44" height="44" rx="12" fill="url(#a)"/>
  <text x="90" y="123" font-family="system-ui, sans-serif" font-size="24" font-weight="700" fill="#fff">${app.name}</text>
  ${items}
  ${bar(SIDEBAR + 48, 44, 240, 22, "#fff", 0.85)}
  ${bar(SIDEBAR + 48, 80, 380, 12, "#fff", 0.2)}
  ${bar(W - 368, 40, 220, 44, "#fff", 0.06, 12)}
  ${bar(W - 132, 40, 84, 44, "url(#a)", 1, 12)}`;
}

function dashboard(rand) {
  const x0 = SIDEBAR + 48;
  const cw = (W - x0 - 48 - 48) / 3;
  const cards = [0, 1, 2]
    .map((i) => {
      const x = x0 + i * (cw + 24);
      return (
        bar(x, 140, cw, 170, "#fff", 0.04, 20) +
        bar(x + 28, 172, 110, 12, "#fff", 0.3) +
        bar(x + 28, 206, 150, 34, "#fff", 0.9, 8) +
        bar(x + 28, 266, cw - 56, 8, "#fff", 0.08) +
        bar(x + 28, 266, (cw - 56) * (0.3 + rand() * 0.6), 8, "url(#a)")
      );
    })
    .join("");
  const cx = x0 + 32;
  const cwid = W - x0 - 48 - 64;
  const n = 28;
  let v = 0.55;
  const pts = Array.from({ length: n }, (_, i) => {
    v = Math.min(0.92, Math.max(0.35, v + (rand() - 0.5) * 0.3));
    return [cx + (i / (n - 1)) * cwid, 880 - v * 420];
  });
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const grid = [0, 1, 2, 3].map((i) => bar(cx, 500 + i * 110, cwid, 1, "#fff", 0.06, 0)).join("");
  return `${cards}
  ${bar(x0, 340, W - x0 - 48, 600, "#fff", 0.04, 20)}
  ${bar(cx, 376, 180, 14, "#fff", 0.6)}
  ${grid}
  <path d="${line} L${cx + cwid} 900 L${cx} 900 Z" fill="url(#fade)"/>
  <path d="${line}" fill="none" stroke="url(#a)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function list(rand) {
  const x0 = SIDEBAR + 48;
  const w = W - x0 - 48;
  const head = bar(x0, 140, w, 56, "#fff", 0.04, 14) + [0, 280, 620, 900].map((dx) => bar(x0 + 28 + dx, 162, 90, 12, "#fff", 0.3)).join("");
  const rows = Array.from({ length: 10 }, (_, i) => {
    const y = 216 + i * 72;
    const on = rand() > 0.55;
    return (
      (i === 2 ? bar(x0, y, w, 64, "url(#a)", 0.1, 14) : "") +
      bar(x0 + 28, y + 18, 28, 28, i === 2 ? "url(#a)" : "#fff", i === 2 ? 1 : 0.12, 8) +
      bar(x0 + 76, y + 26, 100 + rand() * 120, 12, "#fff", 0.75) +
      bar(x0 + 308, y + 26, 160 + rand() * 140, 12, "#fff", 0.2) +
      bar(x0 + 648, y + 26, 60 + rand() * 90, 12, "#fff", 0.2) +
      bar(x0 + 928, y + 18, 96, 28, on ? "url(#a)" : "#fff", on ? 0.9 : 0.08) +
      bar(x0, y + 68, w, 1, "#fff", 0.05, 0)
    );
  }).join("");
  return head + rows;
}

function settings(rand) {
  const x0 = SIDEBAR + 48;
  const w = W - x0 - 48;
  return Array.from({ length: 3 }, (_, g) => {
    const y = 140 + g * 276;
    const rows = [0, 1, 2]
      .map((i) => {
        const ry = y + 72 + i * 60;
        const on = rand() > 0.4;
        return (
          bar(x0 + 32, ry, 200 + rand() * 160, 14, "#fff", 0.75) +
          bar(x0 + 32, ry + 24, 300 + rand() * 200, 10, "#fff", 0.18) +
          bar(x0 + w - 108, ry, 64, 34, on ? "url(#a)" : "#fff", on ? 1 : 0.12) +
          `<circle cx="${x0 + w - (on ? 61 : 91)}" cy="${ry + 17}" r="12" fill="${on ? "#0e0f13" : "#fff"}" opacity="${on ? 1 : 0.6}"/>`
        );
      })
      .join("");
    return bar(x0, y, w, 252, "#fff", 0.04, 20) + bar(x0 + 32, y + 30, 150, 14, "#fff", 0.4) + rows;
  }).join("");
}

const variants = [dashboard, list, settings];

apps.forEach((app, appIndex) => {
  const dir = join("public", "screenshots", app.slug);
  mkdirSync(dir, { recursive: true });
  variants.forEach((variant, i) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs>
    <linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${app.accent[0]}"/><stop offset="1" stop-color="${app.accent[1]}"/></linearGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${app.accent[0]}" stop-opacity="0.28"/><stop offset="1" stop-color="${app.accent[0]}" stop-opacity="0"/></linearGradient>
    <clipPath id="c"><rect width="${W}" height="${H}" rx="24"/></clipPath>
  </defs>
  <g clip-path="url(#c)">${chrome(app)}${variant(rng(appIndex * 97 + i * 13 + 7))}</g>
</svg>
`;
    writeFileSync(join(dir, `${i + 1}.svg`), svg);
  });
});
console.log(`Generated ${apps.length * variants.length} screenshots`);
