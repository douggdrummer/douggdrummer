// Biblioteca de personagens e cenários em SVG para o Vídeo 7: Davi e o gigante.
// Estilo: contorno marrom-escuro grosso, cores chapadas, traço infantil.
const OL = '#3B2313'; // cor do contorno
const SKIN = '#E8B48A';
const SKIN_G = '#E0A273';
const BRONZE = '#C8902E';
const BRONZE_D = '#9C6A1C';
const BRONZE_L = '#F2C66A';

const s = (w = 6) => `stroke="${OL}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

// ---------- Cenário: colinas douradas de fim de tarde ----------
function hills(W, H, horizon = 0.55) {
  const y = H * horizon;
  return `
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFB347"/>
      <stop offset="0.55" stop-color="#FFD37A"/>
      <stop offset="1" stop-color="#FFE9B0"/>
    </linearGradient>
    <radialGradient id="sunglow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#FFF6D6" stop-opacity="1"/>
      <stop offset="1" stop-color="#FFF6D6" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#sky)"/>
  <circle cx="${W * 0.2}" cy="${y - H * 0.12}" r="${H * 0.3}" fill="url(#sunglow)"/>
  <circle cx="${W * 0.2}" cy="${y - H * 0.12}" r="${H * 0.09}" fill="#FFF1C2"/>
  <path d="M0 ${y} Q ${W * 0.15} ${y - H * 0.16} ${W * 0.35} ${y - H * 0.05} T ${W * 0.7} ${y - H * 0.1} T ${W} ${y - H * 0.04} V ${H} H 0 Z" fill="#E9B260"/>
  <path d="M0 ${y + H * 0.08} Q ${W * 0.25} ${y - H * 0.04} ${W * 0.5} ${y + H * 0.06} T ${W} ${y + H * 0.02} V ${H} H 0 Z" fill="#D8963F"/>
  <path d="M0 ${y + H * 0.2} Q ${W * 0.3} ${y + H * 0.12} ${W * 0.6} ${y + H * 0.2} T ${W} ${y + H * 0.17} V ${H} H 0 Z" fill="#C27F2E"/>
  ${rock(W * 0.08, y + H * 0.17, H * 0.06)}
  ${rock(W * 0.9, y + H * 0.12, H * 0.045)}
  ${grass(W * 0.3, y + H * 0.21, H)}
  ${grass(W * 0.75, y + H * 0.2, H)}
  `;
}

function rock(x, y, r) {
  return `<path d="M${x - r * 1.4} ${y} Q ${x - r * 1.2} ${y - r * 1.1} ${x - r * 0.2} ${y - r * 1.2} Q ${x + r * 1.1} ${y - r * 1.1} ${x + r * 1.4} ${y} Z" fill="#B98A55" ${s(5)}/>
  <path d="M${x - r * 0.6} ${y - r * 0.8} q ${r * 0.4} -${r * 0.2} ${r * 0.8} 0" fill="none" stroke="#D9B07E" stroke-width="5" stroke-linecap="round"/>`;
}

function grass(x, y, H) {
  const h = H * 0.03;
  return `<path d="M${x} ${y} l -${h * 0.4} -${h} M${x} ${y} l 0 -${h * 1.3} M${x} ${y} l ${h * 0.4} -${h}" stroke="#8A9A3A" stroke-width="5" stroke-linecap="round"/>`;
}

function pebble(x, y, r, n) {
  const label = n == null ? '' :
    `<text x="${x}" y="${y + r * 0.42}" text-anchor="middle" font-family="Luckiest Guy" font-size="${r * 1.25}" fill="#fff" stroke="${OL}" stroke-width="${r * 0.14}" paint-order="stroke">${n}</text>`;
  return `<ellipse cx="${x}" cy="${y}" rx="${r * 1.15}" ry="${r}" fill="#A9A39A" ${s(r * 0.12)}/>
  <ellipse cx="${x - r * 0.35}" cy="${y - r * 0.4}" rx="${r * 0.35}" ry="${r * 0.2}" fill="#D8D3CA"/>${label}`;
}

// ---------- Davi ----------
// origem: centro entre os pés, no chão. Altura ~340.
// pose: 'sling' (estilingue erguido) | 'cheer' (braços pra cima) | 'stand'
function davi(x, y, sc = 1, pose = 'sling', flip = false) {
  const harp = `<g transform="translate(-118,-250) rotate(-28)">
      <path d="M0 0 Q 50 -10 62 40 L 58 95 L 6 95 Z" fill="${BRONZE_L}" ${s(5)}/>
      <path d="M18 20 L18 90 M32 18 L32 90 M46 25 L46 90" stroke="#7A4A16" stroke-width="3"/>
    </g>`;
  const legs = `
    <rect x="-38" y="-88" width="24" height="70" rx="10" fill="${SKIN}" ${s(5)}/>
    <rect x="14" y="-88" width="24" height="70" rx="10" fill="${SKIN}" ${s(5)}/>
    <path d="M-50 -10 Q -48 -24 -26 -24 Q -8 -24 -8 -10 Z" fill="#8B5A2B" ${s(5)}/>
    <path d="M8 -10 Q 8 -24 26 -24 Q 48 -24 50 -10 Z" fill="#8B5A2B" ${s(5)}/>`;
  const tunic = `
    <path d="M-52 -215 Q 0 -232 52 -215 L 72 -78 Q 0 -64 -72 -78 Z" fill="#F3E6C6" ${s(6)}/>
    <path d="M-60 -140 Q 0 -128 60 -140 L 62 -122 Q 0 -110 -62 -122 Z" fill="#8B5A2B" ${s(5)}/>
    <path d="M-20 -214 L 0 -188 L 20 -214" fill="none" ${s(4)}/>`;
  let arms;
  if (pose === 'sling') {
    arms = `
    <path d="M-48 -200 Q -82 -160 -70 -118" fill="none" stroke="${OL}" stroke-width="28" stroke-linecap="round"/>
    <path d="M-48 -200 Q -82 -160 -70 -118" fill="none" stroke="${SKIN}" stroke-width="18" stroke-linecap="round"/>
    <path d="M46 -200 Q 82 -240 92 -292" fill="none" stroke="${OL}" stroke-width="28" stroke-linecap="round"/>
    <path d="M46 -200 Q 82 -240 92 -292" fill="none" stroke="${SKIN}" stroke-width="18" stroke-linecap="round"/>
    ${slingshot(94, -300, 1)}
    <circle cx="94" cy="-296" r="15" fill="${SKIN}" ${s(5)}/>`;
  } else if (pose === 'cheer') {
    arms = `
    <path d="M-46 -200 Q -86 -240 -90 -300" fill="none" stroke="${OL}" stroke-width="28" stroke-linecap="round"/>
    <path d="M-46 -200 Q -86 -240 -90 -300" fill="none" stroke="${SKIN}" stroke-width="18" stroke-linecap="round"/>
    <circle cx="-90" cy="-306" r="15" fill="${SKIN}" ${s(5)}/>
    <path d="M46 -200 Q 86 -240 90 -300" fill="none" stroke="${OL}" stroke-width="28" stroke-linecap="round"/>
    <path d="M46 -200 Q 86 -240 90 -300" fill="none" stroke="${SKIN}" stroke-width="18" stroke-linecap="round"/>
    <circle cx="90" cy="-306" r="15" fill="${SKIN}" ${s(5)}/>`;
  } else {
    arms = `
    <path d="M-48 -200 Q -82 -160 -70 -118" fill="none" stroke="${OL}" stroke-width="28" stroke-linecap="round"/>
    <path d="M-48 -200 Q -82 -160 -70 -118" fill="none" stroke="${SKIN}" stroke-width="18" stroke-linecap="round"/>
    <path d="M48 -200 Q 82 -160 70 -118" fill="none" stroke="${OL}" stroke-width="28" stroke-linecap="round"/>
    <path d="M48 -200 Q 82 -160 70 -118" fill="none" stroke="${SKIN}" stroke-width="18" stroke-linecap="round"/>`;
  }
  // cabelo cacheado
  const curls = [[-50, -290], [-38, -318], [-14, -332], [12, -334], [36, -322], [52, -298], [-58, -262], [58, -266], [-24, -312], [4, -318], [28, -308]]
    .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="20" fill="#4A2C1A" ${s(4)}/>`).join('');
  const curlsFill = [[-24, -312], [4, -318], [28, -308], [-40, -296], [40, -292]]
    .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="20" fill="#4A2C1A"/>`).join('');
  const head = `
    ${curls}
    <ellipse cx="-58" cy="-258" rx="10" ry="14" fill="${SKIN}" ${s(4)}/>
    <ellipse cx="58" cy="-258" rx="10" ry="14" fill="${SKIN}" ${s(4)}/>
    <ellipse cx="0" cy="-258" rx="56" ry="54" fill="${SKIN}" ${s(6)}/>
    <path d="M-52 -280 Q -40 -312 0 -310 Q 40 -312 52 -280 Q 30 -296 0 -292 Q -30 -296 -52 -280 Z" fill="#4A2C1A"/>
    ${curlsFill}
    <ellipse cx="-20" cy="-262" rx="9" ry="12" fill="${OL}"/>
    <ellipse cx="20" cy="-262" rx="9" ry="12" fill="${OL}"/>
    <circle cx="-17" cy="-266" r="3.5" fill="#fff"/>
    <circle cx="23" cy="-266" r="3.5" fill="#fff"/>
    <path d="M-32 -282 q 10 -6 20 -2 M12 -284 q 10 -4 20 2" fill="none" ${s(4)}/>
    <ellipse cx="-36" cy="-238" rx="11" ry="7" fill="#F08A7A" opacity="0.7"/>
    <ellipse cx="36" cy="-238" rx="11" ry="7" fill="#F08A7A" opacity="0.7"/>
    <path d="M-20 -236 Q 0 -214 20 -236 Z" fill="#7A2E1E" ${s(4)}/>`;
  return `<g transform="translate(${x},${y}) scale(${flip ? -sc : sc},${sc})">${harp}${legs}${tunic}${arms}${head}</g>`;
}

function slingshot(x, y, sc = 1) {
  return `<g transform="translate(${x},${y}) scale(${sc})">
    <path d="M0 20 L0 -10 M0 -10 L-18 -44 M0 -10 L18 -44" fill="none" stroke="${OL}" stroke-width="16" stroke-linecap="round"/>
    <path d="M0 20 L0 -10 M0 -10 L-18 -44 M0 -10 L18 -44" fill="none" stroke="#9A5B2A" stroke-width="8" stroke-linecap="round"/>
    <path d="M-18 -44 Q 0 -20 18 -44" fill="none" stroke="#E2553D" stroke-width="5"/>
  </g>`;
}

function sword(x, y, sc = 1, rot = 0) {
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sc})">
    <path d="M-28 -60 L 28 -60 L 22 -330 L 0 -380 L -22 -330 Z" fill="#D7DDE3" ${s(8)}/>
    <path d="M0 -70 L 0 -350" stroke="#AEB6BF" stroke-width="8"/>
    <rect x="-90" y="-70" width="180" height="30" rx="12" fill="${BRONZE}" ${s(8)}/>
    <rect x="-16" y="-40" width="32" height="90" rx="10" fill="#7A4A16" ${s(8)}/>
    <circle cx="0" cy="62" r="22" fill="${BRONZE}" ${s(8)}/>
  </g>`;
}

// ---------- Ovelhinha ----------
function sheep(x, y, sc = 1, flip = false) {
  const wool = [[-50, -60], [-25, -82], [5, -88], [35, -80], [55, -58], [40, -36], [5, -30], [-30, -34], [-55, -40]]
    .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="30" fill="#fff" ${s(5)}/>`).join('');
  const woolFill = `<ellipse cx="0" cy="-58" rx="62" ry="36" fill="#fff"/>`;
  return `<g transform="translate(${x},${y}) scale(${flip ? -sc : sc},${sc})">
    <rect x="-40" y="-30" width="14" height="30" rx="6" fill="#4B4B4B" ${s(4)}/>
    <rect x="22" y="-30" width="14" height="30" rx="6" fill="#4B4B4B" ${s(4)}/>
    ${wool}${woolFill}
    <ellipse cx="68" cy="-74" rx="30" ry="34" fill="#4B4B4B" ${s(5)}/>
    <ellipse cx="44" cy="-90" rx="16" ry="8" fill="#4B4B4B" ${s(4)} transform="rotate(-25 44 -90)"/>
    <circle cx="62" cy="-102" r="14" fill="#fff" ${s(4)}/><circle cx="78" cy="-104" r="13" fill="#fff" ${s(4)}/>
    <circle cx="60" cy="-76" r="5" fill="#fff"/><circle cx="80" cy="-76" r="5" fill="#fff"/>
    <circle cx="61" cy="-75" r="2.5" fill="${OL}"/><circle cx="81" cy="-75" r="2.5" fill="${OL}"/>
    <path d="M64 -56 q 6 5 12 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

// ---------- Golias ----------
// origem: centro entre os pés no chão. Altura ~1060 (em pé).
// mood: 'grumpy' | 'dizzy'
function goliasHead(mood = 'grumpy') {
  const eyes = mood === 'dizzy'
    ? `<path d="M-62 -852 m -16 0 a 16 16 0 1 1 32 0 a 10 10 0 1 1 -20 0 a 5 5 0 1 1 10 0" fill="none" ${s(5)}/>
       <path d="M62 -852 m -16 0 a 16 16 0 1 1 32 0 a 10 10 0 1 1 -20 0 a 5 5 0 1 1 10 0" fill="none" ${s(5)}/>`
    : `<ellipse cx="-56" cy="-850" rx="18" ry="15" fill="#fff" ${s(5)}/>
       <ellipse cx="56" cy="-850" rx="18" ry="15" fill="#fff" ${s(5)}/>
       <circle cx="-50" cy="-846" r="8" fill="${OL}"/><circle cx="50" cy="-846" r="8" fill="${OL}"/>
       <path d="M-100 -892 Q -60 -866 -12 -872 L 12 -872 Q 60 -866 100 -892 L 96 -872 Q 58 -850 14 -858 L -14 -858 Q -58 -850 -96 -872 Z" fill="#4A2C1A" ${s(4)}/>`;
  const mouth = mood === 'dizzy'
    ? `<path d="M-36 -772 q 12 -14 24 0 q 12 14 24 0 q 12 -14 24 0" fill="none" ${s(6)}/>`
    : `<path d="M-34 -768 Q 0 -798 34 -768 Q 0 -784 -34 -768 Z" fill="#7A2E1E" ${s(6)}/>`;
  return `
    <ellipse cx="-142" cy="-860" rx="22" ry="32" fill="${SKIN_G}" ${s(6)}/>
    <ellipse cx="142" cy="-860" rx="22" ry="32" fill="${SKIN_G}" ${s(6)}/>
    <path d="M-140 -900 Q -146 -760 -60 -748 Q 0 -738 60 -748 Q 146 -760 140 -900 Z" fill="${SKIN_G}" ${s(7)}/>
    <path d="M-124 -810 Q -60 -756 0 -752 Q 60 -756 124 -810 Q 110 -750 60 -744 Q 0 -736 -60 -744 Q -110 -750 -120 -800 Z" fill="#6B3E20" opacity="0.85"/>
    ${eyes}
    <ellipse cx="0" cy="-812" rx="30" ry="24" fill="#E07A5F" ${s(6)}/>
    <ellipse cx="-8" cy="-820" rx="9" ry="6" fill="#F4A48C"/>
    <ellipse cx="-100" cy="-806" rx="18" ry="11" fill="#F08A7A" opacity="0.7"/>
    <ellipse cx="100" cy="-806" rx="18" ry="11" fill="#F08A7A" opacity="0.7"/>
    ${mouth}
    <!-- capacete -->
    <path d="M-158 -900 Q -160 -1060 0 -1066 Q 160 -1060 158 -900 Q 0 -930 -158 -900 Z" fill="${BRONZE}" ${s(7)}/>
    <path d="M-170 -906 Q 0 -944 170 -906 L 172 -884 Q 0 -920 -172 -884 Z" fill="${BRONZE_D}" ${s(6)}/>
    <path d="M-100 -1000 Q -60 -1040 -10 -1046" fill="none" stroke="${BRONZE_L}" stroke-width="14" stroke-linecap="round"/>
    <path d="M-14 -1062 Q -30 -1140 30 -1150 Q 70 -1110 14 -1062 Z" fill="#D64B3A" ${s(6)}/>
    <rect x="-14" y="-930" width="28" height="44" rx="10" fill="${BRONZE_D}" ${s(6)}/>`;
}

function goliasTorso() {
  const scales = [];
  for (let r = 0; r < 5; r++) {
    for (let c = -3; c <= 3; c++) {
      const cx = c * 56 + (r % 2 ? 28 : 0);
      const cy = -690 + r * 52;
      if (Math.abs(cx) < 190) scales.push(`<path d="M${cx - 28} ${cy} q 28 40 56 0" fill="none" stroke="${BRONZE_D}" stroke-width="6" stroke-linecap="round"/>`);
    }
  }
  return `
    <path d="M-170 -760 Q -250 -740 -240 -620 L -220 -420 Q 0 -390 220 -420 L 240 -620 Q 250 -740 170 -760 Q 0 -790 -170 -760 Z" fill="${BRONZE}" ${s(8)}/>
    <clipPath id="torsoClip"><path d="M-170 -760 Q -250 -740 -240 -620 L -220 -420 Q 0 -390 220 -420 L 240 -620 Q 250 -740 170 -760 Q 0 -790 -170 -760 Z"/></clipPath>
    <g clip-path="url(#torsoClip)">${scales.join('')}</g>
    <path d="M-150 -720 Q -170 -620 -150 -520" fill="none" stroke="${BRONZE_L}" stroke-width="14" stroke-linecap="round" opacity="0.8"/>
    <rect x="-232" y="-452" width="464" height="48" rx="18" fill="#7A4A16" ${s(7)}/>
    <rect x="-34" y="-458" width="68" height="60" rx="12" fill="${BRONZE_L}" ${s(6)}/>
    <!-- ombreiras -->
    <ellipse cx="-220" cy="-736" rx="74" ry="52" fill="${BRONZE}" ${s(8)}/>
    <ellipse cx="220" cy="-736" rx="74" ry="52" fill="${BRONZE}" ${s(8)}/>`;
}

function goliasArm(side, pose) {
  const k = side; // -1 esquerda, 1 direita
  if (pose === 'fists') {
    return `
      <path d="M${k * 230} -720 Q ${k * 330} -620 ${k * 300} -480" fill="none" stroke="${OL}" stroke-width="96" stroke-linecap="round"/>
      <path d="M${k * 230} -720 Q ${k * 330} -620 ${k * 300} -480" fill="none" stroke="${SKIN_G}" stroke-width="80" stroke-linecap="round"/>
      <rect x="${k * 300 - 50}" y="-560" width="100" height="40" rx="12" fill="${BRONZE_D}" ${s(6)}/>
      <circle cx="${k * 300}" cy="-450" r="62" fill="${SKIN_G}" ${s(8)}/>
      <path d="M${k * 300 - 30} -480 q 0 30 ${k * 0} 50 M${k * 300} -488 q 0 30 0 56 M${k * 300 + 30} -480 q 0 30 0 50" fill="none" ${s(5)}/>`;
  }
  // 'up' - braços erguidos (tonto)
  return `
      <path d="M${k * 230} -720 Q ${k * 340} -800 ${k * 330} -940" fill="none" stroke="${OL}" stroke-width="96" stroke-linecap="round"/>
      <path d="M${k * 230} -720 Q ${k * 340} -800 ${k * 330} -940" fill="none" stroke="${SKIN_G}" stroke-width="80" stroke-linecap="round"/>
      <circle cx="${k * 330}" cy="-972" r="58" fill="${SKIN_G}" ${s(8)}/>`;
}

function goliasStanding(x, y, sc = 1, mood = 'grumpy') {
  const legs = `
    <rect x="-150" y="-330" width="104" height="300" rx="40" fill="${SKIN_G}" ${s(8)}/>
    <rect x="46" y="-330" width="104" height="300" rx="40" fill="${SKIN_G}" ${s(8)}/>
    <path d="M-150 -160 L -46 -180 M-150 -100 L -46 -120 M46 -180 L 150 -160 M46 -120 L 150 -100" stroke="#7A4A16" stroke-width="14" stroke-linecap="round"/>
    <path d="M-200 0 Q -210 -60 -100 -60 Q -20 -60 -20 0 Z" fill="#7A4A16" ${s(8)}/>
    <path d="M20 0 Q 20 -60 100 -60 Q 210 -60 200 0 Z" fill="#7A4A16" ${s(8)}/>`;
  const skirt = [...Array(7)].map((_, i) => {
    const sx = -210 + i * 60;
    return `<rect x="${sx}" y="-430" width="56" height="130" rx="14" fill="${BRONZE}" ${s(6)}/>`;
  }).join('');
  return `<g transform="translate(${x},${y}) scale(${sc})">
    ${legs}${skirt}${goliasArm(-1, 'fists')}${goliasArm(1, 'fists')}${goliasTorso()}
    <rect x="-70" y="-790" width="140" height="70" fill="${SKIN_G}" ${s(7)}/>
    ${goliasHead(mood)}
  </g>`;
}

// Golias sentado no chão, de frente, com as solas dos pés pra câmera.
function goliasSitting(x, y, sc = 1) {
  return `<g transform="translate(${x},${y}) scale(${sc})">
    <g transform="translate(0,330)">
      ${goliasArm(-1, 'up')}${goliasArm(1, 'up')}
      ${goliasTorso()}
      <rect x="-70" y="-790" width="140" height="70" fill="${SKIN_G}" ${s(7)}/>
      <g transform="rotate(-8 0 -880)">${goliasHead('dizzy')}</g>
    </g>
    <!-- pernas pra frente -->
    <path d="M-200 -60 Q -260 40 -230 120" fill="none" stroke="${OL}" stroke-width="120" stroke-linecap="round"/>
    <path d="M-200 -60 Q -260 40 -230 120" fill="none" stroke="${SKIN_G}" stroke-width="104" stroke-linecap="round"/>
    <path d="M200 -60 Q 260 40 230 120" fill="none" stroke="${OL}" stroke-width="120" stroke-linecap="round"/>
    <path d="M200 -60 Q 260 40 230 120" fill="none" stroke="${SKIN_G}" stroke-width="104" stroke-linecap="round"/>
    <ellipse cx="-250" cy="150" rx="92" ry="120" fill="#7A4A16" ${s(8)}/>
    <ellipse cx="-250" cy="150" rx="64" ry="90" fill="#A26A34"/>
    <ellipse cx="250" cy="150" rx="92" ry="120" fill="#7A4A16" ${s(8)}/>
    <ellipse cx="250" cy="150" rx="64" ry="90" fill="#A26A34"/>
  </g>`;
}

function star(cx, cy, r, fill = '#FFE04A', rot = 0) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" ${s(r * 0.12)} transform="rotate(${rot} ${cx} ${cy})"/>`;
}

function burst(cx, cy, r, fill = '#FFE04A', spikes = 14) {
  const pts = [];
  for (let i = 0; i < spikes * 2; i++) {
    const a = (Math.PI / spikes) * i;
    const rr = i % 2 ? r * 0.72 : r;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * 0.8 * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" ${s(r * 0.04)}/>`;
}

// Texto de quadrinho: preenchimento + contorno grosso + sombra
function comic(text, x, y, size, { fill = '#FFE04A', rot = 0, anchor = 'middle', stroke = OL, shadow = true } = {}) {
  const sw = size * 0.16;
  const base = `font-family="Luckiest Guy" font-size="${size}" text-anchor="${anchor}" letter-spacing="${size * 0.02}"`;
  return `<g transform="translate(${x},${y}) rotate(${rot})">
    ${shadow ? `<text x="${size * 0.05}" y="${size * 0.07}" ${base} fill="${stroke}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round">${text}</text>` : ''}
    <text ${base} fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke">${text}</text>
  </g>`;
}

function shakeLines(x, y, len, n = 3, gap = 26, rot = 0) {
  return `<g transform="translate(${x},${y}) rotate(${rot})">${[...Array(n)].map((_, i) =>
    `<path d="M0 ${i * gap} q ${len / 4} -10 ${len / 2} 0 t ${len / 2} 0" fill="none" ${s(7)}/>`).join('')}</g>`;
}

function dust(x, y, sc = 1) {
  return `<g transform="translate(${x},${y}) scale(${sc})" fill="#F4DDB0" ${s(5)}>
    <circle cx="-60" cy="-20" r="30"/><circle cx="-20" cy="-40" r="38"/><circle cx="30" cy="-34" r="34"/><circle cx="70" cy="-14" r="26"/>
    </g>`;
}

if (typeof module !== 'undefined') module.exports = { hills, rock, pebble, davi, slingshot, sword, sheep, goliasStanding, goliasSitting, star, burst, comic, shakeLines, dust, OL };
