import type { AccordionItem } from '../../components/ui/Feedback';

export type ModuleStatus = 'Available' | 'In Development' | 'Planned';

export interface CampusOneModule {
  title: string;
  category: string;
  status: ModuleStatus;
  description: string;
}

export const CAMPUSONE_MODULES: CampusOneModule[] = [
  {
    title: 'Institution Management',
    category: 'Core Administration',
    status: 'Available',
    description: 'Multi-tenant campus configuration, academic years, departments, programs, and physical database isolation.',
  },
  {
    title: 'Admission Management',
    category: 'Enrollment',
    status: 'Available',
    description: 'Student intake workflows, document verification, seat quota tracking, and enrollment roll generation.',
  },
  {
    title: 'Student Management',
    category: 'Core Administration',
    status: 'Available',
    description: 'Unified digital student profiles, academic progression, NEP 2020 ABC ID mapping, and discipline records.',
  },
  {
    title: 'Faculty & Staff Management',
    category: 'HR & Faculty',
    status: 'Available',
    description: 'Department allocation, teaching workload tracking, PBAS/API appraisal records, and leave approvals.',
  },
  {
    title: 'Academic Management',
    category: 'Academics & OBE',
    status: 'Available',
    description: 'Course articulation matrices, CO-PO-PSO direct/indirect attainment tracking for NBA & NAAC workflows.',
  },
  {
    title: 'Timetable Management',
    category: 'Academics',
    status: 'Available',
    description: 'Departmental class scheduling, lab slot allocation, and faculty workload conflict prevention.',
  },
  {
    title: 'Attendance Management',
    category: 'Campus Operations',
    status: 'Available',
    description: 'Subject-wise classroom attendance alongside biometric/RFID gate integration and parent alert triggers.',
  },
  {
    title: 'Examination Management',
    category: 'Examination Cell',
    status: 'Available',
    description: 'Fee-cleared & attendance-checked hall tickets with QR verification, internal marks, and grade cards.',
  },
  {
    title: 'Fee Management (64-bit Paise)',
    category: 'Finance & Accounts',
    status: 'Available',
    description: 'Double-entry ledger strictly in 64-bit integer Paise covering tuition, scholarships, concessions, and receipts.',
  },
  {
    title: 'Reports & Analytics',
    category: 'Accreditation & IQAC',
    status: 'Available',
    description: 'Structured NAAC SSR/AQAR evidence compilation, NBA attainment exports, and institutional audit trails.',
  },
  {
    title: 'Communication',
    category: 'Engagement',
    status: 'Available',
    description: 'Asynchronous outbox notification engine for institutional announcements, fee reminders, and alerts.',
  },
  {
    title: 'Role & Permission Management',
    category: 'Security & RBAC',
    status: 'Available',
    description: 'Granular role-based access control across trustees, principals, registrars, HODs, faculty, and parents.',
  },
  {
    title: 'Student & Parent Portals',
    category: 'Portals',
    status: 'Available',
    description: 'Dedicated self-service views for attendance status, fee receipts, timetables, and exam hall tickets.',
  },
  {
    title: 'Library Management',
    category: 'Campus Operations',
    status: 'In Development',
    description: 'Catalog indexing, barcode/RFID issue-return tracking, and overdue fine ledger synchronization.',
  },
  {
    title: 'Transport Management',
    category: 'Campus Operations',
    status: 'Planned',
    description: 'Route planning, student bus pass mapping, and transit fleet GPS integration.',
  },
];

export type CampusOneRoleId =
  | 'owner'
  | 'principal'
  | 'admin'
  | 'teacher'
  | 'accountant'
  | 'student'
  | 'parent';

export interface CampusOneRolePreview {
  id: CampusOneRoleId;
  label: string;
  consolePath: string;
  summary: string;
  kpis: Array<{ label: string; value: string; note: string }>;
  activities: Array<{ title: string; status: string }>;
}

export const CAMPUSONE_ROLES: CampusOneRolePreview[] = [
  {
    id: 'owner',
    label: 'Institution Owner',
    consolePath: 'owner-overview',
    summary: 'Executive oversight across campus enrollment, fee reconciliation, and accreditation readiness.',
    kpis: [
      { label: 'Active Enrollment (Demo)', value: '4,820', note: '6 Engineering & PG Programs' },
      { label: 'Fee Ledger Integrity', value: '64-bit Paise', note: 'Zero floating-point drift' },
      { label: 'Tenant Isolation', value: 'Dedicated DB', note: 'DPDP-aligned schema boundary' },
    ],
    activities: [
      { title: 'Semester fee reconciliation summary generated', status: 'Verified' },
      { title: 'NAAC AQAR criteria evidence vault synced', status: 'Audit Ready' },
    ],
  },
  {
    id: 'principal',
    label: 'Principal',
    consolePath: 'principal-desk',
    summary: 'Daily visibility into attendance trends, NBA CO-PO attainment, faculty workload, and approvals.',
    kpis: [
      { label: 'Daily Attendance (Demo)', value: '93.4%', note: 'Across 8 academic departments' },
      { label: 'NBA CO-PO Attainment', value: '2.74 / 3.0', note: 'Direct + indirect matrix' },
      { label: 'Pending Workflow Approvals', value: '14', note: 'SLA escalation tracked' },
    ],
    activities: [
      { title: 'Sem-VI Exam Hall Tickets approved for release', status: '1,140 Issued' },
      { title: 'Departmental timetable verification completed', status: 'Synced' },
    ],
  },
  {
    id: 'admin',
    label: 'Administrator',
    consolePath: 'registrar-admin',
    summary: 'Admissions intake, timetable setup, role permissions, and campus turnstile configuration.',
    kpis: [
      { label: 'New Admissions (Demo)', value: '640', note: 'Document KYC verified' },
      { label: 'Active RBAC Roles', value: '12', note: 'Row-level tenancy enforced' },
      { label: 'Turnstile Gate Nodes', value: 'Online', note: 'RFID & Biometric sync' },
    ],
    activities: [
      { title: 'Batch student roll numbers generated for FY B.Tech', status: 'Completed' },
      { title: 'Faculty & HOD permission scopes updated', status: 'Logged' },
    ],
  },
  {
    id: 'teacher',
    label: 'Teacher',
    consolePath: 'faculty-workspace',
    summary: 'Fast classroom attendance, internal marks entry, CO-PO question tagging, and timetable view.',
    kpis: [
      { label: 'Assigned Courses (Demo)', value: '4', note: 'CSE & Data Structures' },
      { label: 'Today Lectures', value: '3 Slots', note: 'Lab + Theory scheduled' },
      { label: 'Marks Entry Status', value: '92%', note: 'Mid-Sem internal assessment' },
    ],
    activities: [
      { title: 'Bloom taxonomy CO mapping saved for Unit Test 2', status: 'Submitted' },
      { title: 'Morning attendance roster marked for CS-301', status: 'Synced' },
    ],
  },
  {
    id: 'accountant',
    label: 'Accountant',
    consolePath: 'accounts-ledger',
    summary: 'Double-entry Paise ledger, scholarship/TFW adjustments, hostel mess rebates, and audit exports.',
    kpis: [
      { label: 'Daily Receipts (Demo)', value: '₹18,45,000', note: 'UPI & NEFT vouchers' },
      { label: 'Scholarship Claims', value: '612', note: 'TFW & Govt quota mapped' },
      { label: 'Ledger Balance Check', value: '100%', note: 'Double-entry verified' },
    ],
    activities: [
      { title: 'Hostel mess leave rebates auto-credited to ledger', status: 'Balanced' },
      { title: 'Monthly GST & fee register exported for audit', status: 'Ready' },
    ],
  },
  {
    id: 'student',
    label: 'Student',
    consolePath: 'student-portal',
    summary: 'Self-service access to attendance, timetables, fee receipts, exam hall tickets, and placement drives.',
    kpis: [
      { label: 'Attendance Standing (Demo)', value: '86.5%', note: 'Above 75% exam threshold' },
      { label: 'Fee Status', value: 'Cleared', note: 'Digital receipt available' },
      { label: 'NEP ABC Credits', value: '84', note: 'Academic Bank mapped' },
    ],
    activities: [
      { title: 'Sem-VI QR Exam Hall Ticket unlocked for download', status: 'Available' },
      { title: 'Campus placement drive eligibility confirmed', status: 'Eligible' },
    ],
  },
  {
    id: 'parent',
    label: 'Parent',
    consolePath: 'parent-portal',
    summary: 'Clear visibility into ward attendance, fee due schedules, exam results, and campus notices.',
    kpis: [
      { label: 'Monthly Attendance (Demo)', value: '88.0%', note: 'Real-time gate & class log' },
      { label: 'Upcoming Fee Due', value: '₹0', note: 'Current term settled' },
      { label: 'Institutional Notices', value: '2 New', note: 'Exam schedule published' },
    ],
    activities: [
      { title: 'Semester fee payment receipt delivered', status: 'Verified' },
      { title: 'Parent-faculty academic review notice posted', status: 'Unread' },
    ],
  },
];

export const CAMPUSONE_BENEFITS = [
  {
    title: 'Centralized Institutional Operations',
    description: 'Replace disconnected spreadsheets and departmental silos with one unified ERP database.',
  },
  {
    title: 'Clear Academic Visibility',
    description: 'Track course outcomes, attendance standing, and examination progress from a single console.',
  },
  {
    title: 'Simplified Fee Administration',
    description: 'Eliminate floating-point rounding drift using strict 64-bit integer Paise double-entry ledgers.',
  },
  {
    title: 'Granular Role-Based Access',
    description: 'Provide tailored permissions for owners, principals, faculty, accountants, students, and parents.',
  },
  {
    title: 'Structured Communication',
    description: 'Deliver timely notices, fee alerts, and exam updates through reliable background queues.',
  },
  {
    title: 'Audit-Ready Operational Reporting',
    description: 'Compile structured NBA, NAAC, and financial reports without last-minute manual data gathering.',
  },
];

export const CAMPUSONE_FAQ: AccordionItem[] = [
  {
    id: 'co-deploy',
    question: 'Can CampusOne be deployed on our institution server or dedicated cloud?',
    answer:
      'Yes. CampusOne supports dedicated cloud deployment with physical per-institution database isolation, as well as on-premise deployment depending on institutional IT policy.',
  },
  {
    id: 'co-migration',
    question: 'How is existing student and fee data migrated from legacy software or Excel?',
    answer:
      'During onboarding, our engineering team validates and imports your existing student rosters, fee heads, and historical balances through structured migration scripts.',
  },
  {
    id: 'co-demo-live',
    question: 'Is the console shown on this page connected to a live college database?',
    answer:
      'No. All metrics and records shown on this website are illustrative demonstration data only. During a scheduled demo, we walk you through the live application environment.',
  },
];
