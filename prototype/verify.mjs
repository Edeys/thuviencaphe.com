import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const directory = dirname(fileURLToPath(import.meta.url));
const website = resolve(process.argv[2] || 'F:/Khóa Học Cà Phê/web');
const require = createRequire(join(website, 'package.json'));
const { chromium } = require('playwright-core');
const browserPath = process.env.BROWSER_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const manifest = JSON.parse(await readFile(join(website, 'content-manifest/library.json'), 'utf8'));
const published = new Set(manifest.articles.filter(article => article.status === 'published').map(article => article.id));
const pageUrl = pathToFileURL(join(directory, 'index.html')).href;
const browser = await chromium.launch({ executablePath: browserPath, headless: true });
let checks = 0;

try {
  for (const width of [1280, 728, 390, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const variant of ['A', 'B', 'C']) {
      await page.goto(pageUrl + '?variant=' + variant);
      assert.equal(await page.locator('[data-variant="' + variant + '"]').getAttribute('aria-pressed'), 'true');
      const publicData = await page.locator('#library-data').evaluate(node => JSON.parse(node.textContent));
      assert.equal(publicData.categories.length, 6);
      assert.equal(publicData.articles.length, 18);
      assert(publicData.articles.every(article => published.has(article.id)));
      assert(publicData.articles.every(article => article.sources.every(source => !('localPath' in source))));
      const bounds = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        controls: document.querySelector('.prototype-switch').getBoundingClientRect().toJSON(),
      }));
      assert(bounds.overflow <= 1, 'Page overflows at ' + width + 'px, variant ' + variant);
      assert(bounds.controls.left >= 0 && bounds.controls.right <= width, 'Switcher overflows at ' + width + 'px');
      await page.locator('[data-action="category"][data-id="so-che"]').first().click();
      await page.locator('[data-action="article"][data-id="so-che-thu-hoach"]').first().click();
      assert(await page.locator('.article-body').isVisible());
      assert(await page.locator('.source-box').isVisible());
      const originalTitle = await page.locator('.detail h1').innerText();
      await page.locator('[data-variant="' + (variant === 'C' ? 'A' : 'C') + '"]').click();
      assert.equal(await page.locator('.detail h1').innerText(), originalTitle);
      const search = page.locator('[data-search]');
      await search.fill('len men');
      assert(await page.locator('.search-result').count() > 0, 'Accent-insensitive search returned no results');
      const selectedBeforeArrow = await page.locator('[data-variant][aria-pressed="true"]').getAttribute('data-variant');
      await search.press('ArrowRight');
      assert.equal(await page.locator('[data-variant][aria-pressed="true"]').getAttribute('data-variant'), selectedBeforeArrow);
      await page.locator('.search-result').first().click();
      assert(await page.locator('.article-body').isVisible());
      assert.deepEqual(errors, [], 'JavaScript errors in variant ' + variant);
      checks++;
    }
    if (width === 1280 || width === 390) {
      for (const variant of ['A', 'B', 'C']) {
        await page.goto(pageUrl + '?variant=' + variant);
        const screenshot = join(tmpdir(), 'thuvien-prototype-' + variant + '-' + width + '.png');
        await page.screenshot({ path: screenshot, fullPage: true });
        console.log('Screenshot ' + variant + ': ' + screenshot);
      }
    }
    await page.close();
  }
  console.log('PASS: ' + checks + '/12 viewport and variant combinations; navigation, search, state, source boundary, and layout.');
} finally {
  await browser.close();
}
