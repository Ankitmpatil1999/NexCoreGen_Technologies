export interface CaseStudy {
  id: string;
  name: string;
  category: string;
  tagline: string;
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  status?: string;
  statusBadgeColor?: string;
  isClientProject?: boolean;
}

export const PORTFOLIO_DATA: CaseStudy[] = [
  {
    id: 'campusone',
    name: 'CampusOne Enterprise',
    category: 'Higher Education ERP & Smart Campus OS',
    tagline: 'Unified Smart Campus Operating System for Indian Engineering Colleges & Universities',
    problem:
      'Indian engineering colleges and universities struggle with fragmented student ERPs, manual NBA/NAAC accreditation audits, fee leakages in floating-point financial ledgers, and disconnected biometric turnstile hardware.',
    solution:
      'Architected a dual-database multi-tenant cloud platform with an immutable 64-bit integer Paise financial ledger, automated CO-PO-PSO direct/indirect attainment matrices, sub-200ms RFID/biometric IoT turnstiles, and 20+ production modules.',
    features: [
      'Dual-Database Multi-Tenant Isolation (Control Plane vs Institutional Schema)',
      'Immutable 64-bit Integer Paise Double-Entry Financial Ledger (Zero Leakage)',
      'Automated Outcome-Based Education (OBE CO-PO-PSO) for NBA Tier-I/II',
      'One-Click NAAC RAF & IQAC Auto-Compilation (SSR & AQAR Reports)',
      'Sub-200ms RFID & Biometric Turnstile IoT Gateway Integration',
      'Dynamic No-Code Approvals & Workflow Engine with Multi-Stage Escalation',
    ],
    techStack: [
      'Node.js 24 LTS',
      'Express 5',
      'TypeScript 6',
      'Kysely',
      'Angular 22',
      'Tauri Desktop',
      'React Native',
      'DPDP Act 2023',
    ],
    status: 'Flagship Live • Higher Education OS',
    statusBadgeColor: '#1D4ED8',
  },
  {
    id: 'fitcore',
    name: 'FitCore OS',
    category: 'Gym Management SaaS & Turnstile IoT OS',
    tagline: 'Pan-India Gym Management, Turnstile IoT & Commerce Operating System',
    problem:
      'Gym franchises and fitness clubs were losing up to 18% of their annual revenue due to manual paper registers, unauthorized proxy entries, expired memberships slipping past staff, and disconnected turnstile hardware.',
    solution:
      'Built an end-to-end multi-tenant platform featuring custom ESP32 MQTT turnstile hardware controllers, sub-200ms QR/NFC gate sync, Pan-India franchise Super Admin HUD, automated WhatsApp fee billing, and in-gym POS nutrition store.',
    features: [
      'Sub-200ms ESP32 Turnstile IoT Gateway (Wiegand & OSDP protocols)',
      'Member Mobile Pass with NFC & Dynamic Anti-Screenshot QR Code',
      'Automated WhatsApp Fee Billing & Payment Links via Razorpay',
      'Pan-India Franchise Multi-Branch Telemetry & Live Heatmaps',
      'In-Gym POS Supplement Store with 10% Margin Tracking',
      'Trainer Workspaces with Custom Workout & Nutrition Macro Planners',
    ],
    techStack: ['React 19', 'TypeScript', 'Node.js', 'MongoDB', 'Prisma', 'ESP32 MQTT', 'Tailored REST API'],
    status: 'Flagship Live • Smart Gym & IoT OS',
    statusBadgeColor: '#16A34A',
  },
  {
    id: 'admissionzen',
    name: 'AdmissionZen',
    category: 'Student Admission CRM & WhatsApp Outreach',
    tagline: 'Client Commissioned High-Velocity Admission CRM with Automated 80 msgs/s WhatsApp Outreach',
    problem:
      "An educational client was losing valuable student admissions due to delayed caller follow-ups, slow spreadsheet ingestion of 5,000+ leads, and data leakage where counselors could view or reassign other team members' high-intent leads.",
    solution:
      'Engineered a streaming bulk Excel ingestion engine parsing 5,000+ leads in under 3 seconds, Meta Cloud WhatsApp API broadcast engine with BullMQ rate limiting at 80 msgs/sec, backend IDOR Shield counselor privacy, and active conversational AI development.',
    features: [
      'Streaming 5,000+ Bulk Excel & CSV Ingestion Engine (Under 3 seconds)',
      'Meta Cloud WhatsApp API Engine with BullMQ Rate Limiting (80 msgs/sec)',
      'Backend-Enforced Counselor Data Isolation (IDOR Shield Privacy)',
      'NutriZen Forest Green Mobile App with Bottom Nav & Circular Action FAB',
      'Public 1-Tap Student Admission Inquiry Portal with Mobile OTP',
      'Active Ongoing Sprint: 24/7 AI WhatsApp Chatbot & Application Fee Gateway',
    ],
    techStack: ['React 19', 'Node.js', 'Express', 'MongoDB', 'BullMQ', 'Meta WhatsApp Cloud API', 'HMAC SHA-256'],
    status: 'Client Project • Active Ongoing Sprint',
    statusBadgeColor: '#D97706',
    isClientProject: true,
  },
  {
    id: 'bhishipe',
    name: 'BhishiPe',
    category: 'Digital Chit Fund & Savings Platform',
    tagline: 'Modernizing Traditional Community Savings with Trust & Transparency',
    problem:
      'Traditional Bhishi (Chit Fund) groups in India rely on paper ledgers, causing disputes, trust deficits, and payment delays.',
    solution:
      'Engineered a transparent digital ledger with real-time bidding, automated installment tracking, and secure UPI payment settlements.',
    features: [
      'Transparent Digital Auction Bidding Engine',
      'Automated Double-Entry Installment Ledger',
      'Instant UPI Payouts & Escrow Settlement',
      'SMS & WhatsApp Due Alerts with Deep Links',
      'Automated KYC & Member Identity Verification',
    ],
    techStack: ['React Native', 'Node.js', 'PostgreSQL', 'Prisma', 'Razorpay UPI API'],
    status: 'Production Live • FinTech',
    statusBadgeColor: '#7C3AED',
  },
];
