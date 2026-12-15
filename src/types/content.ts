export interface NavItem {
  href: string;
  label: string;
}

export type SocialPlatform = 'instagram' | 'linkedin' | 'x';

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export type CapabilitySlug =
  | 'intelligent-systems'
  | 'digital-products'
  | 'software-engineering'
  | 'interface-design';

export interface CapabilityItem {
  slug: CapabilitySlug;
  title: string;
}

export interface ProofCase {
  title: string;
  clientType: string;
  summary: string;
  deliverables: string[];
  outcome: string;
}

export interface CapabilityProof {
  slug: CapabilitySlug;
  number: string;
  title: string;
  headline: string;
  thesis: string;
  imageSrc: string;
  metrics: Array<{ value: string; label: string }>;
  cases: ProofCase[];
}

export interface BlogArticle {
  slug: string;
  fileNumber?: string;
  tabLabel?: string;
  category: 'Intelligent Systems' | 'Product & SaaS' | 'Engineering' | 'Design Systems';
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  role: string;
  takeaways: string[];
  body: string[];
}

export interface SaasProject {
  id: string;
  name: string;
  category: 'B2B SaaS' | 'AI SaaS' | 'Workflow Platform';
  status: string;
  tagline: string;
  problem: string;
  solution: string;
  stack: string[];
  metrics: Array<{ value: string; label: string }>;
  imageSrc: string;
}

export interface ServiceItem {
  titleLines: string[];
  description: string;
  imageSrc: string;
  href?: string;
  ctaLabel?: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface PrincipleItem {
  title: string;
  description: string;
}

export interface MissionStatement {
  title: string;
  description: string;
}

export interface InquiryPayload {
  name: string;
  email: string;
  message: string;
  website?: string;
}

export interface InquiryResponse {
  ok?: boolean;
  error?: string;
}

export type FormSubmissionState = 'idle' | 'pending' | 'success' | 'error';

export interface CaseStudy {
  number: number;
  slug: string;
  tag: string;
  title: string;
  client: string;
  year: string;
  timeline: string;
  challengeBrief: string;
  systemBrief: string;
  outcomeBrief: string;
  summary: string;
  challengeDetail: string[];
  architectureDetail: string[];
  deliverables: string[];
  metrics: Array<{ value: string; label: string }>;
  stack: string[];
}
