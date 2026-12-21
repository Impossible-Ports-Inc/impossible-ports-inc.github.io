// Renders the top of every built page to dist/og/, for link previews on social media.
// Uses the installed Google Chrome, or the browser in CHROME_PATH.
import { createReadStream, existsSync } from 'node:fs';
import { mkdir, readdir } from 'node:fs/promises';
import { createServer } from 'node:http';
import { dirname, extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';

const DIST = 'dist';
const SIZE = { width: 1200, height: 630 };
const PARALLEL = 4;
const TYPES = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.gif': 'image/gif',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.woff': 'font/woff',
};

const server = createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  const file = join(DIST, normalize(path), path.endsWith('/') ? 'index.html' : '');
  if (!existsSync(file)) return response.writeHead(404).end();
  response.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(response);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

const pages = (await readdir(DIST, { recursive: true }))
  .filter((file) => file === 'index.html' || file.endsWith('/index.html'))
  .map((file) => `/${file.slice(0, -'index.html'.length)}`);
const total = pages.length;

const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' },
);
try {
  const context = await browser.newContext({ viewport: SIZE, reducedMotion: 'reduce' });
  const worker = async () => {
    const tab = await context.newPage();
    for (let path; (path = pages.pop()); ) {
      const response = await tab.goto(origin + path, { waitUntil: 'networkidle' });
      if (!response.ok()) throw new Error(`${path}: ${response.status()}`);
      await tab.evaluate(() => document.fonts.ready);
      // Same naming as in src/layouts/Base.astro.
      const file = join(DIST, 'og', `${path === '/' ? 'home' : path.slice(1, -1)}.jpg`);
      await mkdir(dirname(file), { recursive: true });
      await tab.screenshot({ path: file, type: 'jpeg', quality: 85 });
    }
  };
  await Promise.all(Array.from({ length: PARALLEL }, worker));
} finally {
  await browser.close();
  server.close();
}
console.log(`Rendered ${total} link previews.`);
