// Cenas animadas dos 3 Shorts. Cada short: { dur, frame(t) -> SVG, sfx: [[tempo, som]], srt }
const L = require('./lib.js');
const A = require('./anim.js');
const { prog, lerp, easeInOut, easeOut, easeIn, easeOutElastic, pop, shake, hop, scaleAt, fade } = A;
const W = 1080, H = 1920;

function world(t, hits, inner) {
  const [dx, dy] = shake(t, hits);
  return `<g transform="translate(540,960) scale(1.05) translate(-540,-960) translate(${dx.toFixed(1)},${dy.toFixed(1)})">${inner}</g>`;
}

// ======================= SHORT 1: TUM! TUM! Quem é? =======================
const s1Steps = [0.25, 1.5, 2.75, 4.0];
const s1Xs = [1750, 1260, 920, 640, 540];
const s1Stomps = [9.0, 10.5];
const s1 = {
  dur: 30,
  srt: 'short-1.srt',
  sfx: [
    ...s1Steps.map((h) => [h, 'tum']), [5.0, 'tum'], ...s1Stomps.map((h) => [h, 'tum']),
    [12.0, 'pop'], [12.3, 'pop'], [12.5, 'pop'], [16, 'tick'], [17, 'tock'], [18, 'tick'],
    [19.0, 'boing'], [19.3, 'pop'], [24.0, 'whoosh'], [25.0, 'pop'], [26.0, 'brilho'],
  ],
  frame(t) {
    if (t < 5) {
      // pés gigantes chegando, um passo por "TUM"
      let x = s1Xs[0], lift = 0;
      for (let i = 0; i < s1Steps.length; i++) {
        const h = s1Steps[i];
        if (t >= h) x = s1Xs[i + 1];
        else if (t >= h - 0.4) { const p = prog(t, h - 0.4, h); x = lerp(s1Xs[i], s1Xs[i + 1], easeInOut(p)); lift = -90 * Math.sin(Math.PI * p); break; }
        else break;
      }
      const hy = hop(t, s1Steps, 70);
      const tums = [[330, 330, -10], [740, 470, 8], [330, 610, -6], [740, 750, 10]]
        .map(([tx, ty, r], i) => scaleAt(tx, ty, pop(t, s1Steps[i]), L.comic('TUM!', tx, ty, 200, { rot: r }))).join('');
      return world(t, s1Steps.map((h) => [h, 26]), `
        ${L.hills(W, H, 0.42)}
        ${L.goliasStanding(x, 1880 + lift, 2.55)}
        ${L.pebble(70, 1800 + hy, 26)}${L.pebble(1010, 1780 + hy * 0.8, 22)}${L.pebble(300, 1700 + hy * 1.2, 16)}${L.pebble(820, 1690 + hy, 14)}
        ${L.shakeLines(10, 1640, 80, 3, 34, -10)}${L.shakeLines(990, 1620, 80, 3, 34, 10)}`)
        + tums + scaleAt(540, 900, pop(t, 1.8), L.comic('QUEM É?', 540, 950, 150, { fill: '#fff' }));
    }
    if (t < 12) {
      // a câmera se afasta e mostra o Golias emburrado batendo o pé
      const p = easeInOut(prog(t, 5.0, 7.2));
      const sc = lerp(2.55, 1.5, p);
      let lift = 0;
      for (const h of s1Stomps) if (t >= h - 0.35 && t < h) lift = -70 * Math.sin(Math.PI * prog(t, h - 0.35, h));
      const hits = [[5.0, 20], ...s1Stomps.map((h) => [h, 30])];
      const tumTxt = s1Stomps.map((h, i) => (t >= h && t < h + 1.1)
        ? scaleAt(i ? 800 : 280, 1250, pop(t, h), L.comic('TUM!', i ? 800 : 280, 1250, 170, { rot: i ? 10 : -10 })) : '').join('');
      return world(t, hits, `
        ${L.hills(W, H, 0.42)}
        ${L.goliasStanding(540, 1880 + lift, sc)}
        ${A.soldier(70, 1930, 1.2, 'scared', t)}${A.soldier(1010, 1930, 1.2, 'scared', t + 1)}`) + tumTxt;
    }
    if (t < 24) {
      // Quem é maior? + contagem + resposta
      const g = t < 19 ? 0.62 : lerp(0.62, 1.08, easeOutElastic(prog(t, 19.0, 20.4)));
      const panelK = [pop(t, 12.0), pop(t, 12.3)];
      const count = t >= 16 && t < 19 ? A.countBadge(540, 800, 3 - Math.floor(t - 16), pop(t, 16 + Math.floor(t - 16), 0.3)) : '';
      return `
        ${L.hills(W, H, 0.7)}
        ${scaleAt(540, 240, pop(t, 12.5), L.comic('QUEM É MAIOR?', 540, 290, 116, { fill: '#FFE04A' }))}
        ${scaleAt(285, 800, panelK[0], `<rect x="50" y="430" width="470" height="740" rx="40" fill="#CFE3F5" stroke="${L.OL}" stroke-width="10"/>${L.davi(285, 1110, 1.3, 'stand')}${L.comic('DAVI', 285, 1250, 84, { fill: '#fff' })}`)}
        ${scaleAt(795, 800, panelK[1], `<rect x="560" y="430" width="470" height="740" rx="40" fill="#F6C9B8" stroke="${L.OL}" stroke-width="10"/>${L.goliasStanding(795, 1110, g)}${L.comic('GOLIAS', 795, 1250, 84, { fill: '#fff' })}`)}
        ${count}
        ${t >= 19.2 ? scaleAt(540, 1350, pop(t, 19.3), L.comic('O GOLIAS!', 540, 1390, 120, { fill: '#FFE04A', rot: -4 })) : ''}`;
    }
    // Davi não teve medo + chamada para o vídeo completo
    const p = easeOut(prog(t, 24.0, 25.4));
    const x = lerp(300, 470, p);
    const bob = t < 25.4 ? -Math.abs(Math.sin(t * 9)) * 18 : 0;
    return `
      ${L.hills(W, H, 0.55)}
      ${L.rock(470, 1330, 90)}
      ${L.davi(x, 1300 + bob, 1.6, 'stand')}
      ${L.sheep(850, 1330, 1.0, true)}
      ${t >= 26 ? A.sparkles(x, 980, 260, t) : ''}
      ${A.endCard(t, 25.0, 330)}`;
  },
};

// ======================= SHORT 2: Espada ou estilingue? =======================
const s2Picks = [17.0, 18.6, 20.2, 21.8, 23.4];
const s2 = {
  dur: 30,
  srt: 'short-2.srt',
  sfx: [
    [0.0, 'pop'], [0.2, 'pop'], [0.6, 'pop'], [4, 'tick'], [5, 'tock'], [6, 'tick'],
    [7.0, 'brilho'], [9.0, 'whoosh'], [10.5, 'pop'], [14.0, 'splash'],
    ...s2Picks.map((h) => [h, 'plic']), [25.0, 'pop'], [25.4, 'brilho'],
  ],
  frame(t) {
    if (t < 9) {
      const reveal = t >= 7;
      const count = t >= 4 && t < 7 ? A.countBadge(540, 800, 3 - Math.floor(t - 4), pop(t, 4 + Math.floor(t - 4), 0.3)) : '';
      const wob = reveal ? 1 + 0.05 * Math.sin((t - 7) * 10) : 1;
      return `
        ${L.hills(W, H, 0.7)}
        ${scaleAt(540, 160, pop(t, 0), L.comic('ESPADA', 540, 200, 130, { fill: '#fff' }))}
        ${scaleAt(540, 300, pop(t, 0.15), L.comic('OU ESTILINGUE?', 540, 340, 112, { fill: '#FFE04A' }))}
        ${scaleAt(285, 800, pop(t, 0.0), `<rect x="50" y="430" width="470" height="740" rx="40" fill="#F6C9B8" stroke="${L.OL}" stroke-width="10"/>${L.sword(285, 1000, 1.25, -12)}${L.comic('ESPADA', 285, 1130, 70, { fill: '#fff', shadow: false })}
          ${reveal ? `<rect x="50" y="430" width="470" height="740" rx="40" fill="#6B4A30" opacity="${0.55 * prog(t, 7, 7.4)}"/>` : ''}`)}
        ${scaleAt(795, 800, pop(t, 0.2), `<rect x="560" y="430" width="470" height="740" rx="40" fill="#CDE7B0" stroke="${L.OL}" stroke-width="10"/>
          ${reveal ? A.glow(795, 760, 360 * prog(t, 7, 7.3), t) : ''}
          ${scaleAt(795, 760, wob, L.slingshot(795, 900, 6))}
          ${reveal ? A.sparkles(795, 760, 180, t) : ''}
          ${L.comic('ESTILINGUE', 795, 1130, 66, { fill: '#fff', shadow: false })}`)}
        ${t < 7 ? scaleAt(540, 800, pop(t, 0.6), `<circle cx="540" cy="800" r="92" fill="#fff" stroke="${L.OL}" stroke-width="10"/>${L.comic('OU', 540, 836, 100, { fill: '#E2553D', shadow: false })}`) : ''}
        ${count}
        ${reveal ? scaleAt(540, 1300, pop(t, 7.1), L.comic('O ESTILINGUE!', 540, 1330, 116, { fill: '#FFE04A', rot: -4 })) : ''}
        ${L.davi(540, 1890, 0.9, 'stand')}`;
    }
    if (t < 14) {
      const p = easeOut(prog(t, 9.0, 10.5));
      const x = lerp(250, 540, p);
      const bob = t < 10.5 ? -Math.abs(Math.sin(t * 9)) * 18 : 0;
      return `
        ${L.hills(W, H, 0.55)}
        ${L.davi(x, 1300 + bob, 1.6, 'stand')}
        ${L.sheep(160, 1330, 0.9)}
        ${t >= 10.5 ? scaleAt(560, 520, pop(t, 10.5, 0.4), A.balloon(560, 520, 'DEUS ESTÁ COMIGO!', 66, -40)) : ''}`;
    }
    // riacho: pegando as 5 pedrinhas
    const dips = s2Picks.map((h) => (t >= h - 0.35 && t < h + 0.05 ? Math.sin(Math.PI * prog(t, h - 0.35, h + 0.05)) : 0)).reduce((a, b) => a + b, 0);
    const davi = `<g transform="translate(300,1180) scale(1,${1 - 0.12 * dips}) translate(-300,-1180)">${L.davi(300, 1180, 1.3, 'stand')}</g>`;
    const row = s2Picks.map((h, i) => {
      if (t < h) return '';
      const tx = 170 + i * 185, ty = 560;
      const p = easeInOut(prog(t, h, h + 0.6));
      const x = lerp(420, tx, p), y = lerp(1220, ty, p) - Math.sin(Math.PI * p) * 220;
      const bounce = t > 25 ? -Math.abs(Math.sin((t - 25) * 5 + i * 0.6)) * 22 : 0;
      return L.pebble(x, y + bounce, 62, p >= 1 ? i + 1 : null);
    }).join('');
    const big = s2Picks.map((h, i) => (t >= h && t < h + 1.3)
      ? fade(1 - prog(t, h + 0.9, h + 1.3), scaleAt(760, 880, pop(t, h, 0.3), L.comic(String(i + 1), 760, 960, 300, { fill: '#FFE04A' }))) : '').join('');
    return `
      ${L.hills(W, H, 0.42)}
      ${A.stream(W, 1180, 200, t)}
      ${davi}
      ${t < 17 ? scaleAt(540, 300, pop(t, 14.2), L.comic('CONTA COMIGO!', 540, 330, 110, { fill: '#FFE04A' })) : ''}
      ${row}${big}
      ${A.endCard(t, 25.0, 280)}`;
  },
};

// ======================= SHORT 3: Plim! O gigante caiu! =======================
const HIT = 4.6, FALL = 6.9;
const s3 = {
  dur: 22,
  srt: 'short-3.srt',
  sfx: [
    [0.0, 'whoosh'], [0.75, 'whoosh'], [1.5, 'whoosh'], [2.25, 'whoosh'], [3.0, 'release'],
    [HIT, 'plim'], [5.0, 'wobble'], [FALL, 'tumm'], [7.4, 'chirp'], [8.4, 'chirp'], [9.4, 'chirp'],
    [11.0, 'cheer'], [14.0, 'pop'], [14.3, 'brilho'],
  ],
  frame(t) {
    const hand = [230 + 94 * 1.15, 1600 - 300 * 1.15];
    const helmet = [740, 1600 - 1000 * 0.92];
    const bg = `${L.hills(W, H, 0.5)}
      ${A.tent(110, 1110, 0.9)}${A.tent(340, 1080, 0.7, '#F3E6C6', '#3E7CC9')}${A.tent(1000, 1100, 0.85, '#F3E6C6', '#3E7CC9')}`;
    // soldados: escondidos e tremendo, depois comemorando
    const cheer = t >= 11;
    const rise = cheer ? easeOutElastic(prog(t, 11, 11.8)) : 0;
    const sold = [[110, 1150], [340, 1110], [1000, 1140]].map(([x, y], i) => {
      const jump = cheer ? -Math.abs(Math.sin((t - 11) * 7 + i)) * 40 : 0;
      return cheer
        ? A.soldier(x, y + 60 - 80 * rise + jump, 0.8, 'cheer', t, i === 1 ? '#3E7CC9' : '#C9503F')
        : `<g opacity="0.95">${A.soldier(x + (i === 1 ? 70 : -70), y + 40, 0.6, 'scared', t + i, i === 1 ? '#3E7CC9' : '#C9503F')}</g>`;
    }).join('');

    // Golias
    let golias;
    if (t < FALL - 0.3) {
      const wob = t > 4.8 ? Math.sin((t - 4.8) * 9) * Math.min(14, (t - 4.8) * 9) : 0;
      golias = `<g transform="rotate(${wob.toFixed(2)} 740 1600)">${L.goliasStanding(740, 1600, 0.92, t > HIT ? 'dizzy' : 'grumpy')}</g>`;
    } else if (t < FALL) {
      const p = prog(t, FALL - 0.3, FALL);
      golias = `<g transform="rotate(${lerp(14, -25, p)} 740 1600) translate(0,${-easeIn(p) * -120})">${L.goliasStanding(740, 1600, 0.92, 'dizzy')}</g>`;
    } else {
      const sq = 1 - 0.08 * Math.exp(-(t - FALL) * 8) * Math.cos((t - FALL) * 30);
      golias = `<g transform="translate(740,1600) scale(1,${sq.toFixed(3)}) translate(-740,-1600)">${L.goliasSitting(740, 1600, 0.78)}</g>`;
    }

    // estrelinhas + passarinhos girando na cabeça
    let orbit = '';
    if (t >= FALL) {
      const cx = 750, cy = 1000;
      const items = [0, 1, 2, 3, 4].map((i) => {
        const a = t * 3 + (i * 2 * Math.PI) / 5;
        const x = cx + Math.cos(a) * 210, y = cy + Math.sin(a) * 55;
        return i % 2 ? A.bird(x, y - 10, 1.0, t + i) : L.star(x, y, 40, '#FFE04A', t * 200);
      });
      orbit = `<ellipse cx="${cx}" cy="${cy}" rx="210" ry="55" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="22 18" opacity="0.9"/>${items.join('')}`;
    }

    // pedrinha voando em câmera lenta
    let stone = '';
    if (t >= 3.0 && t < HIT) {
      const pp = (u) => {
        const q = easeInOut(clampP(u));
        const cx = 520, cy = 300;
        return [(1 - q) * (1 - q) * hand[0] + 2 * (1 - q) * q * cx + q * q * helmet[0], (1 - q) * (1 - q) * hand[1] + 2 * (1 - q) * q * cy + q * q * helmet[1]];
      };
      const u = prog(t, 3.0, HIT);
      stone = [0.12, 0.06, 0].map((d, i) => { const [x, y] = pp(u - d); return fade(i === 2 ? 1 : 0.3 + i * 0.2, L.pebble(x, y, 22)); }).join('');
    }
    const flash = t >= HIT && t < HIT + 0.25 ? `<rect width="${W}" height="${H}" fill="#fff" opacity="${(1 - prog(t, HIT, HIT + 0.25)) * 0.7}"/>` : '';
    const hitStars = t >= HIT && t < HIT + 1 ? [0, 1, 2, 3, 4, 5].map((i) => {
      const a = i * 1.047, d = 60 + 160 * easeOut(prog(t, HIT, HIT + 0.6));
      return fade(1 - prog(t, HIT + 0.6, HIT + 1), L.star(helmet[0] + Math.cos(a) * d, helmet[1] + Math.sin(a) * d, 34, '#FFE04A', t * 300));
    }).join('') : '';

    // Davi
    let davi;
    if (t < 3.2) {
      const spin = [0, 1, 2].map((i) => {
        const a = t * 14 + i * 2.1;
        return `<path d="M${hand[0] + Math.cos(a) * 70} ${hand[1] - 40 + Math.sin(a) * 30} A 70 30 0 0 1 ${hand[0] + Math.cos(a + 1.2) * 70} ${hand[1] - 40 + Math.sin(a + 1.2) * 30}" fill="none" stroke="${L.OL}" stroke-width="6" stroke-linecap="round" opacity="${0.8 - i * 0.2}"/>`;
      }).join('');
      davi = L.davi(230, 1600, 1.15, 'sling') + spin;
    } else if (t < 7.5) {
      davi = L.davi(230, 1600, 1.15, 'sling');
    } else {
      const bounce = -Math.abs(Math.sin((t - 7.5) * 6)) * 30;
      davi = L.davi(250, 1600 + bounce, 1.15, 'cheer');
    }

    const hits = [[HIT, 14], [FALL, 40]];
    const plim = t >= HIT && t < 12 ? scaleAt(540, 300, pop(t, HIT, 0.3), L.comic('PLIM!', 540, 350, 220, { rot: -6 })) : '';
    const tumm = t >= FALL && t < 11 ? scaleAt(540, 560, pop(t, FALL, 0.3), L.comic('TUMMM!', 540, 610, 150, { fill: '#fff', rot: 4 })) : '';
    const dust = t >= FALL && t < FALL + 1.6 ? fade(1 - prog(t, FALL + 0.8, FALL + 1.6), L.dust(560, 1790, 1.6 + prog(t, FALL, FALL + 1)) + L.dust(1000, 1790, 1.6 + prog(t, FALL, FALL + 1))) : '';
    const bal = t >= 14 ? scaleAt(330, 1030, pop(t, 14, 0.4), A.balloon(380, 1000, 'DEUS ESTÁ COMIGO!', 56, -120)) : '';
    return world(t, hits, `${bg}${sold}${golias}${orbit}${davi}${stone}${hitStars}${dust}`) + flash + plim + tumm + bal;
  },
};
function clampP(v) { return Math.max(0, Math.min(1, v)); }

module.exports = { 1: s1, 2: s2, 3: s3 };
