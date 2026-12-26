// Re-creates the gallery screenshots in screenshots/.
//
//   npm i puppeteer-core
//   node scripts/screenshot.mjs              # every model, plus the hero and social card
//   node scripts/screenshot.mjs gemini       # only files matching "gemini"
//   node scripts/screenshot.mjs grok night   # one model, one weather
//   node scripts/screenshot.mjs hero         # only the landing page still and social card
//
// Needs a local Chrome. Set CHROME_PATH if it is not in the macOS default location.
import { createServer } from 'node:http';
import { mkdir, readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const root = fileURLToPath(new URL('..', import.meta.url));
const chrome = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const WEATHERS = ['sunny', 'night', 'tempest'];

// Each page has its own weather buttons. Most use data-weather.
const byAttr = attr => w => `[${attr}="${w}"]`;
const models = {
  'claude-opus-5.6': w => `input[name="weather"][value="${w}"]`,
  'claude-sonnet-5.6': byAttr('data-w'),
  'gpt-6.3-astra': w => `nav button:nth-of-type(${WEATHERS.indexOf(w) + 1})`,
  'gpt-6.2-sol': w => `nav button:nth-of-type(${WEATHERS.indexOf(w) + 1})`,
  'gemini-helium': byAttr('data-weather'),
  'gemini-4-neon': byAttr('data-weather'),
  'deepseek-v4.1-flash-1214': byAttr('data-weather'),
  'muse-spark-1.3': byAttr('data-weather'),
  'muse-ember-1.1': byAttr('data-weather'),
  'grok-bot': byAttr('data-weather'),
};

const types = { '.html': 'text/html; charset=utf-8', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try {
    const body = await readFile(join(root, path));
    res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;
const out = file => join(root, 'screenshots', file);
await mkdir(out(''), { recursive: true });

// Headless Chrome with a real GPU occasionally drops mid-run, so every shot gets
// its own browser and a few attempts.
async function withPage(label, size, run) {
  for (let attempt = 1; ; attempt++) {
    let browser;
    try {
      browser = await puppeteer.launch({
        executablePath: chrome,
        args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars', '--mute-audio'],
      });
      const page = await browser.newPage();
      await page.setViewport(size);
      await run(page);
      return;
    } catch (e) {
      console.log(`${label} attempt ${attempt} failed: ${e.message.split('\n')[0]}`);
      if (attempt === 3) throw e;
    } finally {
      await browser?.close().catch(() => {});
    }
  }
}

const [only, onlyWeather] = process.argv.slice(2);
for (const [name, selector] of Object.entries(models)) {
  if (only && !name.includes(only)) continue;
  for (const weather of WEATHERS) {
    if (onlyWeather && weather !== onlyWeather) continue;
    await withPage(`${name}-${weather}`, { width: 1600, height: 1000 }, async page => {
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(`${base}/${name}.html`, { waitUntil: 'load', timeout: 90_000 });
      await sleep(8000); // loading screen
      await page.evaluate(s => document.querySelector(s).click(), selector(weather));
      const voxels = await page.evaluate(() => document.body.innerText.match(/([\d,]+)\s*voxels|voxels\s*([\d,]+)/i)?.[0]);
      await page.keyboard.press('h'); // every page hides its interface with H
      await sleep(9000); // weather transition
      await page.screenshot({ path: out(`${name}-${weather}.webp`), type: 'webp', quality: 84 });
      console.log(`${name}-${weather}`, '|', voxels ?? 'no voxel readout', '|', errors.length ? `errors: ${errors.slice(0, 3).join(' | ')}` : 'ok');
    });
  }
}

// Landing page: a still for browsers without WebGL2, and the social card used in the READMEs.
if (!only || only === 'hero') {
  const storm = async (page, css) => {
    await page.goto(`${base}/index.html?lang=en`, { waitUntil: 'load' });
    await page.addStyleTag({ content: css });
    await sleep(4000);
  };
  await withPage('hero-tempest', { width: 1600, height: 1000 }, async page => {
    await storm(page, 'nav, #copy, #shade { display: none !important }');
    await page.screenshot({ path: out('hero-tempest.webp'), type: 'webp', quality: 82 });
    console.log('hero-tempest ok');
  });
  await withPage('social-preview', { width: 1280, height: 640, deviceScaleFactor: 1.5 }, async page => {
    await storm(page, 'nav, #copy .row, #hint { display: none !important } #copy h1 { font-size: 104px } #copy .lede { font-size: 23px; margin-bottom: 0; max-width: 24em }');
    await page.evaluate(() => { document.querySelector('.lede').textContent = 'One prompt. Ten AI models. Ten storms under glass.'; });
    await page.mouse.click(560, 60); // lightning
    await sleep(60);
    await page.screenshot({ path: out('social-preview.jpg'), type: 'jpeg', quality: 86 });
    console.log('social-preview ok');
  });
}

server.close();
