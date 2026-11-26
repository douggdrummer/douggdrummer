// Gera a thumb do vídeo e as capas dos 3 Shorts em PNG.
// Uso: node arte/render.js   (a partir da pasta video-07-davi-e-o-gigante)
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const L = require('./lib.js');

const OUT = path.join(__dirname, '..', 'imagens');
fs.mkdirSync(OUT, { recursive: true });

function page(W, H, body) {
  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Luckiest+Guy&display=swap" rel="stylesheet">
<style>html,body{margin:0;padding:0;background:#000}svg{display:block}</style></head>
<body><svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${body}</svg></body></html>`;
}

// ---------- Thumb do vídeo (1280x720) ----------
function thumb() {
  const W = 1280, H = 720;
  return [W, H, `
    ${L.hills(W, H, 0.62)}
    ${L.goliasStanding(1000, 830, 0.72)}
    ${L.shakeLines(700, 120, 60, 3, 24, -20)}
    ${L.shakeLines(1170, 120, 60, 3, 24, 20)}
    ${L.rock(440, 690, 70)}
    ${L.sheep(215, 700, 0.75)}
    ${L.davi(450, 668, 0.95, 'sling')}
    ${L.pebble(600, 690, 16)}${L.pebble(640, 640, 12)}${L.pebble(565, 625, 10)}
    ${L.burst(300, 140, 250, '#FFF3C4', 16)}
    ${L.comic('TUM!', 300, 190, 190, { rot: -8 })}
    ${L.comic('DAVI E O GIGANTE', 300, 290, 54, { fill: '#fff', rot: -4 })}
  `];
}

// ---------- Short 1: "TUM! TUM! Quem é?" (1080x1920) ----------
function short1() {
  const W = 1080, H = 1920;
  return [W, H, `
    ${L.hills(W, H, 0.42)}
    ${L.goliasStanding(540, 1880, 2.55)}
    ${L.pebble(70, 1800, 26)}${L.pebble(1010, 1780, 22)}${L.pebble(540, 1560, 24)}${L.pebble(480, 1680, 16)}${L.pebble(610, 1730, 14)}
    ${L.shakeLines(10, 1640, 80, 3, 34, -10)}${L.shakeLines(990, 1620, 80, 3, 34, 10)}
    ${L.burst(540, 360, 470, '#FFF3C4', 18)}
    ${L.comic('TUM!', 360, 330, 220, { rot: -10 })}
    ${L.comic('TUM!', 720, 470, 220, { rot: 8 })}
    ${L.comic('QUEM É?', 540, 760, 150, { fill: '#fff' })}
  `];
}

// ---------- Short 2: "Espada ou estilingue?" (1080x1920) ----------
function short2() {
  const W = 1080, H = 1920;
  const pebbles = [1, 2, 3, 4, 5].map((n, i) => L.pebble(170 + i * 185, 1460, 62, n)).join('');
  return [W, H, `
    ${L.hills(W, H, 0.7)}
    ${L.comic('ESPADA', 540, 200, 130, { fill: '#fff' })}
    ${L.comic('OU ESTILINGUE?', 540, 340, 112, { fill: '#FFE04A' })}
    <rect x="50" y="430" width="470" height="740" rx="40" fill="#F6C9B8" stroke="${L.OL}" stroke-width="10"/>
    <rect x="560" y="430" width="470" height="740" rx="40" fill="#CDE7B0" stroke="${L.OL}" stroke-width="10"/>
    ${L.sword(285, 1000, 1.25, -12)}
    ${L.slingshot(795, 900, 6)}
    <circle cx="540" cy="800" r="92" fill="#fff" stroke="${L.OL}" stroke-width="10"/>
    ${L.comic('OU', 540, 836, 100, { fill: '#E2553D', shadow: false })}
    ${L.comic('ESPADA', 285, 1130, 70, { fill: '#fff', shadow: false })}
    ${L.comic('ESTILINGUE', 795, 1130, 66, { fill: '#fff', shadow: false })}
    ${pebbles}
    ${L.davi(540, 1880, 1.0, 'stand')}
  `];
}

// ---------- Short 3: "Plim! O gigante caiu!" (1080x1920) ----------
function short3() {
  const W = 1080, H = 1920;
  const stars = [[330, 770, 46, -10], [540, 700, 54, 15], [750, 770, 46, 30], [410, 850, 32, 0], [680, 850, 32, 20]]
    .map(([x, y, r, rot]) => L.star(x, y, r, '#FFE04A', rot)).join('');
  return [W, H, `
    ${L.hills(W, H, 0.5)}
    ${L.goliasSitting(540, 1590, 1.0)}
    <ellipse cx="540" cy="790" rx="250" ry="70" fill="none" stroke="#fff" stroke-width="8" stroke-dasharray="26 22" opacity="0.95"/>
    ${stars}
    ${L.burst(540, 250, 400, '#FFF3C4', 18)}
    ${L.comic('PLIM!', 540, 300, 220, { rot: -6 })}
    ${L.comic('O GIGANTE CAIU!', 540, 610, 100, { fill: '#fff' })}
    ${L.davi(130, 1890, 0.72, 'cheer')}
    ${L.sheep(960, 1900, 0.75, true)}
  `];
}

(async () => {
  const browser = await chromium.launch();
  const jobs = { 'thumb-video-07': thumb, 'short-1-capa': short1, 'short-2-capa': short2, 'short-3-capa': short3 };
  for (const [name, fn] of Object.entries(jobs)) {
    const [W, H, body] = fn();
    const p = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
    await p.setContent(page(W, H, body), { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(OUT, `${name}.png`) });
    await p.close();
    console.log('ok', name);
  }
  await browser.close();
})();
