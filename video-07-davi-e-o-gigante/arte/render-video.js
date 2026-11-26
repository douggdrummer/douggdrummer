// Renderiza um Short em MP4 (1080x1920, 30 fps).
// Uso: node arte/render-video.js <1|2|3> [--stills 0.5,3,10]
const path = require('path');
const fs = require('fs');
const { spawn, execFileSync } = require('child_process');
const { chromium } = require('playwright');
const SHORTS = require('./shorts.js');
const A = require('./anim.js');

const n = process.argv[2];
const short = SHORTS[n];
const stillsArg = process.argv.indexOf('--stills');
const stills = stillsArg > 0 ? process.argv[stillsArg + 1].split(',').map(Number) : null;
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'videos');
fs.mkdirSync(OUT, { recursive: true });
const FPS = 30, W = 1080, H = 1920;

function parseSrt(file) {
  const txt = fs.readFileSync(file, 'utf8').replace(/\r/g, '');
  const toS = (s) => { const [h, m, r] = s.split(':'); const [sec, ms] = r.split(','); return +h * 3600 + +m * 60 + +sec + +ms / 1000; };
  return txt.trim().split(/\n\n+/).map((b) => {
    const lines = b.split('\n');
    const [a, z] = lines[1].split(' --> ');
    return { a: toS(a), b: toS(z), text: lines.slice(2).join('\n') };
  });
}
// legendas só com as falas (sons e contagem já aparecem como desenho)
const caps = parseSrt(path.join(ROOT, 'shorts', short.srt))
  .map((c) => ({ ...c, text: c.text.split('\n').filter((l) => !l.startsWith('[')).join('\n').replace(/^\[.*?\]\s*/, '') }))
  .filter((c) => c.text && !/^3\.\.\./.test(c.text));

function frameSvg(t) {
  const cap = caps.find((c) => t >= c.a && t < c.b);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${short.frame(t)}${cap ? A.caption(cap.text) : ''}</svg>`;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Luckiest+Guy&family=Baloo+2:wght@800&display=swap" rel="stylesheet">
<style>html,body{margin:0;background:#000;overflow:hidden}svg{display:block}</style></head>
<body><div id="r"><span style="font-family:'Luckiest Guy'">a</span><span style="font-family:'Baloo 2';font-weight:800">a</span></div></body></html>`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const draw = (svg) => page.evaluate((s) => { document.getElementById('r').innerHTML = s; }, svg);

  if (stills) {
    for (const t of stills) {
      await draw(frameSvg(t));
      await page.screenshot({ path: path.join(OUT, `still-${n}-${t}.png`) });
    }
    await browser.close();
    return;
  }

  // áudio
  const wav = path.join(OUT, `short-${n}-audio.wav`);
  const ev = path.join(OUT, `short-${n}-sfx.json`);
  fs.writeFileSync(ev, JSON.stringify({ dur: short.dur, sfx: short.sfx }));
  execFileSync('python3', [path.join(__dirname, 'audio.py'), ev, wav], { stdio: 'inherit' });

  const mp4 = path.join(OUT, `short-${n}.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-i', wav, '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k',
    '-shortest', '-movflags', '+faststart', mp4], { stdio: ['pipe', 'inherit', 'inherit'] });
  const total = Math.round(short.dur * FPS);
  for (let i = 0; i < total; i++) {
    await draw(frameSvg(i / FPS));
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (i % 150 === 0) console.log(`short ${n}: ${i}/${total}`);
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  fs.unlinkSync(ev); fs.unlinkSync(wav);
  await browser.close();
  console.log('ok', mp4);
})();
