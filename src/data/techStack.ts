export const TECH_STACK_ITEMS: string[] = [
  'React',
  'Angular',
  'TypeScript',
  'Node.js',
  'Express',
  'React Native',
  'Tauri Desktop',
  'Kysely',
  'PostgreSQL & Prisma',
  'MongoDB',
  'ESP32 MQTT (IoT)',
  'BullMQ',
  'Meta WhatsApp Cloud API',
  'Docker & Cloud VPS',
];

export interface TechCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'layout' | 'server' | 'smartphone' | 'database' | 'cloud' | 'cpu';
  items: string[];
}

export const TECH_STACK_CATEGORIES: TechCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Modern reactive web & desktop interfaces',
    iconName: 'layout',
    items: ['React', 'TypeScript', 'Angular', 'Tauri Desktop', 'HTML5 & Modern CSS'],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'High-concurrency APIs & async queues',
    iconName: 'server',
    items: ['Node.js', 'Express', 'REST APIs', 'BullMQ', 'Python'],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    subtitle: 'Cross-platform iOS & Android apps',
    iconName: 'smartphone',
    items: ['React Native', 'Mobile QR / NFC Passes', 'Responsive PWA'],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Multi-tenant & high-integrity data stores',
    iconName: 'database',
    items: ['PostgreSQL', 'MongoDB', 'Prisma ORM', 'Kysely Query Builder'],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    subtitle: 'Reliable deployment & infrastructure',
    iconName: 'cloud',
    items: ['Vercel', 'Docker', 'Cloud VPS', 'CI/CD Pipelines'],
  },
  {
    id: 'iot',
    title: 'IoT & Integrations',
    subtitle: 'Hardware gateways & messaging APIs',
    iconName: 'cpu',
    items: ['ESP32 MQTT', 'Wiegand / OSDP Turnstiles', 'Meta WhatsApp Cloud API', 'Razorpay UPI'],
  },
];

export interface ProcessStep {
  stepNumber: string;
  title: string;
  phase: string;
  description: string;
  deliverable: string;
}

export const DEVELOPMENT_PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Discovery',
    phase: 'Align & Scope',
    description: 'Deep-dive into institutional or business workflows, bottlenecks, compliance rules, and user goals.',
    deliverable: 'Requirements & Scope Brief',
  },
  {
    stepNumber: '02',
    title: 'Planning',
    phase: 'Architecture',
    description: 'Define system architecture, tenant isolation boundaries, API contracts, and sprint milestones.',
    deliverable: 'Technical Blueprint & Roadmap',
  },
  {
    stepNumber: '03',
    title: 'Design',
    phase: 'Interface & UX',
    description: 'Craft clean component systems, role-based user journeys, and responsive interactive prototypes.',
    deliverable: 'Interactive UI Prototype',
  },
  {
    stepNumber: '04',
    title: 'Development',
    phase: 'Engineering',
    description: 'Build type-safe frontend, scalable backend APIs, mobile clients, and hardware integrations in modular sprints.',
    deliverable: 'Production Codebase',
  },
  {
    stepNumber: '05',
    title: 'Testing',
    phase: 'Quality & Security',
    description: 'Automated unit, API, security, accessibility, and multi-device responsive verification before release.',
    deliverable: 'Verified QA Sign-off',
  },
  {
    stepNumber: '06',
    title: 'Deployment',
    phase: 'Go-Live',
    description: 'Zero-downtime cloud rollout, environment security headers, domain SSL, and team onboarding.',
    deliverable: 'Live Production Release',
  },
  {
    stepNumber: '07',
    title: 'Support',
    phase: 'Long-Term Care',
    description: 'Continuous monitoring, security patching, performance tuning, and iterative feature evolution.',
    deliverable: 'Ongoing Engineering Partnership',
  },
];
