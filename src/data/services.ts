export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  badge: string;
  badgeClass: 'badge-tech-blue' | 'badge-tech-green' | 'badge-tech-amber';
  iconName: 'code' | 'smartphone' | 'cloud' | 'palette' | 'server' | 'headphones';
  iconBg: string;
  iconColor: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    description:
      'Modern, responsive and high-converting business websites, custom web applications, and customer portals.',
    badge: 'Full-Stack Web',
    badgeClass: 'badge-tech-blue',
    iconName: 'code',
    iconBg: '#F3E8FF',
    iconColor: '#9333EA',
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    description:
      'High-performance Android and iOS native & cross-platform applications with intuitive user experience.',
    badge: 'iOS & Android',
    badgeClass: 'badge-tech-blue',
    iconName: 'smartphone',
    iconBg: '#E0F2FE',
    iconColor: '#0284C7',
  },
  {
    id: 'saas-development',
    title: 'SaaS Development',
    description:
      'Scalable cloud-based SaaS software with multi-tenant architecture, automated subscription billing, and dashboards.',
    badge: 'Multi-Tenant',
    badgeClass: 'badge-tech-green',
    iconName: 'cloud',
    iconBg: '#DCFCE7',
    iconColor: '#16A34A',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Product Design',
    description:
      'Clean, world-class user interfaces and wireframes that delight users and maximize conversion rates.',
    badge: 'Design System',
    badgeClass: 'badge-tech-amber',
    iconName: 'palette',
    iconBg: '#FEF3C7',
    iconColor: '#D97706',
  },
  {
    id: 'api-backend',
    title: 'API & Backend Solutions',
    description:
      'Secure, high-concurrency microservices, REST APIs, and database architectures using Node.js & Python.',
    badge: 'High Concurrency',
    badgeClass: 'badge-tech-blue',
    iconName: 'server',
    iconBg: '#FCE7F3',
    iconColor: '#DB2777',
  },
  {
    id: 'maintenance-support',
    title: 'Maintenance & Support',
    description:
      '24/7 server monitoring, performance tuning, security patches, and ongoing continuous feature updates.',
    badge: '24/7 SLA',
    badgeClass: 'badge-tech-green',
    iconName: 'headphones',
    iconBg: '#EDE9FE',
    iconColor: '#7C3AED',
  },
];
