import { ROUTES } from '../config/site';

export interface ProductNavItem {
  id: 'campusone' | 'fitcore' | 'admissionzen';
  name: string;
  mobileName: string;
  badge: string;
  description: string;
  mobileSubtitle: string;
  route: string;
  iconBg: string;
  iconColor: string;
  badgeBg: string;
  badgeColor: string;
  mobileCardBg: string;
  mobileCardBorder: string;
  mobileTitleColor: string;
  mobileSubtitleColor: string;
}

export const PRODUCT_NAV_ITEMS: ProductNavItem[] = [
  {
    id: 'campusone',
    name: 'CampusOne Enterprise',
    mobileName: 'CampusOne Enterprise',
    badge: 'Flagship',
    description: 'Dual-DB Higher Education ERP, NBA/NAAC Attainment & Smart Turnstiles',
    mobileSubtitle: 'Higher Ed ERP & Smart Campus OS',
    route: ROUTES.CAMPUSONE,
    iconBg: '#EFF6FF',
    iconColor: '#1D4ED8',
    badgeBg: '#DBEAFE',
    badgeColor: '#1E40AF',
    mobileCardBg: '#EFF6FF',
    mobileCardBorder: '#BFDBFE',
    mobileTitleColor: '#1E3A8A',
    mobileSubtitleColor: '#3B82F6',
  },
  {
    id: 'fitcore',
    name: 'FitCore OS',
    mobileName: 'FitCore OS',
    badge: 'Live IoT',
    description: 'Sub-200ms ESP32 Turnstile Gateway, Member NFC & Franchise Telemetry',
    mobileSubtitle: 'Gym Turnstile IoT & Commerce',
    route: ROUTES.FITCORE,
    iconBg: '#F0FDF4',
    iconColor: '#16A34A',
    badgeBg: '#DCFCE7',
    badgeColor: '#15803D',
    mobileCardBg: '#F0FDF4',
    mobileCardBorder: '#BBF7D0',
    mobileTitleColor: '#14532D',
    mobileSubtitleColor: '#16A34A',
  },
  {
    id: 'admissionzen',
    name: 'AdmissionZen',
    mobileName: 'AdmissionZen CRM',
    badge: 'Client Sprint',
    description: 'Streaming 5k+ Lead Ingestion, 80 msgs/s WhatsApp Outreach & IDOR Privacy',
    mobileSubtitle: 'WhatsApp Outreach (Ongoing Sprint)',
    route: ROUTES.ADMISSIONZEN,
    iconBg: '#FEF3C7',
    iconColor: '#D97706',
    badgeBg: '#FEF3C7',
    badgeColor: '#B45309',
    mobileCardBg: '#FFFBEB',
    mobileCardBorder: '#FDE68A',
    mobileTitleColor: '#78350F',
    mobileSubtitleColor: '#D97706',
  },
];

export interface SectionNavLink {
  label: string;
  sectionId: string;
}

export const MOBILE_SECTION_LINKS: SectionNavLink[] = [
  { label: 'Home', sectionId: 'home' },
  { label: 'About Us', sectionId: 'about' },
  { label: 'Services', sectionId: 'services' },
  { label: 'Portfolio & Case Studies', sectionId: 'portfolio' },
  { label: 'Why Nexcoregen', sectionId: 'why-us' },
  { label: 'Contact', sectionId: 'contact' },
];
