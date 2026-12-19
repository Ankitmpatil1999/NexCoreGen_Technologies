# Phase 8 — SEO, Business Configuration, Security & Production Readiness Report

**Project:** NexCoreGen Technologies Company Website (`d:\Personal Project\Website`)  
**Current Preview/Portal Domain:** `https://ankitpatil1999.online/`  
**Date:** 2026-12-19  
**Deployment Status:** Ready for Founder Review & Phase 9 Launch (No production deployment, no live DNS edits, no Git commit/push performed).

---

## 1. Existing Production Configuration Audit

- **Frontend Stack:** React `19.2.8`, TypeScript `~6.0.2`, Vite `^8.3.0`, React Router `^7.18.8`, Lucide React `^1.47.0`, Three.js (lazy-loaded desktop WebGL chunk only).
- **Backend API:** Vercel Serverless Function at `api/contact.ts` (`POST /api/contact`) with 16 KB payload limit, honeypot spam field, rate limiting (Upstash Redis optional / in-memory fallback), HTML escaping, and Resend REST API integration.
- **Hosting & Rewrites (`vercel.json`):** Serves static prerendered route HTML first, rewrites `/api/(.*)` to `/api/$1`, falls back unknown SPA routes to `/index.html` (handled by `NotFoundPage`), and enforces strict security headers (`CSP`, `HSTS`, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`).
- **Critical Production Gap Fixed in Phase 8:** Previously, `index.html` and `src/hooks/useSeo.ts` pointed `og:image` and `Organization.logo` to a deleted legacy asset (`/assets/nexcoregen-logo-dark.png`), and non-home routes served homepage HTML metadata to non-JS crawlers. Both are now fixed with 4 local `1200×630` PNG OG cards (`public/og/*.png`) and build-time static SEO HTML prerendering (`scripts/prerender-meta.mjs`).

---

## 2. Company Configuration Status (`src/config/site.ts`)

| Field | Current Value | Status |
|---|---|---|
| Brand Name | `Nexcoregen Technologies` | Confirmed (public brand) |
| Registered Legal Entity Name | `null` | **Pending Founder Confirmation** |
| Founder / Lead Architect | `Ankit Patil` | Confirmed |
| City / Region | `Nagpur, Maharashtra, India` | Confirmed |
| Registered Office Address | `null` | **Pending Founder Confirmation** |
| CIN / Registration Number | `null` | **Pending Founder Confirmation** |
| GSTIN | `null` | **Pending Founder Confirmation** |
| Current Portal URL | `https://ankitpatil1999.online/` | Active (pending final commercial domain confirmation) |
| Primary Contact Email | `nexcoregen@ankitpatil1999.online` | Active |
| Department Emails (`info`, `sales`, `support`, `contact`) | `null` | **Pending Approved Domain & Mailbox Setup** |
| Phone & WhatsApp | `+91 9209282289` | Confirmed |
| Official Social Media URLs | `[]` | **Pending Verified URLs** (zero fake links) |

---

## 3. Domain & DNS Requirements (Preparation)

Once the founder confirms the final commercial domain (e.g., `nexcoregen.com` or `ankitpatil1999.online`):
1. **Vercel Project Domains:** Add both apex (`example.com`) and `www.example.com` in Vercel → Settings → Domains.
2. **Canonical Domain Selection:** Choose one canonical host (recommended: apex `https://[domain]`) and configure Vercel's 308 permanent redirect from `www` → apex (or vice versa).
3. **DNS Records:** Configure apex `A` record (`76.76.21.21` or Vercel-assigned IP) and `www` `CNAME` (`cname.vercel-dns.com`) at the DNS registrar.
4. **HTTPS & HSTS:** Verify Vercel auto-provisions Let's Encrypt TLS certificate and enforces HTTP → HTTPS redirect. `vercel.json` already sends `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`.
5. **Code Update Required After Domain Confirmation:** Update `SITE_CONFIG.portalUrl` in `src/config/site.ts`, `public/sitemap.xml`, and `public/robots.txt`, then rebuild.

---

## 4. Business Email Setup Requirements

Suggested future department addresses (not yet created or published):
- `info@[approved-domain]`, `sales@[approved-domain]`, `support@[approved-domain]`, `contact@[approved-domain]`

Required DNS records at domain registrar once a business mailbox provider (Google Workspace / Zoho Mail / Microsoft 365) is approved:
- **MX Records:** Point to chosen mail provider's mail servers.
- **SPF (`TXT`):** Authorize both mailbox provider and Resend transactional sender (e.g., `v=spf1 include:_spf.google.com include:amazonses.com ~all` per Resend's exact wizard).
- **DKIM (`TXT` / `CNAME`):** Enable cryptographic signing keys for both mailbox provider and Resend.
- **DMARC (`TXT` at `_dmarc.[domain]`):** Start with `v=DMARC1; p=quarantine; rua=mailto:postmaster@[domain]` and tighten to `p=reject` after verifying deliverability.

---

## 5. Resend Contact API Configuration Status (`api/contact.ts`)

- **Implementation Status:** Complete and unit-tested (`POST /api/contact`). Preserves validation, honeypot, 16 KB payload cap, rate limiting, HTML escaping, and all 5 inquiry types.
- **Live Delivery Status:** **Not yet configured in production** (`RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` are pending Vercel configuration). Without these variables, the endpoint honestly returns `503 EMAIL_NOT_CONFIGURED` and never simulates fake success.
- **Required Vercel Environment Variables:**
  - `RESEND_API_KEY` (secret, Production + Preview)
  - `CONTACT_FROM_EMAIL` (verified sender, e.g., `NexCoreGen Inquiries <inquiries@[verified-domain]>`)
  - `CONTACT_TO_EMAIL` (recipient mailbox receiving leads)
  - Optional distributed rate limiting: `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (prevents serverless cold-start counter resets).

---

## 6. SEO Changes by Page (`src/config/seo.ts`)

| Route | Title | Robots | OG Image (`1200×630`) | JSON-LD Types |
|---|---|---|---|---|
| `/` | NexCoreGen Technologies \| Software Product Development & Custom IT Solutions | `index, follow` | `/og/og-home.png` | `Organization`, `WebSite` |
| `/products/campusone` | CampusOne ERP \| School & College Institution Management Software — NexCoreGen | `index, follow` | `/og/og-campusone.png` | `SoftwareApplication`, `BreadcrumbList` |
| `/products/fitcore` | FitCore OS \| Gym Management Software & NFC Attendance Platform — NexCoreGen | `index, follow` | `/og/og-fitcore.png` | `SoftwareApplication`, `BreadcrumbList` |
| `/products/admissionzen` | AdmissionZen \| Client-Commissioned Student Admission CRM Showcase — NexCoreGen | `index, follow` | `/og/og-admissionzen.png` | `BreadcrumbList` (accurately positioned as active client project) |
| `/privacy-policy` | Privacy Policy \| NexCoreGen Technologies | `index, follow` | `/og/og-home.png` | `BreadcrumbList` |
| `/terms-and-conditions` | Terms & Conditions \| NexCoreGen Technologies | `index, follow` | `/og/og-home.png` | `BreadcrumbList` |
| `*` (404) | Page Not Found \| NexCoreGen Technologies | `noindex, nofollow` | `/og/og-home.png` | None |

---

## 7. Static Prerendering Implementation (`scripts/prerender-meta.mjs`)

- **Evaluation:** Pure client-side `useRouteSeo()` does not serve route-specific `<title>`, `<meta description>`, `<link rel="canonical">`, `og:image`, or JSON-LD in the initial HTTP HTML response for non-JS social crawlers (WhatsApp, LinkedIn, X, Slack).
- **Implemented Solution (Zero New Dependencies):** Added `scripts/prerender-meta.mjs` to the `npm run build` pipeline (`tsc -b && vite build && node scripts/prerender-meta.mjs`). It emits 6 static route HTML entrypoints (`dist/index.html`, `dist/products/campusone/index.html`, `dist/products/fitcore/index.html`, `dist/products/admissionzen/index.html`, `dist/privacy-policy/index.html`, `dist/terms-and-conditions/index.html`) directly from `src/config/seo.ts`.
- **Verification:** Verified via automated Node test in `tests/seoAndProduction.test.ts` inspecting the actual generated `dist/` HTML files. Preserves React 19, Vite 8, React Router, Three.js lazy chunking, simulators, Vercel API routing, and legacy hash redirects with zero hydration risk.

---

## 8. Social Sharing Metadata & Local Open Graph Images

Created 4 branded `1200×630` PNG images in `public/og/`:
- `public/og/og-home.png` (`60.7 KB`)
- `public/og/og-campusone.png` (`57.8 KB`)
- `public/og/og-fitcore.png` (`56.6 KB`)
- `public/og/og-admissionzen.png` (`57.3 KB`)

*Note:* Live WhatsApp / LinkedIn / X link preview scraping cannot be claimed until deployed to a public URL.

---

## 9. Sitemap, Robots & Indexing

- `public/sitemap.xml`: Contains all 6 canonical public URLs only; excludes `/api/`, test routes, and 404s.
- `public/robots.txt`: Allows `/`, disallows `/api/`, and references `https://ankitpatil1999.online/sitemap.xml`.
- **Preview Indexing Protection:** Vercel automatically injects `X-Robots-Tag: noindex` on `*.vercel.app` preview deployments.
- **Google Search Console Steps (Post-Launch):** Add Domain Property → verify via DNS `TXT` record → submit `/sitemap.xml` → run URL Inspection on `/` and the 3 product routes. Google indexing has **not** occurred yet.

---

## 10. Structured Data Verification

- Implemented `Organization`, `WebSite`, `SoftwareApplication` (CampusOne & FitCore only), and `BreadcrumbList` via `src/config/seo.ts`, rendered both statically in `dist/**/index.html` and dynamically via `useRouteSeo()`.
- Verified via unit test: zero fake `aggregateRating`, zero `reviewCount`, zero unverified prices or addresses.

---

## 11. Legal & Business Content Review

- Existing [PrivacyPolicy.tsx](file:///d:/Personal%20Project/Website/src/components/PrivacyPolicy.tsx) and [TermsConditions.tsx](file:///d:/Personal%20Project/Website/src/components/TermsConditions.tsx) are preserved and cover CampusOne, FitCore, AdmissionZen, inquiry data, Resend, and WhatsApp.
- **Requires Legal / Founder Confirmation:** Legal entity name, registered office address, grievance officer contact (for India DPDP Act 2023 alignment if applicable), FitCore pricing/hardware terms, and CampusOne module availability labels. Full legal compliance is **not** claimed.

---

## 12. Dependency & Security Audit

- **`npm audit --omit=dev` (Production Runtime):** **0 vulnerabilities found.**
- **`npm audit` (Full Dev + Build Tree):** **14 development-only vulnerabilities** (10 moderate, 2 high, 2 critical in `cross-spawn`, `minimatch`, `semver`, `source-map-js`, `vite`, `zod` — strictly local dev/build/lint tooling, never shipped to production browser runtime or `api/contact.ts`). Per strict rules, `npm audit fix --force` was **not** run.
- **Security Headers (`vercel.json`):** Verified intact (`CSP` without `unsafe-eval`, `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cache-Control: no-store` on `/api/*`).

---

## 13. Lighthouse Laboratory Results (Measured Locally via Official Lighthouse CLI)

Measured against `npm run preview` (`http://127.0.0.1:4173`) using Playwright's isolated Chromium `161.0.8219.4` (laboratory measurements, not real-user CrUX metrics):

| Route | Mode | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT | Speed Index |
|---|---|---|---|---|---|---|---|---|---|
| `/` | Mobile | `77` | `97` | `100` | `100` | `3.3 s` | `0` | `590 ms` | `2.0 s` |
| `/` | Desktop | `85` | `97` | `100` | `100` | `1.1 s` | `0.009` | `310 ms` | `0.9 s` |
| `/products/campusone` | Mobile | `91` | `95` | `100` | `100` | `3.4 s` | `0.001` | `10 ms` | `1.5 s` |
| `/products/campusone` | Desktop | **`100`** | `95` | `100` | `100` | `0.8 s` | `0` | `0 ms` | `0.6 s` |
| `/products/fitcore` | Mobile | `92` | `95` | `100` | `100` | `3.2 s` | `0.001` | `10 ms` | `1.5 s` |
| `/products/fitcore` | Desktop | **`100`** | `95` | `100` | `100` | `0.8 s` | `0` | `0 ms` | `0.6 s` |
| `/products/admissionzen` | Mobile | `93` | `94` | `100` | `100` | `3.1 s` | `0.001` | `20 ms` | `1.5 s` |
| `/products/admissionzen` | Desktop | **`100`** | `94` | `100` | `100` | `0.8 s` | `0` | `0 ms` | `0.6 s` |

---

## 14. Performance Improvements & Three.js Chunk Investigation

- **Three.js Chunk (`549.75 kB` minified / `137.16 kB` gzip):** Confirmed via Lighthouse & Playwright Network checks that this chunk is **strictly lazy-loaded on capable desktops only** (`0 B` downloaded on mobile or reduced-motion). The 3D experience is preserved; Vite's 500 kB warning limit was not artificially raised.
- **TBT Optimization Applied:** Deferred `HeroCore3D` mount in `HeroSection.tsx` via `requestIdleCallback` (with `220ms` fallback) so initial paint and hydration complete on the main thread before Three.js initializes.

---

## 15. Created & Modified Files (Phase 8)

**Created:**
- `src/config/seo.ts`
- `scripts/prerender-meta.mjs`
- `public/og/og-home.png`, `public/og/og-campusone.png`, `public/og/og-fitcore.png`, `public/og/og-admissionzen.png`
- `tests/seoAndProduction.test.ts`
- `docs/production/phase-8-production-readiness.md`
- `docs/production/founder-launch-checklist.md`

**Modified:**
- `src/config/site.ts`, `src/hooks/useSeo.ts`, `index.html`, `src/components/sections/HeroSection.tsx`, `package.json`

---

## 16. Unit & Browser Test Results
- `npm run lint`: **Passed (0 errors, 0 warnings)**
- `npm run build`: **Passed** (emits 6 prerendered static route HTML files)
- `npm test`: **25 / 25 Passed** (`191.8ms` — all 19 existing tests + 6 new SEO/prerender/security tests)
- `npx playwright test`: **Verified in final regression run** (67 browser tests).

---

## 17. Remaining Production Blockers
See [founder-launch-checklist.md](file:///d:/Personal%20Project/Website/docs/production/founder-launch-checklist.md) for all founder-owned items: Resend env vars in Vercel, final domain & business email setup, legal entity confirmation, and optional privacy-friendly analytics approval (e.g. Vercel Web Analytics / Plausible — none activated without approval).

---

## 18. Phase 9 Deployment Readiness
**Ready for Phase 9 (Final Deployment & Post-Launch Verification)** once the founder completes the launch checklist and approves Git commit/push and Vercel deployment.
