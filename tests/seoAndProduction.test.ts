import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  NOINDEX_ROBOTS,
  ROUTE_SEO_MAP,
  SITE_ORIGIN,
  getRouteSeo,
  getRouteStructuredData,
} from '../src/config/seo.ts';
import { ROUTES } from '../src/config/site.ts';

const ROOT = process.cwd();

test('all 6 public routes have unique titles, descriptions, canonical paths, and existing OG images', () => {
  const entries = Object.entries(ROUTE_SEO_MAP);
  assert.equal(entries.length, 6);

  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const canonicals = new Set<string>();

  for (const [, meta] of entries) {
    assert.ok(meta.title.length >= 20 && meta.title.length <= 90, `Title length check: ${meta.title}`);
    assert.ok(meta.description.length >= 60 && meta.description.length <= 210, `Desc length check: ${meta.description}`);
    titles.add(meta.title);
    descriptions.add(meta.description);
    canonicals.add(meta.canonicalPath);

    const ogFilePath = path.join(ROOT, 'public', meta.ogImagePath.replace(/^\/+/, ''));
    assert.ok(fs.existsSync(ogFilePath), `Missing local OG image: ${ogFilePath}`);
  }

  assert.equal(titles.size, 6, 'All 6 routes must have unique titles');
  assert.equal(descriptions.size, 6, 'All 6 routes must have unique descriptions');
  assert.equal(canonicals.size, 6, 'All 6 routes must have unique canonical paths');
});

test('unknown routes default to noindex, nofollow robots directive', () => {
  const unknown = getRouteSeo('/non-existent-path');
  assert.equal(unknown.robots, NOINDEX_ROBOTS);
});

test('structured data is valid JSON-LD with no fake reviews, ratings, or invented prices', () => {
  const homeSchemas = getRouteStructuredData(ROUTES.HOME);
  assert.ok(homeSchemas.some((s) => s['@type'] === 'Organization'));
  assert.ok(homeSchemas.some((s) => s['@type'] === 'WebSite'));

  const c1Schemas = getRouteStructuredData(ROUTES.CAMPUSONE);
  assert.ok(c1Schemas.some((s) => s['@type'] === 'SoftwareApplication'));
  assert.ok(c1Schemas.some((s) => s['@type'] === 'BreadcrumbList'));

  const fcSchemas = getRouteStructuredData(ROUTES.FITCORE);
  assert.ok(fcSchemas.some((s) => s['@type'] === 'SoftwareApplication'));
  assert.ok(fcSchemas.some((s) => s['@type'] === 'BreadcrumbList'));

  // AdmissionZen is an active client project, so it must NOT be advertised as a public SaaS SoftwareApplication
  const azSchemas = getRouteStructuredData(ROUTES.ADMISSIONZEN);
  assert.ok(azSchemas.some((s) => s['@type'] === 'BreadcrumbList'));
  assert.ok(!azSchemas.some((s) => s['@type'] === 'SoftwareApplication'));

  for (const route of Object.keys(ROUTE_SEO_MAP)) {
    const serialized = JSON.stringify(getRouteStructuredData(route));
    assert.ok(!serialized.includes('aggregateRating'), 'No fake aggregateRating allowed');
    assert.ok(!serialized.includes('reviewCount'), 'No fake reviewCount allowed');
  }
});

test('sitemap.xml and robots.txt list valid canonical public URLs and exclude API routes', () => {
  const sitemap = fs.readFileSync(path.join(ROOT, 'public', 'sitemap.xml'), 'utf8');
  const robots = fs.readFileSync(path.join(ROOT, 'public', 'robots.txt'), 'utf8');

  for (const meta of Object.values(ROUTE_SEO_MAP)) {
    const expectedLoc = `<loc>${SITE_ORIGIN}${meta.canonicalPath}</loc>`;
    assert.ok(sitemap.includes(expectedLoc), `sitemap.xml missing ${expectedLoc}`);
  }
  assert.ok(!sitemap.includes('/api/'), 'sitemap.xml must not include /api/');
  assert.ok(robots.includes('Disallow: /api/'), 'robots.txt must disallow /api/');
  assert.ok(robots.includes(`Sitemap: ${SITE_ORIGIN}/sitemap.xml`), 'robots.txt must reference sitemap.xml');
});

test('build-time prerendered dist HTML files contain route-specific metadata and JSON-LD', () => {
  for (const [routePath, meta] of Object.entries(ROUTE_SEO_MAP)) {
    const htmlPath =
      routePath === '/'
        ? path.join(ROOT, 'dist', 'index.html')
        : path.join(ROOT, 'dist', routePath.replace(/^\/+/, ''), 'index.html');

    assert.ok(fs.existsSync(htmlPath), `Prerendered HTML missing: ${htmlPath}`);
    const html = fs.readFileSync(htmlPath, 'utf8');
    assert.ok(html.includes(`<link rel="canonical" href="${SITE_ORIGIN}${meta.canonicalPath}"`), `Canonical mismatch in ${htmlPath}`);
    assert.ok(html.includes(`content="${SITE_ORIGIN}${meta.ogImagePath}"`), `OG image mismatch in ${htmlPath}`);
    assert.ok(html.includes('application/ld+json'), `Missing JSON-LD in ${htmlPath}`);
  }
});

test('vercel.json preserves strict security headers and API rewrite without unsafe-eval', () => {
  const vercelConfig = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  const rootHeaders = vercelConfig.headers.find((h: { source: string }) => h.source === '/(.*)')?.headers || [];
  const headerMap = new Map(rootHeaders.map((h: { key: string; value: string }) => [h.key, h.value]));

  const csp = String(headerMap.get('Content-Security-Policy') || '');
  assert.ok(csp.includes("default-src 'self'"));
  assert.ok(!csp.includes('unsafe-eval'), 'CSP must not allow unsafe-eval');
  assert.equal(headerMap.get('X-Content-Type-Options'), 'nosniff');
  assert.equal(headerMap.get('X-Frame-Options'), 'DENY');
  assert.ok(String(headerMap.get('Strict-Transport-Security') || '').includes('max-age='));
  assert.ok(
    vercelConfig.rewrites.some((r: { source: string; destination: string }) => r.source === '/api/(.*)' && r.destination === '/api/$1')
  );
});
