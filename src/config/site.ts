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
 * Registered office as stated in the company's legal documents.
 * PENDING CONFIRMATION against the Certificate of Incorporation (COI) before publishing.
 */
const REGISTERED_OFFICE = {
  street: 'P.No. 88, Naik Nagar, Chandranagar',
  city: 'Nagpur',
  state: 'Maharashtra',
  postalCode: '440027',
  country: 'India',
  countryCode: 'IN',
} as const;

/**
 * Centralized company configuration (single source of truth).
 * Confirmed public details are populated; any unconfirmed field stays `null`
 * so no placeholder or invented data is ever published.
 */
export const SITE_CONFIG = {
  brandName: 'NexCoreGen',
  legalEntityName: 'NEXCOREGEN TECHNOLOGY PRIVATE LIMITED',
  tagline: 'Ideas Today. A Better Tomorrow.',
  establishedDate: '22 December 2026',
  location: 'Nagpur, Maharashtra, India',
  registeredOffice: REGISTERED_OFFICE,
  registeredAddress: `${REGISTERED_OFFICE.street}, ${REGISTERED_OFFICE.city}, ${REGISTERED_OFFICE.state} ${REGISTERED_OFFICE.postalCode}, ${REGISTERED_OFFICE.country}`,
  // PENDING CONFIRMATION: verify the exact CIN against the COI before publishing.
  cin: 'U58202ME2026PTC478140',
  gstin: null as string | null, // Not provided — never publish a placeholder
  // Shown ONLY in required legal/company contact sections (never on marketing pages).
  // PENDING CONFIRMATION of authorization.
  authorizedContactPerson: 'Ankit Patil',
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
