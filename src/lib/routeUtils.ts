import { LEGACY_HASH_ROUTES, ROUTES } from '../config/site.ts';

/**
 * Resolves backward-compatible legacy hash URLs (e.g. /#campusone -> /products/campusone).
 * Returns null if no legacy redirect applies.
 */
export function resolveLegacyHashRoute(pathname: string, hash: string): string | null {
  if (pathname !== ROUTES.HOME || !hash) return null;
  const normalized = hash.trim().toLowerCase();
  return LEGACY_HASH_ROUTES[normalized] ?? null;
}
