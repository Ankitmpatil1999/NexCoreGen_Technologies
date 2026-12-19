import { type AccordionItem } from '../../components/ui/Feedback';

export const ADMISSIONZEN_PROBLEMS = [
  {
    title: 'High-Volume Admission Inquiries',
    description: 'Manual spreadsheet imports of 5,000+ student leads previously caused slow processing and duplicate phone records.',
  },
  {
    title: 'Fragmented Lead Tracking',
    description: 'Counselors lacked a single status pipeline to track new inquiries, follow-ups, campus visits, and conversions.',
  },
  {
    title: 'Delayed Follow-Up Management',
    description: 'Manual calling and copy-paste messaging created slow response times during peak admission seasons.',
  },
  {
    title: 'WhatsApp Rate-Limit Bottlenecks',
    description: 'Unthrottled bulk broadcasts risked Meta API rate-limit errors and undelivered admission reminders.',
  },
  {
    title: 'Counselor Data Isolation & Reporting',
    description: 'Institutions needed strict backend privacy so counselors only access their assigned leads while managers view full conversion reports.',
  },
];

export const ADMISSIONZEN_PIPELINE = [
  { step: '01', title: 'Lead Capture & Bulk Ingest', detail: '1-tap inquiry portal or streaming CSV/Excel upload with E.164 phone deduplication.' },
  { step: '02', title: 'IDOR-Protected Assignment', detail: 'Leads are assigned to specific counselors with backend-enforced access boundaries.' },
  { step: '03', title: 'Queued WhatsApp Outreach', detail: 'BullMQ dispatches personalized Meta Cloud API templates at controlled throughput.' },
  { step: '04', title: 'Counselor Follow-Up', detail: 'Mobile-friendly CRM tracks call outcomes, status updates, and campus visit bookings.' },
  { step: '05', title: 'Admission Reporting', detail: 'Managers monitor conversion funnels, counselor activity, and remaining seat quotas.' },
];

export const ADMISSIONZEN_SCOPE = {
  delivered: [
    'Streaming bulk Excel & CSV lead ingestion engine (5,000+ rows normalized & deduplicated)',
    'Meta WhatsApp Cloud API broadcast integration with BullMQ rate-limited queues',
    'Backend-enforced IDOR Privacy Shield preventing cross-counselor lead access',
    'Mobile-first counselor workspace & public 1-tap student inquiry portal',
    'MongoDB compound indexes for fast phone deduplication and audit logging',
  ],
  inProgress: [
    'Conversational WhatsApp AI assistant for course eligibility & campus visit booking',
    'Integrated application fee collection workflow & automated payment receipts',
    'Expanded multi-counselor conversion analytics & daily executive summaries',
  ],
};

export const ADMISSIONZEN_TECH = [
  {
    layer: 'Frontend & Mobile Experience',
    summary: 'Responsive React & TypeScript workspace designed for fast counselor use on desktop and mobile devices.',
    items: ['React 19', 'TypeScript', 'Mobile-First CRM UI'],
  },
  {
    layer: 'Backend & Queue Processing',
    summary: 'Node.js and Express API paired with BullMQ worker queues to send high-volume WhatsApp messages reliably.',
    items: ['Node.js', 'Express', 'BullMQ Workers', 'HMAC SHA-256 Webhooks'],
  },
  {
    layer: 'Database & Messaging APIs',
    summary: 'MongoDB indexed storage for deduplicated student records connected directly to the official Meta WhatsApp Cloud API.',
    items: ['MongoDB', 'Meta WhatsApp Cloud API', 'Streaming CSV/Excel Parser'],
  },
];

export const ADMISSIONZEN_FAQ: AccordionItem[] = [
  {
    id: 'az-ownership',
    question: 'Is AdmissionZen a ready-made off-the-shelf SaaS or a client project?',
    answer:
      'AdmissionZen is a client-commissioned custom CRM project currently in active sprint development. We showcase its architecture to demonstrate our capability in building high-throughput custom CRMs and WhatsApp automation systems.',
  },
  {
    id: 'az-sim',
    question: 'Does the WhatsApp Broadcast Simulator on this page send real messages?',
    answer:
      'No. The simulator is a client-side demonstration only and does not connect to live student data or trigger real WhatsApp messages.',
  },
  {
    id: 'az-custom',
    question: 'Can NexCoreGen build a similar admission or sales CRM for our organization?',
    answer:
      'Yes. Submit your requirements in the inquiry form below and our engineering team will scope a custom architecture tailored to your lead volume and communication channels.',
  },
];
