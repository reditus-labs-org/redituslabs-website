import type {
  MissionStatement,
  NavItem,
  PrincipleItem,
  ProcessStep,
  ServiceItem,
} from '../types/content';

export const CONTACT_EMAIL = 'redituslabs@gmail.com';

export const NAV_ITEMS: NavItem[] = [
  { href: '#about', label: 'The Lab' },
  { href: '#services', label: 'Capabilities' },
  { href: '#process', label: 'Process' },
  { href: '#contact', label: 'Contact' },
];

export const CAPABILITIES: string[] = [
  'Intelligent systems',
  'Digital products',
  'Software engineering',
  'Interface design',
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
    atlasX: 17,
    atlasY: 548,
  },
  {
    titleLines: ['SaaS & Product', 'Engineering'],
    description:
      'From first prototype to production platform. We shape the product, build the architecture, and scale it as your users grow.',
    atlasX: 170,
    atlasY: 548,
  },
  {
    titleLines: ['Web & Applications'],
    description:
      'Fast, accessible websites and applications across web and mobile, built on maintainable foundations.',
    atlasX: 327,
    atlasY: 548,
  },
  {
    titleLines: ['Automation &', 'Integrations'],
    description:
      'We connect your tools, remove repetitive work, and turn manual processes into reliable, automated systems.',
    atlasX: 17,
    atlasY: 694,
  },
  {
    titleLines: ['Software', 'Engineering'],
    description:
      'Clean, tested, well-documented code. Backend services, APIs, and infrastructure our team can own and extend.',
    atlasX: 172,
    atlasY: 694,
  },
  {
    titleLines: ['UI/UX & Digital', 'Experiences'],
    description:
      'Research-led interface and interaction design that makes complex products feel simple.',
    atlasX: 328,
    atlasY: 694,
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
