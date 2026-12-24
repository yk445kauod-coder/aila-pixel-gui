// Draws the mascot states and the icon set as pixel-art SVG, so the UI has no
// dependency on externally hosted images. Run: node scripts/generate-pixel-assets.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'client', 'public', 'pixel');

const C = {
  ink: '#0b0b0b',
  deep: '#1a1206',
  amber: '#f5a524',
  gold: '#ffc85c',
  cream: '#fff4d6',
  dim: '#8a6a2a',
  red: '#e5533d',
};

function canvas(w, h) {
  const grid = Array.from({ length: h }, () => Array(w).fill(null));
  const api = {
    w,
    h,
    set(x, y, c) {
      if (x >= 0 && y >= 0 && x < w && y < h) grid[y][x] = c;
      return api;
    },
    rect(x, y, rw, rh, c) {
      for (let j = 0; j < rh; j++) for (let i = 0; i < rw; i++) api.set(x + i, y + j, c);
      return api;
    },
    frame(x, y, rw, rh, c) {
      api.rect(x, y, rw, 1, c).rect(x, y + rh - 1, rw, 1, c);
      api.rect(x, y, 1, rh, c).rect(x + rw - 1, y, 1, rh, c);
      return api;
    },
    clear(x, y, rw, rh) {
      return api.rect(x, y, rw, rh, null);
    },
    mirror() {
      for (let y = 0; y < h; y++) for (let x = 0; x < Math.floor(w / 2); x++) grid[y][w - 1 - x] = grid[y][x];
      return api;
    },
    rows: grid,
  };
  return api;
}

function toSvg(api, size) {
  const parts = [];
  api.rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const colour = row[x];
      if (!colour) {
        x++;
        continue;
      }
      let run = 1;
      while (x + run < row.length && row[x + run] === colour) run++;
      parts.push(`<rect x="${x}" y="${y}" width="${run}" height="1" fill="${colour}"/>`);
      x += run;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${api.w} ${api.h}" width="${size}" height="${size}" shape-rendering="crispEdges">${parts.join('')}</svg>\n`;
}

function badge(api, kind) {
  // 9x9 badge in the bottom-right corner of the 32x32 mascot canvas
  const x = 21;
  const y = 20;
  api.rect(x, y, 9, 9, C.ink).frame(x, y, 9, 9, C.dim);
  if (kind === 'gear') {
    api.rect(x + 4, y + 2, 1, 5, C.gold);
    api.rect(x + 2, y + 4, 5, 1, C.gold);
    api.rect(x + 3, y + 3, 3, 3, C.amber).set(x + 4, y + 4, C.ink);
  } else if (kind === 'heart') {
    api.rect(x + 2, y + 3, 2, 2, C.red).rect(x + 5, y + 3, 2, 2, C.red);
    api.rect(x + 2, y + 5, 5, 2, C.red).rect(x + 3, y + 7, 3, 1, C.red).set(x + 4, y + 8, C.red);
  } else if (kind === 'question') {
    api.rect(x + 3, y + 2, 3, 1, C.gold).rect(x + 5, y + 3, 1, 2, C.gold);
    api.rect(x + 4, y + 4, 1, 1, C.gold).set(x + 4, y + 7, C.gold);
  }
}

function mascot(state) {
  const c = canvas(32, 32);
  // antenna
  c.rect(15, 0, 2, 2, C.amber).rect(15, 2, 2, 2, C.dim);
  // head shell: ink fill, amber outline
  c.rect(5, 4, 22, 22, C.ink).frame(4, 3, 24, 24, C.amber);
  // ears
  c.rect(2, 11, 2, 7, C.amber).rect(28, 11, 2, 7, C.amber);
  // screen: deep fill, gold outline
  c.rect(8, 8, 16, 12, C.deep).frame(7, 7, 18, 14, C.gold);
  // cheeks
  c.rect(9, 17, 2, 1, C.dim).rect(21, 17, 2, 1, C.dim);

  if (state === 'idle') {
    c.rect(11, 10, 3, 4, C.amber).rect(18, 10, 3, 4, C.amber);
    c.rect(13, 18, 6, 1, C.gold);
  } else if (state === 'working') {
    c.rect(11, 11, 3, 2, C.gold).rect(18, 11, 3, 2, C.gold);
    c.rect(12, 18, 8, 1, C.amber);
    badge(c, 'gear');
  } else if (state === 'happy') {
    c.rect(11, 11, 1, 2, C.amber).set(12, 10, C.amber).rect(13, 11, 1, 2, C.amber);
    c.rect(18, 11, 1, 2, C.amber).set(19, 10, C.amber).rect(20, 11, 1, 2, C.amber);
    c.rect(12, 17, 2, 1, C.gold).rect(18, 17, 2, 1, C.gold).rect(14, 18, 4, 1, C.gold);
    badge(c, 'heart');
  } else if (state === 'asking') {
    c.rect(11, 10, 3, 4, C.amber).rect(18, 11, 3, 2, C.gold);
    c.rect(13, 18, 2, 1, C.gold).rect(17, 18, 2, 1, C.gold);
    badge(c, 'question');
  } else if (state === 'stopped') {
    for (let i = 0; i < 4; i++) {
      c.set(11 + i, 10 + i, C.red).set(13 - i, 10 + i, C.red);
      c.set(18 + i, 10 + i, C.red).set(20 - i, 10 + i, C.red);
    }
    c.rect(13, 18, 6, 1, C.red);
  }
  return toSvg(c, 128);
}

const ICONS = {
  home: c => {
    c.rect(7, 2, 2, 1, C.gold).rect(6, 3, 4, 1, C.gold).rect(5, 4, 6, 1, C.gold);
    c.rect(4, 5, 8, 1, C.gold).rect(3, 6, 10, 1, C.gold);
    c.frame(4, 7, 8, 6, C.amber).rect(7, 9, 2, 4, C.amber);
  },
  chat: c => {
    c.rect(3, 3, 10, 7, C.amber).frame(2, 2, 12, 9, C.gold);
    c.rect(4, 11, 3, 1, C.gold).rect(4, 12, 2, 1, C.gold);
    c.rect(5, 5, 1, 1, C.ink).rect(7, 5, 1, 1, C.ink).rect(9, 5, 1, 1, C.ink);
    c.rect(5, 7, 5, 1, C.ink);
  },
  settings: c => {
    c.rect(5, 5, 6, 6, C.amber).frame(4, 4, 8, 8, C.gold).rect(6, 6, 4, 4, C.deep);
    c.rect(7, 1, 2, 3, C.gold).rect(7, 12, 2, 3, C.gold);
    c.rect(1, 7, 3, 2, C.gold).rect(12, 7, 3, 2, C.gold);
    c.rect(2, 2, 3, 3, C.gold).rect(11, 2, 3, 3, C.gold);
    c.rect(2, 11, 3, 3, C.gold).rect(11, 11, 3, 3, C.gold);
    c.rect(6, 6, 4, 4, C.amber).rect(7, 7, 2, 2, C.deep);
  },
  user: c => {
    c.rect(6, 2, 4, 1, C.gold).rect(5, 3, 6, 4, C.amber).rect(5, 7, 6, 1, C.gold);
    c.rect(3, 10, 10, 1, C.gold).rect(2, 11, 12, 4, C.amber).rect(2, 11, 12, 1, C.gold);
  },
  power: c => {
    c.rect(7, 1, 2, 7, C.amber);
    c.rect(4, 4, 1, 2, C.gold).rect(3, 6, 1, 4, C.gold).rect(4, 10, 2, 1, C.gold);
    c.rect(11, 4, 1, 2, C.gold).rect(12, 6, 1, 4, C.gold).rect(10, 10, 2, 1, C.gold);
    c.rect(5, 11, 6, 1, C.gold);
  },
  check: c => {
    for (let i = 0; i < 4; i++) c.rect(2 + i, 8 + i, 2, 2, C.amber);
    for (let i = 0; i < 7; i++) c.rect(6 + i, 11 - i, 2, 2, C.amber);
    for (let i = 0; i < 4; i++) c.set(1 + i, 8 + i, C.gold);
    for (let i = 0; i < 7; i++) c.set(6 + i, 12 - i, C.gold);
  },
  close: c => {
    for (let i = 0; i < 9; i++) {
      c.rect(3 + i, 3 + i, 2, 2, C.amber);
      c.rect(11 - i, 3 + i, 2, 2, C.amber);
    }
  },
  search: c => {
    c.frame(2, 2, 9, 9, C.amber).rect(3, 3, 7, 1, C.gold);
    c.rect(10, 10, 2, 2, C.gold).rect(11, 12, 2, 2, C.amber).rect(12, 13, 2, 2, C.gold);
  },
  star: c => {
    c.rect(7, 0, 2, 16, C.amber);
    c.rect(0, 7, 16, 2, C.amber);
    c.rect(4, 4, 8, 8, C.amber).rect(5, 5, 6, 6, C.gold);
    c.rect(2, 2, 3, 3, C.dim).rect(11, 2, 3, 3, C.dim).rect(2, 11, 3, 3, C.dim).rect(11, 11, 3, 3, C.dim);
  },
  heart: c => {
    c.rect(3, 3, 3, 2, C.red).rect(10, 3, 3, 2, C.red);
    c.rect(2, 4, 5, 3, C.red).rect(9, 4, 5, 3, C.red);
    c.rect(3, 6, 10, 3, C.amber).rect(4, 8, 8, 2, C.amber);
    c.rect(5, 10, 6, 1, C.gold).rect(6, 11, 4, 1, C.amber).rect(7, 12, 2, 1, C.gold);
  },
};

mkdirSync(OUT, { recursive: true });

for (const state of ['idle', 'working', 'happy', 'asking', 'stopped']) {
  writeFileSync(join(OUT, `mascot-${state}.svg`), mascot(state));
}

for (const [name, draw] of Object.entries(ICONS)) {
  const c = canvas(16, 16);
  draw(c);
  writeFileSync(join(OUT, `icon-${name}.svg`), toSvg(c, 32));
}

console.log('wrote', 5 + Object.keys(ICONS).length, 'files to', OUT);
