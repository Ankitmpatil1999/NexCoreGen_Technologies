import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const SCREENSHOT_DIR = path.resolve(process.cwd(), 'qa-screenshots');

const PAGES = [
  { id: 'home', path: '/', expectedH1: /Engineering Technology/i },
  { id: 'campusone', path: '/products/campusone', expectedH1: /One Platform/i },
  { id: 'fitcore', path: '/products/fitcore', expectedH1: /Run Your Gym/i },
  { id: 'admissionzen', path: '/products/admissionzen', expectedH1: /AdmissionZen/i },
  { id: 'privacy', path: '/privacy-policy', expectedH1: /Privacy Policy/i },
  { id: 'terms', path: '/terms-and-conditions', expectedH1: /Terms/i },
  { id: 'notfound', path: '/non-existent-qa-route', expectedH1: /We couldn't find that page/i },
];

const VIEWPORTS = [
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 414, height: 896 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

test.beforeAll(() => {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
});

for (const pageDef of PAGES) {
  test.describe(`Responsive QA: ${pageDef.id} (${pageDef.path})`, () => {
    for (const vp of VIEWPORTS) {
      test(`${pageDef.id} @ ${vp.width}px`, async ({ page }) => {
        const consoleErrors: string[] = [];
        const pageErrors: string[] = [];
        const failedRequests: string[] = [];

        page.on('console', (msg) => {
          if (msg.type() === 'error') {
            consoleErrors.push(msg.text());
          }
        });
        page.on('pageerror', (err) => {
          pageErrors.push(err.message);
        });
        page.on('requestfailed', (req) => {
          const url = req.url();
          const errText = req.failure()?.errorText || 'failed';
          // Ignore standard Chromium byte-range abort on <video preload="metadata">
          if (url.endsWith('.mp4') && errText === 'net::ERR_ABORTED') return;
          if (url.startsWith('http://127.0.0.1:4173')) {
            failedRequests.push(`${req.method()} ${url} (${errText})`);
          }
        });

        await page.setViewportSize(vp);
        await page.goto(pageDef.path, { waitUntil: 'networkidle' });

        // Confirm main heading rendered
        const h1 = page.locator('h1').first();
        await expect(h1).toBeVisible();
        await expect(h1).toContainText(pageDef.expectedH1);

        // Wait for scroll-reveal safety timer & transitions so full-page screenshot shows every section
        await page.waitForTimeout(1050);

        // Check zero horizontal overflow
        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));
        expect(
          overflow.scrollWidth,
          `Horizontal overflow on ${pageDef.path} at ${vp.width}px (scrollWidth=${overflow.scrollWidth}, clientWidth=${overflow.clientWidth})`
        ).toBeLessThanOrEqual(overflow.clientWidth + 1);

        // Verify all in-viewport & eager images loaded cleanly (below-the-fold lazy images defer by design)
        const brokenImages = await page.evaluate(() => {
          const imgs = Array.from(document.querySelectorAll('img'));
          return imgs
            .filter((img) => {
              const rect = img.getBoundingClientRect();
              if (rect.width <= 0 || rect.height <= 0) return false;
              if (img.loading === 'lazy' && rect.top > window.innerHeight * 1.25) return false;
              return !img.complete || img.naturalWidth === 0;
            })
            .map((img) => img.getAttribute('src') || 'unknown');
        });
        expect(brokenImages, `Broken images on ${pageDef.path} at ${vp.width}px`).toEqual([]);

        // Capture full-page screenshot for visual inspection
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, `${pageDef.id}-${vp.width}.png`),
          fullPage: true,
        });

        expect(pageErrors, `Page errors on ${pageDef.path} @ ${vp.width}px`).toEqual([]);
        expect(consoleErrors, `Console errors on ${pageDef.path} @ ${vp.width}px`).toEqual([]);
        expect(failedRequests, `Failed local requests on ${pageDef.path} @ ${vp.width}px`).toEqual([]);
      });
    }
  });
}
