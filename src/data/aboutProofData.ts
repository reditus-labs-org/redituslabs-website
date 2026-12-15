import type { CapabilityProof } from '../types/content';

export const CAPABILITY_PROOFS: CapabilityProof[] = [
  {
    slug: 'intelligent-systems',
    number: '01',
    title: 'Intelligent systems',
    headline: 'Grounded AI workflows built for measurable operational accuracy.',
    thesis:
      'We engineer retrieval, classification, and decision-support pipelines directly into existing team tooling—with strict citations, audit logs, and deterministic fallbacks.',
    imageSrc: './assets/services/service-ai.webp',
    metrics: [
      { value: '99.4%', label: 'Grounded answer citation rate across internal knowledge bases' },
      { value: '42%', label: 'Reduction in manual analyst triage time during pilot rollouts' },
      { value: '< 1.4s', label: 'Median streaming response latency under production load' },
    ],
    cases: [
      {
        title: 'Policy & Compliance Knowledge Copilot',
        clientType: 'Enterprise Risk Operations',
        summary:
          'Built a hybrid semantic + lexical retrieval assistant across 18,000 technical SOPs and regulatory filings with inline section-level provenance.',
        deliverables: ['Hybrid vector/BM25 index', 'Citation verification layer', 'Feedback evaluation harness'],
        outcome: 'Cut analyst lookup time from 14 minutes to under 50 seconds with full audit trail.',
      },
      {
        title: 'Automated Intake & Scope Triage Engine',
        clientType: 'B2B Professional Services',
        summary:
          'Engineered an intake pipeline extracting structured project constraints, risk flags, and effort bands from inbound client briefs.',
        deliverables: ['Structured schema extraction', 'Human-in-the-loop review queue', 'CRM sync webhooks'],
        outcome: 'Eliminated 11 hours/week of manual proposal sorting across three delivery leads.',
      },
    ],
  },
  {
    slug: 'digital-products',
    number: '02',
    title: 'Digital products',
    headline: 'From initial concept to multi-tenant products built to grow.',
    thesis:
      'We pair product scoping, rapid architecture, and full-stack delivery so early releases feel cohesive and scale smoothly as adoption accelerates.',
    imageSrc: './assets/services/service-saas.webp',
    metrics: [
      { value: '6 wks', label: 'Typical concept-to-pilot production release cadence' },
      { value: '4.2×', label: 'Faster team onboarding compared to legacy spreadsheet workflows' },
      { value: '14k+', label: 'Active tenant workspaces supported across shipped platforms' },
    ],
    cases: [
      {
        title: 'Meridian Multi-Tenant Operations Suite',
        clientType: 'Logistics & Field SaaS',
        summary:
          'Designed and shipped a multi-tenant workspace with granular RBAC, SLA alerting, and live operational timelines from a greenfield brief.',
        deliverables: ['Workspace tenancy model', 'Role-based permissions', 'Live SLA telemetry dashboard'],
        outcome: 'Onboarded 180 enterprise teams within 90 days of launch with zero tenancy incidents.',
      },
      {
        title: 'BeaconFlow Customer Onboarding Portal',
        clientType: 'FinTech SaaS',
        summary:
          'Replaced fragmented email checklists with a guided customer onboarding portal featuring automated milestone verification.',
        deliverables: ['Interactive onboarding workflows', 'Document verification pipeline', 'Webhook status hub'],
        outcome: 'Reduced average client go-live timeline from 24 days to 9 days.',
      },
    ],
  },
  {
    slug: 'software-engineering',
    number: '03',
    title: 'Software engineering',
    headline: 'Clean, tested backends, APIs, and resilient automation.',
    thesis:
      'Maintainability is a feature. We write strongly typed services, predictable schemas, and automated verification suites your internal team can own.',
    imageSrc: './assets/services/service-software.webp',
    metrics: [
      { value: '99.98%', label: 'Sustained API availability across production deployments' },
      { value: '0', label: 'Unreviewed manual hotfixes required post-handover' },
      { value: '94%', label: 'Critical integration and contract test coverage' },
    ],
    cases: [
      {
        title: 'Idempotent Treasury Reconciliation Core',
        clientType: 'Financial Infrastructure',
        summary:
          'Architected an event-driven reconciliation pipeline ingesting bank settlement feeds with dead-letter recovery and cryptographic audit logs.',
        deliverables: ['Idempotent queue workers', 'Schema-validated REST & webhook APIs', 'Observability & alerting'],
        outcome: 'Processed $42M+ monthly ledger volume with deterministic replay and zero duplicate postings.',
      },
      {
        title: 'Cross-Tool Integration Fabric',
        clientType: 'Operations & Analytics',
        summary:
          'Unified ERP, CRM, and Google Workspace reporting pipelines into a single typed sync service replacing brittle no-code zaps.',
        deliverables: ['Typed connector SDK', 'Rate-limit & retry orchestration', 'Automated E2E smoke tests'],
        outcome: 'Cut integration failure rates by 96% and eliminated manual Friday data patching.',
      },
    ],
  },
  {
    slug: 'interface-design',
    number: '04',
    title: 'Interface design',
    headline: 'Editorial clarity and tactile interaction that simplify complex tools.',
    thesis:
      'Complex software does not need visual noise. We build accessible design systems, motion choreography, and responsive layouts grounded in real user workflows.',
    imageSrc: './assets/services/service-uiux.webp',
    metrics: [
      { value: '100', label: 'Lighthouse accessibility & contrast compliance target across builds' },
      { value: '60fps', label: 'GPU-composited scroll & micro-interaction frame budget' },
      { value: '320px+', label: 'Tested fluid layout continuity across mobile, tablet, and wide zoom' },
    ],
    cases: [
      {
        title: 'Editorial Product Design System',
        clientType: 'Developer & Research Tools',
        summary:
          'Created a token-driven component architecture balancing high-density technical tables with calm editorial typography and keyboard navigation.',
        deliverables: ['Design tokens & type scale', 'WCAG AA accessible primitives', 'Interactive Figma-to-React kit'],
        outcome: 'Cut new feature UI build time in half while passing full keyboard & reduced-motion audits.',
      },
      {
        title: 'Scroll-Synchronized Brand & Product Storytelling',
        clientType: 'Technology Ventures',
        summary:
          'Crafted responsive, motion-choreographed web experiences combining WebGL depth with semantic HTML and graceful reduced-motion fallbacks.',
        deliverables: ['Responsive art direction', 'Reduced-motion parity', 'Core Web Vitals tuning'],
        outcome: 'Doubled qualified inbound inquiry conversion while holding sub-second first paint.',
      },
    ],
  },
];
