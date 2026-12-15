import type { CapabilitySlug } from '../types/content';

export interface AboutMetricCard {
  index: string;
  label: string;
  value: string;
  variant: 'dark' | 'light' | 'wide';
}

export interface TeamMemberSlot {
  name: string;
  role: string;
  handle: string;
  imageSrc: string;
  /** Grid placement slot mirroring the asymmetric 4x4 Swiss team poster. */
  placement: 'top-right' | 'mid-center' | 'bottom-left' | 'bottom-right';
}

export const ABOUT_HERO_IMAGE = {
  src: './assets/about/about-hero-studio.webp',
  alt: 'Alpine skier wearing black helmet and mirrored amber goggles overlooking snowy peaks',
};

export const ABOUT_EDITORIAL_CONTENT = {
  paragraphs: [
    'Reditus Labs began as a focused engineering practice dedicated to turning ambiguous product ideas into durable software systems. From early technical prototypes to production AI platforms, we build technology with architectural clarity and craft.',
    'We partner closely with founders and product teams across intelligent systems, full-stack web applications, workflow automation, and interface design — uniting creative exploration with disciplined systems engineering.',
    'From initial discovery sprints and design validation to scalable multi-tenant architectures, our multidisciplinary builders stay embedded after launch so every product keeps evolving with real-world feedback.',
  ],
  readMoreLabel: 'READ MORE',
  storyImage: {
    src: './assets/about/about-story-bw.webp',
    alt: 'Monochrome architectural photograph of Reditus Labs studio',
  },
  manifestoLead: 'We bring together the perfect blend of deep technical ',
  manifestoHighlightOne: 'expertise',
  manifestoMid: ', beautiful ',
  manifestoHighlightTwo: 'design',
  manifestoEnd: ' and optimised ',
  manifestoHighlightThree: 'usability',
  metrics: [
    { index: '01', label: 'Years Engineering', value: '5+', variant: 'dark' },
    { index: '02', label: 'Team Builders', value: '24+', variant: 'light' },
    { index: '03', label: 'Core Practice Areas', value: '04', variant: 'wide' },
    { index: '04', label: 'Shipped Releases', value: '60+', variant: 'dark' },
  ] as AboutMetricCard[],
  capabilityQuickLinks: [
    { number: '01', title: 'Intelligent systems', slug: 'intelligent-systems' as CapabilitySlug },
    { number: '02', title: 'Digital products', slug: 'digital-products' as CapabilitySlug },
    { number: '03', title: 'Software engineering', slug: 'software-engineering' as CapabilitySlug },
    { number: '04', title: 'Interface design', slug: 'interface-design' as CapabilitySlug },
  ],
};

export const ABOUT_TEAM_MEMBERS: TeamMemberSlot[] = [
  {
    name: 'Aarav Nair',
    role: 'Systems Architect',
    handle: '@Redituslabs',
    imageSrc: './assets/about/team-1.webp',
    placement: 'top-right',
  },
  {
    name: 'Meera Kapoor',
    role: 'Founding Designer',
    handle: '@Redituslabs',
    imageSrc: './assets/about/team-2.webp',
    placement: 'mid-center',
  },
  {
    name: 'Rohan Verma',
    role: 'Principal Engineer',
    handle: '@Redituslabs',
    imageSrc: './assets/about/team-3.webp',
    placement: 'bottom-left',
  },
  {
    name: 'Ananya Rao',
    role: 'Product Lead',
    handle: '@Redituslabs',
    imageSrc: './assets/about/team-4.webp',
    placement: 'bottom-right',
  },
];
