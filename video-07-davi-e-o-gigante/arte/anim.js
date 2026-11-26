// Elementos extras e utilitários de animação para os Shorts do Vídeo 7.
const L = require('./lib.js');
const { OL } = L;
const st = (w = 6) => `stroke="${OL}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

// ---------- utilitários ----------
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const prog = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, p) => a + (b - a) * p;
const easeInOut = (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
const easeOut = (p) => 1 - Math.pow(1 - p, 3);
const easeIn = (p) => p * p * p;
const easeOutBack = (p) => { const c1 = 2.2, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); };
const easeOutElastic = (p) => (p === 0 ? 0 : p === 1 ? 1 : Math.pow(2, -10 * p) * Math.sin((p * 10 - 0.75) * (2 * Math.PI) / 3) + 1);

// escala "pop" a partir do instante a
const pop = (t, a, d = 0.35) => (t < a ? 0 : easeOutBack(prog(t, a, a + d)));

// tremida de câmera a partir de uma lista de impactos [tempo, força]
function shake(t, hits) {
  let dx = 0, dy = 0;
  for (const [h, amp] of hits) {
    if (t >= h && t < h + 0.8) {
      const k = amp * Math.exp(-(t - h) * 7);
      dx += k * Math.sin((t - h) * 70);
      dy += k * Math.cos((t - h) * 55);
    }
  }
  return [dx, dy];
}

// pulinho de pedrinha depois de um impacto
function hop(t, hits, height = 60) {
  let y = 0;
  for (const h of hits) if (t >= h && t < h + 0.45) y -= height * Math.sin(Math.PI * (t - h) / 0.45);
  return y;
}

const scaleAt = (x, y, k, inner) => (k <= 0.001 ? '' : `<g transform="translate(${x},${y}) scale(${k}) translate(${-x},${-y})">${inner}</g>`);
const fade = (o, inner) => (o <= 0.001 ? '' : `<g opacity="${clamp(o).toFixed(3)}">${inner}</g>`);

// ---------- elementos novos ----------
function tent(x, y, sc = 1, color = '#F3E6C6', stripe = '#D64B3A') {
  return `<g transform="translate(${x},${y}) scale(${sc})">
    <path d="M-150 0 L 0 -190 L 150 0 Z" fill="${color}" ${st(6)}/>
    <path d="M-75 0 L 0 -190 L -30 0 Z M30 0 L 0 -190 L 75 0 Z" fill="${stripe}" opacity="0.85"/>
    <path d="M-150 0 L 0 -190 L 150 0 Z" fill="none" ${st(6)}/>
    <path d="M-34 0 Q 0 -110 34 0 Z" fill="#5A3A22" ${st(5)}/>
    <path d="M0 -190 L 0 -228 L 34 -216 L 0 -206" fill="#D64B3A" ${st(4)}/>
  </g>`;
}

// soldado: pose 'scared' (tremendo, olhos arregalados) | 'cheer' (braços pra cima)
function soldier(x, y, sc = 1, pose = 'scared', t = 0, tunic = '#C9503F') {
  const jit = pose === 'scared' ? Math.sin(t * 60) * 3 : 0;
  const arms = pose === 'cheer'
    ? `<path d="M-38 -150 L -66 -230 M38 -150 L 66 -230" stroke="${OL}" stroke-width="24" stroke-linecap="round"/>
       <path d="M-38 -150 L -66 -230 M38 -150 L 66 -230" stroke="#E8B48A" stroke-width="14" stroke-linecap="round"/>`
    : `<path d="M-36 -150 Q -30 -190 -14 -200 M36 -150 Q 30 -190 14 -200" stroke="${OL}" stroke-width="24" stroke-linecap="round" fill="none"/>
       <path d="M-36 -150 Q -30 -190 -14 -200 M36 -150 Q 30 -190 14 -200" stroke="#E8B48A" stroke-width="14" stroke-linecap="round" fill="none"/>`;
  const face = pose === 'cheer'
    ? `<path d="M-18 -214 q 8 -8 14 0 M4 -214 q 8 -8 14 0" fill="none" ${st(4)}/>
       <path d="M-16 -196 Q 0 -176 16 -196 Z" fill="#7A2E1E" ${st(4)}/>`
    : `<circle cx="-13" cy="-214" r="9" fill="#fff" ${st(3)}/><circle cx="13" cy="-214" r="9" fill="#fff" ${st(3)}/>
       <circle cx="-13" cy="-213" r="4" fill="${OL}"/><circle cx="13" cy="-213" r="4" fill="${OL}"/>
       <ellipse cx="0" cy="-191" rx="6" ry="8" fill="#7A2E1E" ${st(3)}/>`;
  return `<g transform="translate(${x + jit},${y}) scale(${sc})">
    <rect x="-28" y="-60" width="20" height="60" rx="8" fill="#E8B48A" ${st(4)}/>
    <rect x="8" y="-60" width="20" height="60" rx="8" fill="#E8B48A" ${st(4)}/>
    <path d="M-40 -170 Q 0 -182 40 -170 L 50 -54 Q 0 -44 -50 -54 Z" fill="${tunic}" ${st(5)}/>
    ${pose === 'cheer' ? arms : ''}
    <circle cx="0" cy="-210" r="40" fill="#E8B48A" ${st(5)}/>
    <path d="M-44 -220 Q -44 -268 0 -270 Q 44 -268 44 -220 Z" fill="#C8902E" ${st(5)}/>
    ${face}
    ${pose === 'scared' ? arms : ''}
  </g>`;
}

function bird(x, y, sc = 1, t = 0) {
  const flap = Math.sin(t * 30) * 12;
  return `<g transform="translate(${x},${y}) scale(${sc})">
    <ellipse cx="0" cy="0" rx="26" ry="22" fill="#5BB6E8" ${st(4)}/>
    <path d="M-6 -2 Q -24 ${-26 - flap} -36 ${-8 - flap} Z" fill="#3E95C9" ${st(4)}/>
    <circle cx="10" cy="-6" r="4" fill="${OL}"/>
    <path d="M24 -2 L 38 2 L 24 8 Z" fill="#F2B33D" ${st(3)}/>
  </g>`;
}

function stream(W, y, h, t) {
  const waves = [...Array(7)].map((_, i) => {
    const x = ((i * 190 + t * 90) % (W + 200)) - 100;
    const yy = y + 40 + (i % 3) * (h / 3.5);
    return `<path d="M${x} ${yy} q 25 -14 50 0 t 50 0" fill="none" stroke="#E6F6FF" stroke-width="7" stroke-linecap="round" opacity="0.9"/>`;
  }).join('');
  return `<path d="M0 ${y} Q ${W * 0.3} ${y - 30} ${W * 0.6} ${y + 10} T ${W} ${y - 10} V ${y + h} Q ${W * 0.6} ${y + h + 30} ${W * 0.3} ${y + h} T 0 ${y + h + 10} Z" fill="#6EC3E8" ${st(6)}/>
    ${waves}
    ${L.pebble(80, y + h + 10, 22)}${L.pebble(980, y - 8, 18)}${L.pebble(700, y + h + 20, 16)}`;
}

function balloon(x, y, text, size = 64, tailDx = -80) {
  const w = text.length * size * 0.56 + 90, h = size + 70;
  return `<g transform="translate(${x},${y})">
    <path d="M${tailDx - 30} ${h / 2 - 6} L ${tailDx - 50} ${h / 2 + 70} L ${tailDx + 30} ${h / 2 - 6} Z" fill="#fff" ${st(7)}/>
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="#fff" ${st(7)}/>
    <path d="M${tailDx - 26} ${h / 2 - 8} L ${tailDx + 26} ${h / 2 - 8}" stroke="#fff" stroke-width="10"/>
    <text x="0" y="${size * 0.36}" text-anchor="middle" font-family="Luckiest Guy" font-size="${size}" fill="#3B7A2E">${text}</text>
  </g>`;
}

function countBadge(x, y, n, k) {
  return scaleAt(x, y, k, `
    <circle cx="${x}" cy="${y}" r="170" fill="#fff" ${st(14)}/>
    <circle cx="${x}" cy="${y}" r="140" fill="#FFE04A" ${st(8)}/>
    ${L.comic(String(n), x, y + 95, 270, { fill: '#E2553D', shadow: false })}`);
}

function glow(x, y, r, t) {
  const rays = [...Array(12)].map((_, i) => {
    const a = (i * 30 + t * 40) * Math.PI / 180;
    return `<path d="M${x} ${y} L ${x + r * Math.cos(a - 0.12)} ${y + r * Math.sin(a - 0.12)} L ${x + r * Math.cos(a + 0.12)} ${y + r * Math.sin(a + 0.12)} Z" fill="#FFF6C0" opacity="0.75"/>`;
  }).join('');
  return `${rays}<circle cx="${x}" cy="${y}" r="${r * 0.45}" fill="#FFF6C0" opacity="0.8"/>`;
}

function sparkles(x, y, r, t) {
  return [0, 1, 2, 3, 4].map((i) => {
    const a = i * 1.256 + t * 1.5;
    const k = 0.6 + 0.4 * Math.sin(t * 8 + i);
    return L.star(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.9, 26 * k, '#FFE04A', t * 90);
  }).join('');
}

// legenda das falas (texto da narradora)
function caption(text, y = 1470) {
  const lines = text.split('\n');
  const size = 54, lh = 66;
  const maxLen = Math.max(...lines.map((l) => l.length));
  const w = Math.min(1000, maxLen * size * 0.5 + 80);
  const h = lines.length * lh + 44;
  const tx = lines.map((l, i) => `<text x="540" y="${y - h / 2 + 22 + lh * (i + 0.78)}" text-anchor="middle" font-family="'Baloo 2'" font-weight="800" font-size="${size}" fill="#fff">${l}</text>`).join('');
  return `<rect x="${540 - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="34" fill="#2A1A0E" opacity="0.78"/>${tx}`;
}

function endCard(t, a, y = 300) {
  if (t < a) return '';
  const k = pop(t, a, 0.4) * (1 + 0.04 * Math.sin((t - a) * 6));
  return scaleAt(540, y, k, `
    <rect x="90" y="${y - 120}" width="900" height="240" rx="50" fill="#E2553D" ${st(10)}/>
    <path d="M190 ${y - 44} L 262 ${y} L 190 ${y + 44} Z" fill="#fff" ${st(6)}/>
    ${L.comic('VÍDEO COMPLETO', 600, y - 6, 82, { fill: '#fff', shadow: false })}
    ${L.comic('NO CANAL!', 600, y + 86, 82, { fill: '#FFE04A', shadow: false })}`);
}

module.exports = {
  clamp, prog, lerp, easeInOut, easeOut, easeIn, easeOutBack, easeOutElastic, pop, shake, hop, scaleAt, fade,
  tent, soldier, bird, stream, balloon, countBadge, glow, sparkles, caption, endCard,
};
