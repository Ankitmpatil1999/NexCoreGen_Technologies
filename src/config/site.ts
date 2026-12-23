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
 * Verified public location details.
 * Complete street address, CIN, and authorized representative remain gated
 * as `null` until explicitly verified against the Certificate of Incorporation (COI).
 */
const VERIFIED_LOCATION = {
  city: 'Nagpur',
  state: 'Maharashtra',
  country: 'India',
  countryCode: 'IN',
} as const;

/**
 * Centralized company configuration (single source of truth).
 * Confirmed public details are populated; unverified registration fields stay `null`
 * so no unverified company registration details or placeholders are ever published.
 */
export const SITE_CONFIG = {
  brandName: 'NexCoreGen',
  legalEntityName: 'NEXCOREGEN TECHNOLOGY PRIVATE LIMITED',
  tagline: 'Ideas Today. A Better Tomorrow.',
  establishedDate: '22 December 2026',
  location: `${VERIFIED_LOCATION.city}, ${VERIFIED_LOCATION.state}, ${VERIFIED_LOCATION.country}`,
  registeredOffice: VERIFIED_LOCATION,
  registeredAddress: null as string | null, // Pending COI verification — do not publish unverified address
  cin: null as string | null, // Pending COI verification — do not publish unverified CIN
  gstin: null as string | null, // Not provided — never publish a placeholder
  authorizedContactPerson: null as string | null, // Pending formal authorization confirmation
  portalUrl: 'https://ankitpatil1999.online/',
  products: {
    campusone: 'CampusOne ERP',
    fitcore: 'FitCore OS',
    admissionzen: 'AdmissionZen (Client Project)',
  },
  contact: {
    email: 'nexcoregentechnology@gmail.com',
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
