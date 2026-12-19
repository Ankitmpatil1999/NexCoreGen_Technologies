# NexCoreGen Technologies — Founder Launch Checklist

Use this checklist before approving final Git commit, production deployment (Phase 9), and search engine submission. Every item is categorized by the type of founder action required.

---

## A. Information Required from Founder

- [ ] **Registered Legal Entity Name:** Confirm exact legal name (e.g., Proprietor / Partnership / Private Limited) to populate `SITE_CONFIG.legalEntityName`, Footer, Privacy Policy, and Terms & Conditions.
- [ ] **Registered Office Address:** Confirm official business address for legal disclosures (`SITE_CONFIG.registeredAddress`).
- [ ] **Business Registration Numbers (if applicable):** Provide CIN and/or GSTIN if required on public pages (`SITE_CONFIG.cin`, `SITE_CONFIG.gstin`).
- [ ] **Final Production Domain:** Confirm whether the commercial launch domain is `https://ankitpatil1999.online/` or a dedicated company domain (e.g., `nexcoregen.com` / `nexcoregen.in`).
- [ ] **CampusOne Module Status Confirmation:** Review the 15 modules in `src/data/products/campusone.ts` and confirm which are *Available (Production-Ready)* vs *In Development* vs *Planned*.
- [ ] **FitCore Pricing & Hardware Confirmation:** Confirm Starter Cloud (`₹14,999/yr`), Pro Turnstile Bundle (`₹85,000`), and supported ESP32/NFC hardware specifications in `src/data/products/fitcore.ts`.
- [ ] **AdmissionZen Public Showcase Scope:** Confirm client permission and accuracy of Delivered vs Active Sprint scope in `src/data/products/admissionzen.ts`.
- [ ] **Official Social Media URLs (Optional):** Provide verified LinkedIn, GitHub, or X profile URLs for `SITE_CONFIG.socialLinks`.
- [ ] **Legal Review:** Have Privacy Policy and Terms & Conditions reviewed by a legal professional for applicable Indian IT Act / DPDP Act 2023 compliance (including Grievance Officer contact details).

---

## B. Account & Environment Configuration Required

- [ ] **Resend Account & Domain Verification:** Create/verify Resend account and add Resend's SPF/DKIM DNS records for your sending domain.
- [ ] **Vercel Environment Variables (Production & Preview):**
  - `RESEND_API_KEY` — Private API key from Resend
  - `CONTACT_FROM_EMAIL` — Verified sender address (e.g., `NexCoreGen Inquiries <inquiries@[domain]>`)
  - `CONTACT_TO_EMAIL` — Destination inbox for leads
- [ ] **Optional Upstash Redis Rate Limiting (Recommended for Production):**
  - `UPSTASH_REDIS_REST_URL`
  - `UPSTASH_REDIS_REST_TOKEN`
- [ ] **Vercel Custom Domain & DNS:** Add apex and `www` domains in Vercel → Settings → Domains, configure registrar `A` / `CNAME` records, confirm automatic HTTPS certificate, and verify `www` → apex redirect.

---

## C. Cost / Subscription Approvals (Optional — None Purchased)

- [ ] **Commercial Domain Registration** (if moving off `ankitpatil1999.online`).
- [ ] **Business Email Mailbox Subscription** (Google Workspace / Zoho Mail / Microsoft 365) for `info@`, `sales@`, `support@`, `contact@` + DNS `MX`, `SPF`, `DKIM`, `DMARC`.
- [ ] **Privacy-Conscious Analytics & Error Monitoring** (currently **not activated**): Approve whether to enable cookie-free Vercel Web Analytics / Speed Insights or Sentry in a future phase.

---

## D. External Post-Deployment Verifications (After Phase 9 Launch)

- [ ] **Google Search Console:** Add Domain Property, verify via DNS `TXT` record, submit `https://[approved-domain]/sitemap.xml`, and inspect key URLs.
- [ ] **Live Contact Form Test:** Send one controlled test inquiry on the live domain after Resend env vars are set, confirming email arrival and clean `200` response.
- [ ] **Live Social Sharing Preview Check:** Verify link previews on WhatsApp, LinkedIn Post Inspector, and X Card Validator using the public production URL.
- [ ] **Production Security Header Check:** Verify `CSP`, `HSTS`, `X-Frame-Options`, and `X-Content-Type-Options` on the live domain via browser DevTools or SecurityHeaders.com.
