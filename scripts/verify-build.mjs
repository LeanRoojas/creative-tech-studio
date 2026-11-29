import { spawn } from 'node:child_process';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const child = spawn(process.execPath, ['node_modules/astro/bin/astro.mjs', 'preview', '--host', '127.0.0.1', '--port', '4329'], { env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' }, stdio: ['ignore', 'pipe', 'pipe'] });
let logs = '';
child.stdout.on('data', b => logs += b);
child.stderr.on('data', b => logs += b);
try {
  let ready = false;
  for (let i = 0; i < 50; i++) {
    try { if ((await fetch('http://127.0.0.1:4329/')).ok) { ready = true; break; } } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  assert(ready, 'Preview readiness: ' + logs);
  for (const [path, lang] of [['/', 'es'], ['/en/', 'en']]) {
    const response = await fetch('http://127.0.0.1:4329' + path);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert(html.includes('lang="' + lang + '"'));
    assert(html.includes('noindex, nofollow'));
    assert(!html.includes('<script'));
    for (const href of ['/', '/en/', '#main']) assert(html.includes('href="' + href + '"'));
    assert(html.includes('id="main"'));
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, 'One page heading');
    assert(html.includes('<header') && html.includes('<footer'));
    assert(!html.includes('Development baseline') && !html.includes('Base de desarrollo'));
    for (const href of [...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(match => match[1])) {
      if (href.startsWith('#')) assert(html.includes('id="' + href.slice(1) + '"'), 'Anchor target: ' + href);
      else {
        assert(href.startsWith('/') && !href.startsWith('//'), 'Local navigation only');
        assert.equal((await fetch('http://127.0.0.1:4329' + href)).status, 200);
      }
    }
    assert(!/href="#(contact|work)"/.test(html), 'Deferred hero CTAs must stay hidden');
    const images = [...html.matchAll(/<img\b[^>]*>/g)].map(match => match[0]);
    assert.equal(images.length, 1, 'One editorial hero image');
    for (const attribute of ['width="1080"', 'height="1350"', 'loading="eager"', 'fetchpriority="high"']) assert(images[0].includes(attribute));
    const imagePaths = new Set([...html.matchAll(/(?:src|srcset)="([^"]+)"/g)].flatMap(match => match[1].split(',').map(entry => entry.trim().split(/\s+/)[0])));
    assert([...imagePaths].some(path => path.endsWith('.webp')) && [...imagePaths].some(path => path.endsWith('.jpg')));
    for (const imagePath of imagePaths) {
      assert(imagePath.startsWith('/_astro/'), 'Hero images must be local');
      assert.equal((await fetch('http://127.0.0.1:4329' + imagePath)).status, 200);
    }
    assert(!/href="[^"]*(lab|journal|solutions)/i.test(html));
    const resources = [...html.matchAll(/href="(\/_astro\/[^\"]+\.css)"/g)];
    assert(resources.length > 0);
    for (const match of resources) {
      const cssResponse = await fetch('http://127.0.0.1:4329' + match[1]);
      assert.equal(cssResponse.status, 200);
      const css = await cssResponse.text();
      assert(css.includes('Playfair Display') && css.includes('Inter'));
      assert(css.includes('.text-small'), 'Tailwind typography utility');
      const fonts = [...css.matchAll(/url\(([^)]+\.woff2)\)/g)];
      assert(fonts.length >= 3, 'Inter normal, Playfair normal and real italic');
      for (const font of fonts) {
        const url = new URL(font[1].replaceAll('"', ''), 'http://127.0.0.1:4329' + match[1]);
        assert.equal((await fetch(url)).status, 200);
      }
    }
    console.log('PASS HTTP 200 ' + path + ': lang=' + lang + ', navigation, noindex, Tailwind CSS, fonts, no client JS');
  }
  for (const path of ['/lab/', '/en/lab/', '/journal/', '/solutions/', '/dev/design-system/']) assert.equal((await fetch('http://127.0.0.1:4329' + path)).status, 404);
  assert(!fs.existsSync('dist/dev'), 'Development routes must not be emitted');
  for (const htmlPath of ['dist/index.html', 'dist/en/index.html']) {
    assert(!fs.readFileSync(htmlPath, 'utf8').includes('/dev/design-system'), 'No public playground navigation');
  }
  console.log('PASS excluded routes: HTTP 404');
  const css = fs.readFileSync('src/styles/global.css', 'utf8');
  for (const token of ['#F5F1E8', '#CBC3B3', '#48594C', '#C17C5D', '#202522']) assert(css.includes(token));
  assert(fs.readFileSync('src/config/site.ts', 'utf8').includes('enabled: false'));
  console.log('PASS exact tokens and Lab disabled');
} finally {
  child.kill();
  if (child.exitCode === null) await new Promise(resolve => child.once('exit', resolve));
  console.log('PASS preview stopped');
}
