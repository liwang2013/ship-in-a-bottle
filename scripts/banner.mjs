// Builds the animated README banner from the images in screenshots/.
//
//   npm i --no-save puppeteer-core
//   node scripts/banner.mjs
//
// Needs a local Chrome (CHROME_PATH to override) and img2webp (brew install webp).
// Writes banner-<lang>.webp (animated) and banner-<lang>-still.webp (reduced motion).
import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import puppeteer from 'puppeteer-core';

const shots = fileURLToPath(new URL('../screenshots/', import.meta.url));
const chrome = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const HOLD = 1900;            // ms each ship stays on screen
const FADE = [0.3, 0.7];      // crossfade steps between two ships
const FADE_MS = 80;

// Same order as the gallery.
const MODELS = [
  ['claude-opus-5.6', 'Claude Opus 5.6'], ['claude-sonnet-5.6', 'Claude Sonnet 5.6'],
  ['gpt-6.3-astra', 'GPT 6.3 Astra'], ['gpt-6.2-sol', 'GPT 6.2 Sol'],
  ['gemini-helium', 'Gemini Helium'], ['gemini-4-neon', 'Gemini 4 Neon'],
  ['deepseek-v4.1-flash-1214', 'DeepSeek V4.1 Flash'], ['muse-spark-1.3', 'Muse Spark 1.3'],
  ['muse-ember-1.1', 'Muse Ember 1.1'], ['grok-bot', 'Grok Bot'],
];
const WEATHERS = ['tempest', 'sunny', 'night'];
const TEXT = {
  en: { title: 'Voxel Ship<br>in a Bottle', line: 'One prompt, ten AI models.<br>Play with every ship live.', cta: 'Open live gallery', tempest: 'Tempest', sunny: 'Sunny', night: 'Night' },
  zh: { title: '体素瓶中船', line: '同一段提示词，十个 AI 模型。<br>每艘船都能在线玩。', cta: '打开在线画廊', tempest: '暴风雨', sunny: '晴天', night: '月夜' },
};

const image = async file => `data:image/webp;base64,${(await readFile(join(shots, file))).toString('base64')}`;
const slides = await Promise.all(MODELS.map(async ([id, name], i) => {
  const weather = WEATHERS[i % WEATHERS.length];
  return { name, weather, src: await image(`${id}-${weather}.webp`) };
}));

const page = t => `<!doctype html><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
body{width:1280px;height:724px;background:transparent;font-family:system-ui,-apple-system,"PingFang SC",sans-serif;color:#eaf1ec}
#win{position:relative;width:1280px;height:724px;border-radius:16px;overflow:hidden;background:#0b1f26}
#bar{height:56px;background:#17323b;display:flex;align-items:center;gap:10px;padding:0 20px}
#bar i{width:14px;height:14px;border-radius:50%;background:#48656d}
#url{flex:1;margin:0 104px 0 40px;height:36px;border-radius:18px;background:#0b1f26;text-align:center;font-size:19px;line-height:36px;color:#c9d8d6}
#main{display:flex;height:550px}
#copy{width:400px;padding:0 30px;display:flex;flex-direction:column;justify-content:center}
h1{font:500 54px/1.08 "Iowan Old Style",Palatino,"Songti SC",Georgia,serif;color:#f8efd8;white-space:nowrap}
p{font-size:23px;line-height:1.45;margin:20px 0 34px;color:#c0d0ce}
#cta{display:flex;align-items:center;justify-content:center;gap:13px;height:78px;border-radius:12px;background:#e0b061;color:#1c1204;font-size:31px;font-weight:700;white-space:nowrap;box-shadow:0 5px 0 #8f6726}
#view{position:relative;width:880px;height:550px}
#view img{position:absolute;inset:0;width:880px;height:550px}
#tag{position:absolute;right:18px;bottom:18px;padding:9px 18px;border-radius:10px;background:rgba(4,14,18,.86);font-size:24px;font-weight:600}
#tag span{color:#e0b061;font-weight:500;margin-left:10px}
#strip{height:118px;display:flex;align-items:center;justify-content:space-between;padding:0 24px}
#strip img{width:114px;height:71px;border-radius:6px;opacity:.6}
#strip img.on{opacity:1;outline:4px solid #e0b061;outline-offset:2px}
</style><div id="win">
<div id="bar"><i></i><i></i><i></i><div id="url">liwang2013.github.io/ship-in-a-bottle</div></div>
<div id="main"><div id="copy"><h1>${t.title}</h1><p>${t.line}</p>
<div id="cta"><svg width="24" height="28" viewBox="0 0 24 28"><path d="M2 1.5v25L23 14z" fill="currentColor"/></svg>${t.cta}</div></div>
<div id="view"><img id="a"><img id="b"><div id="tag"></div></div></div>
<div id="strip">${slides.map(s => `<img src="${s.src}">`).join('')}</div></div>`;

const work = await mkdtemp(join(tmpdir(), 'ship-banner-'));
try {
  await Promise.all(Object.entries(TEXT).map(async ([lang, t]) => {
    const browser = await puppeteer.launch({ executablePath: chrome });
    const frames = [];
    try {
      const tab = await browser.newPage();
      await tab.setViewport({ width: 1280, height: 724 });
      await tab.setContent(page(t));
      // Show ship `i` with ship `i + 1` faded in on top by `mix`.
      const shoot = async (i, mix, ms) => {
        const next = (i + 1) % slides.length;
        const label = slides[mix >= 0.5 ? next : i];
        await tab.evaluate(async (from, to, mix, on, name, weather) => {
          const [a, b] = [document.querySelector('#a'), document.querySelector('#b')];
          a.src = from; b.src = to; b.style.opacity = mix;
          document.querySelector('#tag').innerHTML = `${name}<span>${weather}</span>`;
          const thumbs = [...document.querySelectorAll('#strip img')];
          thumbs.forEach((el, n) => el.classList.toggle('on', n === on));
          await Promise.all([a, b, ...thumbs].map(el => el.decode()));
        }, slides[i].src, slides[next].src, mix, slides.indexOf(label), label.name, t[label.weather]);
        const file = join(work, `${lang}-${String(frames.length).padStart(2, '0')}.png`);
        await writeFile(file, await tab.screenshot({ omitBackground: true }));
        frames.push({ file, ms });
      };
      for (let i = 0; i < slides.length; i++) {
        await shoot(i, 0, HOLD);
        for (const mix of FADE) await shoot(i, mix, FADE_MS);
      }
    } finally {
      await browser.close();
    }
    const encode = (list, out) => promisify(execFile)('img2webp', [
      '-loop', '0', '-sharp_yuv',
      ...list.flatMap(f => ['-lossy', '-m', '4', '-q', f.ms === HOLD ? '74' : '40', '-d', String(f.ms), f.file]),
      '-o', join(shots, out),
    ]);
    await encode(frames, `banner-${lang}.webp`);
    await encode(frames.slice(0, 1), `banner-${lang}-still.webp`);
    console.log(`banner-${lang}: ${frames.length} frames`);
  }));
} finally {
  await rm(work, { recursive: true, force: true });
}
