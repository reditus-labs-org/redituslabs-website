import type {
  CapabilityItem,
  MissionStatement,
  NavItem,
  PrincipleItem,
  ProcessStep,
  ServiceItem,
  SocialLink,
} from '../types/content';

export const CONTACT_EMAIL = 'redituslabs@gmail.com';

export const NAV_ITEMS: NavItem[] = [
  { href: '#home', label: 'Home' },
  { href: '#/about', label: 'About Us' },
  { href: '#services', label: 'Capabilities' },
  { href: '#process', label: 'Process' },
  { href: '#/case-studies', label: 'Case Studies' },
  { href: '#/blog', label: 'Blog' },
  { href: '#contact', label: 'Contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/redituslabs/' },
  { platform: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/redituslabs/' },
  { platform: 'x', label: 'X', href: 'https://x.com/redituslabs' },
];

export const CAPABILITIES: CapabilityItem[] = [
  { slug: 'intelligent-systems', title: 'Intelligent systems' },
  { slug: 'digital-products', title: 'Digital products' },
  { slug: 'software-engineering', title: 'Software engineering' },
  { slug: 'interface-design', title: 'Interface design' },
];

export const MISSION_STATEMENTS: MissionStatement[] = [
  {
    title: 'Our mission',
    description:
      'To design, engineer, and evolve digital products and intelligent systems that solve real problems. We combine creative thinking with rigorous engineering to turn ideas into technology people trust and enjoy using.',
  },
  {
    title: 'Our vision',
    description:
      'To be a lab where emerging technology becomes practical, well-crafted, and human-centered, and where every product we ship keeps evolving with the people and businesses that use it.',
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    title: 'Craft over speed',
    description: 'We build things that last, not just things that ship.',
  },
  {
    title: 'Curiosity first',
    description: 'We explore emerging technology before it becomes obvious.',
  },
  {
    title: 'Design and engineering',
    description: 'Great experiences need strong systems underneath.',
  },
  {
    title: 'Built to evolve',
    description: 'Our products grow, adapt, and improve after launch.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    titleLines: ['AI & Intelligent', 'Systems'],
    description:
      'Custom AI features, assistants, and decision-support tools, built to fit your workflows and data instead of bolted on as a gimmick.',
    imageSrc: './assets/services/service-ai.webp',
  },
  {
    titleLines: ['SaaS & Product', 'Engineering'],
    description:
      'From first prototype to production platform. We shape the product, build the architecture, and scale it as your users grow.',
    imageSrc: './assets/services/service-saas.webp',
    href: '#/projects/saas',
    ctaLabel: 'View projects',
  },
  {
    titleLines: ['Web & Applications'],
    description:
      'Fast, accessible websites and applications across web and mobile, built on maintainable foundations.',
    imageSrc: './assets/services/service-web.webp',
  },
  {
    titleLines: ['Automation &', 'Integrations'],
    description:
      'We connect your tools, remove repetitive work, and turn manual processes into reliable, automated systems.',
    imageSrc: './assets/services/service-automation.webp',
  },
  {
    titleLines: ['Software', 'Engineering'],
    description:
      'Clean, tested, well-documented code. Backend services, APIs, and infrastructure our team can own and extend.',
    imageSrc: './assets/services/service-software.webp',
  },
  {
    titleLines: ['UI/UX & Digital', 'Experiences'],
    description:
      'Research-led interface and interaction design that makes complex products feel simple.',
    imageSrc: './assets/services/service-uiux.webp',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: 'Discover',
    description: 'Understand the problem, users, and constraints.',
  },
  {
    title: 'Design',
    description: 'Shape the experience and the system together.',
  },
  {
    title: 'Engineer',
    description: 'Build in tight, visible iterations.',
  },
  {
    title: 'Evolve',
    description: 'Measure, learn, and keep improving after launch.',
  },
];
