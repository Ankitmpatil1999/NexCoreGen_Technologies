import { ROUTES, SITE_CONFIG } from './site.ts';

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogImagePath: string;
  ogType?: 'website' | 'article';
  robots?: string;
}

export const SITE_ORIGIN = SITE_CONFIG.portalUrl.replace(/\/$/, '');
export const DEFAULT_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
export const NOINDEX_ROBOTS = 'noindex, nofollow';

export const ROUTE_SEO_MAP: Record<string, RouteSeoMeta> = {
  [ROUTES.HOME]: {
    title: 'NexCoreGen | Software Product Development & Custom IT Solutions',
    description:
      'NexCoreGen builds scalable software products and custom digital solutions—web applications, mobile apps, enterprise software, CampusOne ERP, and FitCore OS.',
    canonicalPath: '/',
    ogImagePath: '/og/og-home.png',
    ogType: 'website',
    robots: DEFAULT_ROBOTS,
  },
  [ROUTES.CAMPUSONE]: {
    title: 'CampusOne ERP | School & College Institution Management Software — NexCoreGen',
    description:
      'CampusOne ERP is a school and college management platform unifying student records, academic management, attendance, timetable workflows, and 64-bit Paise fee administration.',
    canonicalPath: '/products/campusone',
    ogImagePath: '/og/og-campusone.png',
    ogType: 'website',
    robots: DEFAULT_ROBOTS,
  },
  [ROUTES.FITCORE]: {
    title: 'FitCore OS | Gym Management Software & NFC Attendance Platform — NexCoreGen',
    description:
      'FitCore OS is a gym and fitness business management platform for member management, attendance tracking, NFC and QR check-in workflows, billing, and club analytics.',
    canonicalPath: '/products/fitcore',
    ogImagePath: '/og/og-fitcore.png',
    ogType: 'website',
    robots: DEFAULT_ROBOTS,
  },
  [ROUTES.ADMISSIONZEN]: {
    title: 'AdmissionZen | Client-Commissioned Student Admission CRM Showcase — NexCoreGen',
    description:
      'Case study of AdmissionZen, an active client-commissioned student admission CRM built by NexCoreGen with bulk lead ingestion, counselor data isolation, and WhatsApp outreach workflows.',
    canonicalPath: '/products/admissionzen',
    ogImagePath: '/og/og-admissionzen.png',
    ogType: 'article',
    robots: DEFAULT_ROBOTS,
  },
  [ROUTES.PRIVACY]: {
    title: 'Privacy Policy | NexCoreGen',
    description:
      'Privacy Policy explaining how NexCoreGen handles business inquiry, CampusOne ERP, FitCore OS, and AdmissionZen project data.',
    canonicalPath: '/privacy-policy',
    ogImagePath: '/og/og-home.png',
    ogType: 'website',
    robots: DEFAULT_ROBOTS,
  },
  [ROUTES.TERMS]: {
    title: 'Terms & Conditions | NexCoreGen',
    description:
      'Terms and Conditions governing use of the NexCoreGen website, custom software engineering inquiries, and product demonstrations.',
    canonicalPath: '/terms-and-conditions',
    ogImagePath: '/og/og-home.png',
    ogType: 'website',
    robots: DEFAULT_ROBOTS,
  },
};

export function getRouteSeo(pathname: string): RouteSeoMeta {
  const normalized = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  return (
    ROUTE_SEO_MAP[normalized] || {
      title: 'Page Not Found | NexCoreGen',
      description: 'The requested page could not be found on NexCoreGen.',
      canonicalPath: normalized || '/',
      ogImagePath: '/og/og-home.png',
      ogType: 'website',
      robots: NOINDEX_ROBOTS,
    }
  );
}

export function getRouteStructuredData(pathname: string): Record<string, unknown>[] {
  const normalized = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';

  const organizationSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.brandName,
    legalName: SITE_CONFIG.legalEntityName,
    alternateName: ['NexCoreGen Technology'],
    url: `${SITE_ORIGIN}/`,
    logo: `${SITE_ORIGIN}/assets/nexcoregen-icon.png`,
    description:
      'Software product development and custom IT engineering company building web applications, mobile applications, CampusOne ERP, and FitCore OS.',
    foundingDate: '2026-12-22',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.registeredOffice.street,
      addressLocality: SITE_CONFIG.registeredOffice.city,
      addressRegion: SITE_CONFIG.registeredOffice.state,
      postalCode: SITE_CONFIG.registeredOffice.postalCode,
      addressCountry: SITE_CONFIG.registeredOffice.countryCode,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: `+${SITE_CONFIG.contact.phoneDigits}`,
      email: SITE_CONFIG.contact.email,
      contactType: 'customer support',
    },
  };

  if (normalized === ROUTES.HOME) {
    return [
      organizationSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_CONFIG.brandName,
        url: `${SITE_ORIGIN}/`,
      },
    ];
  }

  if (normalized === ROUTES.CAMPUSONE) {
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'CampusOne ERP',
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Web',
        url: `${SITE_ORIGIN}${ROUTES.CAMPUSONE}`,
        description: ROUTE_SEO_MAP[ROUTES.CAMPUSONE].description,
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.brandName,
          url: `${SITE_ORIGIN}/`,
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'CampusOne ERP',
            item: `${SITE_ORIGIN}${ROUTES.CAMPUSONE}`,
          },
        ],
      },
    ];
  }

  if (normalized === ROUTES.FITCORE) {
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'FitCore OS',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, Android, iOS',
        url: `${SITE_ORIGIN}${ROUTES.FITCORE}`,
        description: ROUTE_SEO_MAP[ROUTES.FITCORE].description,
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.brandName,
          url: `${SITE_ORIGIN}/`,
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'FitCore OS',
            item: `${SITE_ORIGIN}${ROUTES.FITCORE}`,
          },
        ],
      },
    ];
  }

  if (normalized === ROUTES.ADMISSIONZEN) {
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'AdmissionZen (Client Project)',
            item: `${SITE_ORIGIN}${ROUTES.ADMISSIONZEN}`,
          },
        ],
      },
    ];
  }

  if (normalized === ROUTES.PRIVACY || normalized === ROUTES.TERMS) {
    const label = normalized === ROUTES.PRIVACY ? 'Privacy Policy' : 'Terms & Conditions';
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: label, item: `${SITE_ORIGIN}${normalized}` },
        ],
      },
    ];
  }

  return [];
}
