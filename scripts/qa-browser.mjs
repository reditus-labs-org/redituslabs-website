import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const SCREENSHOT_DIR = path.join('test-results', 'screenshots');
await fs.mkdir(SCREENSHOT_DIR, { recursive: true });

const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
};

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: 'reduce',
});

await context.route('http://reditus.test/**', async (route) => {
  const p = new URL(route.request().url()).pathname;
  let f = path.join(process.cwd(), 'dist', p === '/' ? 'index.html' : p);
  try {
    const stat = await fs.stat(f).catch(() => null);
    if (stat?.isDirectory()) {
      f = path.join(f, 'index.html');
    } else if (!stat && !path.extname(p)) {
      const cleanPath = p.replace(/^\/+|\/+$/g, '');
      const dirIndex = path.join(process.cwd(), 'dist', cleanPath, 'index.html');
      const exists = await fs.stat(dirIndex).catch(() => null);
      f = exists ? dirIndex : path.join(process.cwd(), 'dist', '404.html');
    }
    await route.fulfill({
      body: await fs.readFile(f),
      contentType: MIME_TYPES[path.extname(f)] || 'application/octet-stream',
    });
  } catch {
    await route.fulfill({ status: 404, body: 'Missing' });
  }
});

const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
const metrics = [];

await page.goto('http://reditus.test/', { waitUntil: 'networkidle' });
await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'current-desktop.png') });

for (const id of ['home', 'services', 'process', 'contact']) {
  await page.locator(`#${id}`).screenshot({ path: path.join(SCREENSHOT_DIR, `v4-${id}.png`) });
}

for (const width of [320, 375, 390, 768, 1024, 1440]) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto('http://reditus.test/', { waitUntil: 'networkidle' });
  const m = await page.evaluate(() => ({
    width: innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    headers: document.querySelectorAll('header').length,
    sections: document.querySelectorAll('main > section').length,
    capabilityLayout: (() => {
      const heading = document.querySelector('#services-heading');
      const stage = document.querySelector('.services-stage');
      const grid = document.querySelector('.services-grid');
      const cards = [...document.querySelectorAll('.services-grid > .service-item')];
      const rectangles = cards.map((card) => card.getBoundingClientRect());
      const overlaps = rectangles.some((a, index) =>
        rectangles.slice(index + 1).some(
          (b) =>
            a.left < b.right - 1 &&
            a.right > b.left + 1 &&
            a.top < b.bottom - 1 &&
            a.bottom > b.top + 1,
        ),
      );
      return {
        cardCount: cards.length,
        headingFits: Boolean(heading && heading.scrollWidth <= heading.clientWidth + 1),
        countIsSibling: Boolean(heading?.parentElement?.querySelector('.services-count')),
        gridDisplay: grid ? getComputedStyle(grid).display : '',
        stageOverflow: stage ? getComputedStyle(stage).overflowY : '',
        stageMinHeight: stage ? getComputedStyle(stage).minHeight : '',
        gridHeight: grid?.getBoundingClientRect().height ?? 0,
        firstCardBelowHeading: Boolean(
          heading &&
            rectangles[0] &&
            rectangles[0].top >= heading.getBoundingClientRect().bottom,
        ),
        overlaps,
      };
    })(),
  }));
  metrics.push(m);
  assert(m.scrollWidth <= width, `overflow ${width}`);
  assert.equal(m.headers, 1);
  assert.equal(m.sections, 4);
  assert.equal(m.capabilityLayout.cardCount, 7, `all capability cards render at ${width}px`);
  assert(m.capabilityLayout.headingFits, `capabilities headline fits at ${width}px`);
  assert(m.capabilityLayout.countIsSibling, `capabilities count is separate at ${width}px`);
  assert.equal(m.capabilityLayout.gridDisplay, 'grid', `capabilities use grid at ${width}px`);
  assert.equal(m.capabilityLayout.stageOverflow, 'visible', `capabilities are not clipped at ${width}px`);
  assert.equal(m.capabilityLayout.stageMinHeight, '0px', `capabilities grow with content at ${width}px`);
  assert(m.capabilityLayout.gridHeight > 0, `capability cards have visible height at ${width}px`);
  assert(m.capabilityLayout.firstCardBelowHeading, `cards follow the heading in document flow at ${width}px`);
  assert.equal(m.capabilityLayout.overlaps, false, `capability cards do not overlap at ${width}px`);

  if (width === 375) {
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'current-mobile.png') });
    await page.evaluate(() => window.scrollTo(0, 120));
    await page.waitForTimeout(250);
    await page.locator('#menu-toggle').click();
    assert.equal(await page.locator('#menu-toggle').getAttribute('aria-expanded'), 'true');
    await page.locator('#main-nav a[href="/#process"]').click();
    assert.equal(await page.locator('#menu-toggle').getAttribute('aria-expanded'), 'false');
    await page.locator('#process').screenshot({ path: path.join(SCREENSHOT_DIR, 'v4-process-mobile.png') });
  }
}

await page.setViewportSize({ width: 1440, height: 900 });
await page.emulateMedia({ reducedMotion: 'no-preference' });
await page.goto('http://reditus.test/', { waitUntil: 'networkidle' });
await page.waitForTimeout(1400);

const before = await page.locator('.mountain-front').evaluate((e) => getComputedStyle(e).transform);
await page.mouse.wheel(0, 450);
await page.waitForTimeout(1600);
const after = await page.locator('.mountain-front').evaluate((e) => getComputedStyle(e).transform);
assert.notEqual(before, after, 'Mountain subject responds to scroll');
await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'v4-hero-motion.png') });

const processY = await page.locator('#process').evaluate((e) => e.getBoundingClientRect().top + window.scrollY);
await page.evaluate((y) => window.scrollTo(0, y + 500), processY);
await page.waitForTimeout(1700);
await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'v4-process-motion.png') });

const stage = await page.locator('.process-stage').getAttribute('data-active-stage');
assert(stage, 'Process stage progresses');

const marker = await page.locator('.journey-marker').evaluate((e) => ({
  transform: e.getAttribute('transform'),
  box: e.getBoundingClientRect().toJSON(),
}));
assert(marker.transform, 'Marker follows path');
assert.equal(await page.locator('.pin-spacer').count(), 2, 'Hero and Process pin on desktop');

await page.locator('#open-inquiry-btn').click();
await page.locator('#project-form [name="name"]').fill('Preview reviewer');
await page.locator('#project-form [name="email"]').fill('invalid');
assert.equal(await page.locator('#project-form').evaluate((e) => e.checkValidity()), false);
await page.locator('#project-form [name="email"]').fill('review@example.com');
await page.locator('#project-form [name="message"]').fill('A digital product project.');
assert.equal(await page.locator('#project-form').evaluate((e) => e.checkValidity()), true);
await page.locator('.contact-modal-close').first().click();

for (const routePath of ['/about', '/blog', '/case-studies', '/projects/saas', '/privacy', '/terms', '/nonexistent-route']) {
  await page.goto(`http://reditus.test${routePath}`, { waitUntil: 'networkidle' });
  await page.locator('main').waitFor({ state: 'visible' });
  const textLen = await page.evaluate(() => document.body.innerText.trim().length);
  assert(textLen > 50, `Subpage ${routePath} renders content`);
}

await page.goto('http://reditus.test/blog', { waitUntil: 'networkidle' });
assert.equal(await page.locator('.journal-card').count(), 11, 'Blog lists articles without repeating its feature');
await page.getByRole('button', { name: 'Engineering' }).click();
assert.equal(await page.locator('.journal-card').count(), 4, 'Blog topic filter returns matching articles');
await page.locator('.journal-card h3 a').first().click();
await page.locator('.journal-prose').waitFor({ state: 'visible' });
assert(await page.locator('.journal-article-heading h1').isVisible(), 'Blog article opens on its own route');
await page.locator('.journal-back-link').click();

await page.emulateMedia({ reducedMotion: 'reduce' });
await page.goto('http://reditus.test/case-studies', { waitUntil: 'networkidle' });
assert.equal(await page.locator('.cs-col').count(), 10, 'All case studies render with reduced motion');
assert.equal(
  await page.locator('.cs-viewport').evaluate((element) => getComputedStyle(element).overflowY),
  'visible',
  'Reduced-motion case studies are not clipped by the horizontal viewport',
);
await page.locator('.cs-slant-arrow').first().click();
await page.locator('.cs-detail-title').waitFor({ state: 'visible' });

assert.equal(errors.length, 0, errors.join(';'));

const result = {
  errors,
  metrics,
  mountainMotion: { before, after },
  menu: true,
  processStage: stage,
  marker,
  pins: 2,
  formValidation: true,
  subpages: true,
};
await fs.writeFile(path.join('test-results', 'validation-results.json'), JSON.stringify(result, null, 2));
console.log(JSON.stringify({ ...result, mountainMotion: true }));
await browser.close();
