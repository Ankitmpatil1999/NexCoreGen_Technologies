import { useEffect } from 'react';
import {
  DEFAULT_ROBOTS,
  SITE_ORIGIN,
  getRouteSeo,
  getRouteStructuredData,
} from '../config/seo';

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function syncStructuredData(schemas: Record<string, unknown>[]) {
  document.head
    .querySelectorAll('script[type="application/ld+json"][data-ncg-seo="true"]')
    .forEach((node) => node.remove());

  for (const schema of schemas) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-ncg-seo', 'true');
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }
}

export function useRouteSeo(pathname: string) {
  useEffect(() => {
    const meta = getRouteSeo(pathname);
    const canonicalUrl = `${SITE_ORIGIN}${meta.canonicalPath}`;
    const ogImage = `${SITE_ORIGIN}${meta.ogImagePath}`;

    document.title = meta.title;
    upsertCanonical(canonicalUrl);

    upsertMeta('name', 'title', meta.title);
    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'robots', meta.robots || DEFAULT_ROBOTS);

    // Open Graph
    upsertMeta('property', 'og:type', meta.ogType || 'website');
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');

    // Twitter / Social Sharing
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:url', canonicalUrl);
    upsertMeta('name', 'twitter:image', ogImage);

    // Route-specific JSON-LD
    syncStructuredData(getRouteStructuredData(pathname));
  }, [pathname]);
}
