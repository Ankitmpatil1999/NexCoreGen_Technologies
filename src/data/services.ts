export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  badge: string;
  badgeClass: 'badge-tech-blue' | 'badge-tech-green' | 'badge-tech-amber';
  iconName: 'code' | 'smartphone' | 'layers' | 'cloud' | 'palette' | 'server' | 'compass' | 'headphones';
  iconBg: string;
  iconColor: string;
  highlights: string[];
  featured?: boolean;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    description:
      'High-performance business websites, enterprise portals, and full-stack web applications engineered for speed, SEO, and reliability.',
    badge: 'Full-Stack Web',
    badgeClass: 'badge-tech-blue',
    iconName: 'code',
    iconBg: 'rgba(37, 99, 235, 0.14)',
    iconColor: '#3B82F6',
    highlights: ['Enterprise Web Portals', 'React & TypeScript SPAs', 'Core Web Vitals Focus'],
    featured: true,
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    description:
      'Cross-platform Android and iOS applications with offline-ready UX, real-time sync, and QR/NFC hardware integrations.',
    badge: 'iOS & Android',
    badgeClass: 'badge-tech-blue',
    iconName: 'smartphone',
    iconBg: 'rgba(6, 182, 212, 0.14)',
    iconColor: '#06B6D4',
    highlights: ['React Native Apps', 'QR & NFC Access Flows', 'Push & Telemetry Sync'],
    featured: true,
  },
  {
    id: 'custom-software-development',
    title: 'Custom Software Development',
    description:
      'Tailored operational software built around your exact workflows—from institutional ERPs and CRMs to automated billing pipelines.',
    badge: 'Bespoke Systems',
    badgeClass: 'badge-tech-blue',
    iconName: 'layers',
    iconBg: 'rgba(37, 99, 235, 0.14)',
    iconColor: '#60A5FA',
    highlights: ['Workflow Automation', 'Role-Based Consoles', 'Legacy Data Migration'],
    featured: true,
  },
  {
    id: 'saas-development',
    title: 'SaaS Product Development',
    description:
      'Multi-tenant cloud software engineered from architecture to launch—complete with tenant isolation, subscriptions, and analytics.',
    badge: 'Multi-Tenant SaaS',
    badgeClass: 'badge-tech-green',
    iconName: 'cloud',
    iconBg: 'rgba(16, 185, 129, 0.14)',
    iconColor: '#10B981',
    highlights: ['Database-Level Isolation', 'Subscription & Billing', 'Admin Command Center'],
    featured: true,
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    description:
      'Structured design systems, interactive prototypes, and accessible interfaces crafted for complex business software and consumer apps.',
    badge: 'Design Systems',
    badgeClass: 'badge-tech-amber',
    iconName: 'palette',
    iconBg: 'rgba(14, 165, 233, 0.14)',
    iconColor: '#38BDF8',
    highlights: ['Reusable Component Kits', 'Interactive Prototyping', 'WCAG AA Accessibility'],
  },
  {
    id: 'api-backend',
    title: 'API & Backend Development',
    description:
      'Secure, high-concurrency REST APIs, async BullMQ job workers, and strict relational/document database architectures.',
    badge: 'High Concurrency',
    badgeClass: 'badge-tech-blue',
    iconName: 'server',
    iconBg: 'rgba(99, 102, 241, 0.14)',
    iconColor: '#818CF8',
    highlights: ['Node.js & Python APIs', 'BullMQ Async Workers', 'PostgreSQL & MongoDB'],
  },
  {
    id: 'it-consulting',
    title: 'IT Consulting',
    description:
      'Technical architecture reviews, cloud infrastructure planning, security hardening, and product roadmap advisory for growing teams.',
    badge: 'Architecture',
    badgeClass: 'badge-tech-amber',
    iconName: 'compass',
    iconBg: 'rgba(245, 158, 11, 0.14)',
    iconColor: '#F59E0B',
    highlights: ['System Audits', 'Cloud Cost & Scaling', 'Security Hardening'],
  },
  {
    id: 'maintenance-support',
    title: 'Maintenance & Support',
    description:
      'Ongoing production monitoring, security patching, database optimization, and iterative feature releases after launch.',
    badge: 'Long-Term Care',
    badgeClass: 'badge-tech-green',
    iconName: 'headphones',
    iconBg: 'rgba(16, 185, 129, 0.14)',
    iconColor: '#34D399',
    highlights: ['Proactive Monitoring', 'Security Patching', 'Iterative Upgrades'],
  },
];
