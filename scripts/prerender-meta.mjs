import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_ROBOTS,
  ROUTE_SEO_MAP,
  SITE_ORIGIN,
  getRouteStructuredData,
} from '../src/config/seo.ts';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function replaceMetaTag(html, attrName, attrValue, content) {
  const escaped = escapeHtmlAttr(content);
  const regex = new RegExp(
    `<meta\\s+${attrName}="${attrValue}"\\s+content="[^"]*"\\s*/?>`,
    'i'
  );
  const replacement = `<meta ${attrName}="${attrValue}" content="${escaped}" />`;
  return regex.test(html) ? html.replace(regex, replacement) : html;
}

function applyRouteMetadata(baseHtml, routePath, meta) {
  const canonicalUrl = `${SITE_ORIGIN}${meta.canonicalPath}`;
  const ogImage = `${SITE_ORIGIN}${meta.ogImagePath}`;
  const robots = meta.robots || DEFAULT_ROBOTS;
  const ogType = meta.ogType || 'website';

  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(meta.title)}</title>`);
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`
  );

  html = replaceMetaTag(html, 'name', 'title', meta.title);
  html = replaceMetaTag(html, 'name', 'description', meta.description);
  html = replaceMetaTag(html, 'name', 'robots', robots);

  html = replaceMetaTag(html, 'property', 'og:type', ogType);
  html = replaceMetaTag(html, 'property', 'og:url', canonicalUrl);
  html = replaceMetaTag(html, 'property', 'og:title', meta.title);
  html = replaceMetaTag(html, 'property', 'og:description', meta.description);
  html = replaceMetaTag(html, 'property', 'og:image', ogImage);

  html = replaceMetaTag(html, 'name', 'twitter:url', canonicalUrl);
  html = replaceMetaTag(html, 'name', 'twitter:title', meta.title);
  html = replaceMetaTag(html, 'name', 'twitter:description', meta.description);
  html = replaceMetaTag(html, 'name', 'twitter:image', ogImage);

  const schemas = getRouteStructuredData(routePath);
  const jsonLdScripts = schemas
    .map(
      (schema) =>
        `<script type="application/ld+json" data-ncg-seo="true">\n${JSON.stringify(schema, null, 2)}\n    </script>`
    )
    .join('\n    ');

  html = html.replace(
    /<script\s+type="application\/ld\+json"\s+data-ncg-seo="true">[\s\S]*?<\/script>/i,
    jsonLdScripts
  );

  return html;
}

if (!fs.existsSync(BASE_HTML_PATH)) {
  console.error('prerender-meta: dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf8');
const routes = Object.entries(ROUTE_SEO_MAP);

for (const [routePath, meta] of routes) {
  const rendered = applyRouteMetadata(baseHtml, routePath, meta);
  if (routePath === '/') {
    fs.writeFileSync(BASE_HTML_PATH, rendered, 'utf8');
  } else {
    const cleanRel = routePath.replace(/^\/+/, '');
    const targetDir = path.join(DIST_DIR, cleanRel);
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), rendered, 'utf8');
  }
}

console.log(`prerender-meta: generated static SEO HTML for ${routes.length} public routes.`);
