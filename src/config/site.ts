export const ROUTES = {
  HOME: '/',
  CAMPUSONE: '/products/campusone',
  FITCORE: '/products/fitcore',
  ADMISSIONZEN: '/products/admissionzen',
  PRIVACY: '/privacy-policy',
  TERMS: '/terms-and-conditions',
} as const;

export const LEGACY_HASH_ROUTES: Record<string, string> = {
  '#campusone': ROUTES.CAMPUSONE,
  '#campus-one': ROUTES.CAMPUSONE,
  '#erp': ROUTES.CAMPUSONE,
  '#fitcore': ROUTES.FITCORE,
  '#fitcore-product': ROUTES.FITCORE,
  '#product': ROUTES.FITCORE,
  '#admissionzen': ROUTES.ADMISSIONZEN,
  '#admission-zen': ROUTES.ADMISSIONZEN,
  '#crm': ROUTES.ADMISSIONZEN,
  '#privacy': ROUTES.PRIVACY,
  '#privacypolicy': ROUTES.PRIVACY,
  '#terms': ROUTES.TERMS,
  '#termsconditions': ROUTES.TERMS,
};

export interface SocialLink {
  label: string;
  href: string;
}

/**
 * Centralized company configuration (single source of truth).
 * Confirmed public details are populated; unconfirmed legal/tax/domain-email
 * fields remain explicitly `null` until founder confirmation so no placeholder
 * or invented data is ever published.
 */
export const SITE_CONFIG = {
  brandName: 'Nexcoregen Technologies',
  legalEntityName: null as string | null, // Pending founder confirmation
  tagline: 'Ideas Today. A Better Tomorrow.',
  establishedDate: '22 December 2026',
  founderName: 'Ankit Patil & Ayush Singh',
  location: 'Nagpur, Maharashtra, India',
  registeredAddress: null as string | null, // Pending founder confirmation
  cin: null as string | null, // Pending founder confirmation
  gstin: null as string | null, // Pending founder confirmation
  portalUrl: 'https://ankitpatil1999.online/',
  products: {
    campusone: 'CampusOne ERP',
    fitcore: 'FitCore OS',
    admissionzen: 'AdmissionZen (Client Project)',
  },
  contact: {
    email: 'nexcoregen@ankitpatil1999.online',
    businessEmails: {
      info: null as string | null, // Suggested: info@[approved-domain]
      sales: null as string | null, // Suggested: sales@[approved-domain]
      support: null as string | null, // Suggested: support@[approved-domain]
      contact: null as string | null, // Suggested: contact@[approved-domain]
    },
    phoneDisplay: '+91 9209282289',
    phoneDigits: '919209282289',
    whatsappBaseUrl: 'https://wa.me/919209282289',
    apiEndpoint: '/api/contact',
  },
  // Populate with verified official profiles once confirmed by founder
  socialLinks: [] as SocialLink[],
} as const;
