import { type AccordionItem } from '../../components/ui/Feedback';

export interface FitCoreFeature {
  title: string;
  status: 'Available' | 'Optional Add-On';
  description: string;
}

export const FITCORE_FEATURES: FitCoreFeature[] = [
  {
    title: 'Member Management',
    status: 'Available',
    description: 'Digital member onboarding, KYC profiles, active/expiring/blocked status tracking, and renewal history.',
  },
  {
    title: 'Membership Plans',
    status: 'Available',
    description: 'Flexible monthly, quarterly, annual, PT, and custom plan structures with freeze and renewal rules.',
  },
  {
    title: 'Trainer Management',
    status: 'Available',
    description: 'Assign personal trainers, manage client rosters, and monitor daily training schedules.',
  },
  {
    title: 'Workout Management',
    status: 'Available',
    description: 'Structured workout routines and nutrition plans delivered directly inside the member mobile app.',
  },
  {
    title: 'Attendance Management',
    status: 'Available',
    description: 'Real-time check-in logs, peak-hour occupancy tracking, and automated inactive-member visibility.',
  },
  {
    title: 'NFC Check-In & Check-Out',
    status: 'Available',
    description: 'Fast member identification via NFC cards or dynamic QR passes synced with access control.',
  },
  {
    title: 'Class Management',
    status: 'Available',
    description: 'Batch scheduling for group classes, Zumba, CrossFit, and personal training time slots.',
  },
  {
    title: 'Payment & Expense Management',
    status: 'Available',
    description: 'UPI, cash, and card fee collection tracking, automated invoices, and branch expense logs.',
  },
  {
    title: 'Business Analytics',
    status: 'Available',
    description: 'Branch-level collections, active membership retention, and daily floor occupancy dashboards.',
  },
  {
    title: 'Member Communication',
    status: 'Available',
    description: 'Automated WhatsApp fee due reminders, renewal links, and gym announcements.',
  },
];

export type FitCoreRoleId = 'owner' | 'trainer' | 'member';

export interface FitCoreRolePreview {
  id: FitCoreRoleId;
  label: string;
  headline: string;
  summary: string;
  kpis: Array<{ label: string; value: string; note: string }>;
  highlights: string[];
}

export const FITCORE_ROLES: FitCoreRolePreview[] = [
  {
    id: 'owner',
    label: 'Gym Owner',
    headline: 'Complete Branch Revenue, Access & Renewal Control',
    summary: 'Monitor daily collections, active vs. expired memberships, turnstile access logs, and franchise branches.',
    kpis: [
      { label: 'Active Members (Demo)', value: '294', note: '38 Due Soon • 16 Expired' },
      { label: 'Daily Collections (Demo)', value: '₹48,250', note: 'UPI & Cash reconciled' },
      { label: 'Floor Occupancy (Demo)', value: '42 / 120', note: 'Live check-in count' },
    ],
    highlights: [
      'Automatic gate denial when membership expires',
      'Automated WhatsApp payment reminders before due dates',
      'Multi-branch franchise analytics from a single login',
    ],
  },
  {
    id: 'trainer',
    label: 'Trainer',
    headline: 'Structured Client Workouts & Progress Tracking',
    summary: 'Manage assigned trainees, publish customized workout splits, and track attendance consistency.',
    kpis: [
      { label: 'Assigned Clients (Demo)', value: '28', note: 'Personal training roster' },
      { label: 'Today Sessions', value: '9', note: 'Morning & evening slots' },
      { label: 'Active Workout Plans', value: '24', note: 'Synced to member app' },
    ],
    highlights: [
      'Publish custom exercise and diet plans to member phones',
      'Track client check-in streaks and missed workouts',
      'Manage personal training session schedules cleanly',
    ],
  },
  {
    id: 'member',
    label: 'Member',
    headline: 'Frictionless Mobile Pass, Workouts & Renewals',
    summary: 'Tap in with NFC or dynamic QR pass, view daily workout routines, and renew plans without front-desk queues.',
    kpis: [
      { label: 'Membership Status (Demo)', value: 'Active VIP', note: 'Valid for 142 days' },
      { label: 'Check-In Method', value: 'NFC / QR', note: 'Anti-screenshot rotating pass' },
      { label: 'Assigned Plan', value: 'Chest & Cardio', note: 'Updated by Coach Amit' },
    ],
    highlights: [
      'Instant gate entry with NFC card or rotating mobile QR code',
      'Access daily workouts, diet notes, and attendance history',
      'Receive renewal receipts and reminders directly on WhatsApp',
    ],
  },
];

export const NFC_WORKFLOW_STEPS = [
  { step: '01', title: 'Member Identification', detail: 'Member taps NFC card or scans dynamic QR pass at the entry reader.' },
  { step: '02', title: 'Status Verification', detail: 'Edge controller verifies active membership status against local & cloud cache.' },
  { step: '03', title: 'Check-In Granted', detail: 'Turnstile unlocks for valid members; expired accounts are flagged cleanly.' },
  { step: '04', title: 'Check-Out & Record', detail: 'Entry/exit timestamps are stored in the member attendance ledger.' },
  { step: '05', title: 'Dashboard Update', detail: 'Live gym floor occupancy and owner analytics update automatically.' },
];

export const FITCORE_PRICING = [
  {
    id: 'starter',
    category: 'Software Subscription',
    name: 'Starter Cloud',
    price: '₹14,999',
    billing: '/ year',
    summary: 'Complete cloud software with mobile QR attendance scanner. No turnstile hardware required.',
    featured: false,
    items: [
      'Up to 150 active members',
      'Web admin portal & billing',
      'Digital member onboarding & KYC',
      'Mobile QR attendance scanner',
      'Automated WhatsApp reminders',
    ],
  },
  {
    id: 'pro',
    category: 'Software + Turnstile Hardware',
    name: 'Pro Turnstile Bundle',
    price: '₹85,000',
    billing: 'hardware + ₹19,999/yr software',
    summary: 'Full automated turnstile flap barrier hardware integrated with ESP32 edge gateway and FitCore Cloud.',
    featured: true,
    items: [
      'Unlimited active members',
      'ESP32 MQTT turnstile controller included',
      'NFC card & dynamic QR gate entry',
      'Member & Trainer mobile apps',
      'POS supplement store & GST invoices',
    ],
  },
  {
    id: 'franchise',
    category: 'Optional Enterprise / Multi-Branch',
    name: 'Franchise Enterprise',
    price: 'Custom',
    billing: 'tailored per branch count',
    summary: 'Multi-branch franchise HUD, custom branding, and optional on-site hardware installation support.',
    featured: false,
    items: [
      'Unlimited branches & centralized HUD',
      'Custom hardware integration support',
      'Dedicated onboarding & data migration',
      'Role-based staff & branch permissions',
      'Priority engineering support',
    ],
  },
];

export const FITCORE_FAQ: AccordionItem[] = [
  {
    id: 'fc-hardware',
    question: 'Do I need a turnstile barrier to start using FitCore OS?',
    answer:
      'No. You can begin with Starter Cloud using a phone or tablet QR scanner at reception, and upgrade to automated turnstile hardware later whenever your club is ready.',
  },
  {
    id: 'fc-offline',
    question: 'What happens if the gym internet connection drops temporarily?',
    answer:
      'The ESP32 edge controller buffers member validation locally so valid members can continue checking in, then synchronizes attendance logs once connectivity resumes.',
  },
  {
    id: 'fc-roi',
    question: 'Are the ROI Calculator numbers guaranteed?',
    answer:
      'No. The ROI calculator provides illustrative estimates based on your entered member count and fee inputs so you can evaluate potential administrative savings.',
  },
];
