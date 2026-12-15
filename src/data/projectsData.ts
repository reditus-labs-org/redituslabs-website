import type { SaasProject } from '../types/content';

export const SAAS_PROJECTS: SaasProject[] = [
  {
    id: 'meridian-ops',
    name: 'Meridian Ops',
    category: 'B2B SaaS',
    status: 'Production · 14k+ workspaces',
    tagline: 'Multi-tenant operations & SLA intelligence platform for distributed field teams.',
    problem:
      'Regional operations managers tracked dispatch SLAs across disconnected spreadsheets, delaying breach escalations by hours.',
    solution:
      'Engineered a unified multi-tenant SaaS portal with live SLA countdown boards, role-based escalation rules, and real-time mobile field updates.',
    stack: ['React', 'TypeScript', 'PostgreSQL', 'Event Workers', 'RBAC'],
    metrics: [
      { value: '38%', label: 'Faster SLA breach resolution' },
      { value: '180+', label: 'Enterprise teams onboarded' },
      { value: '99.97%', label: 'Sustained uptime' },
    ],
    imageSrc: './assets/services/service-saas.webp',
  },
  {
    id: 'verve-ledger',
    name: 'VerveLedger',
    category: 'B2B SaaS',
    status: 'Production · Series A FinTech',
    tagline: 'Automated treasury reconciliation and multi-entity payout orchestration.',
    problem:
      'Finance teams spent four days every month matching settlement CSVs against internal invoice ledgers.',
    solution:
      'Built an idempotent ingestion and matching engine with exception triage UI, deterministic ledger replay, and audit-ready export views.',
    stack: ['TypeScript', 'Node.js', 'Queues', 'PostgreSQL', 'Audit Ledger'],
    metrics: [
      { value: '$42M+', label: 'Monthly reconciled volume' },
      { value: '99.95%', label: 'Webhook delivery reliability' },
      { value: '82%', label: 'Less manual close effort' },
    ],
    imageSrc: './assets/services/service-software.webp',
  },
  {
    id: 'kestrel-studio',
    name: 'Kestrel Studio',
    category: 'AI SaaS',
    status: 'Production · Product Teams',
    tagline: 'Collaborative technical spec, architecture review, and release readiness workspace.',
    problem:
      'Product specs, architecture decisions, and QA sign-offs drifted out of sync across chat threads and documents.',
    solution:
      'Shipped a structured workspace combining live multiplayer editing, grounded AI spec gap checks, and milestone readiness gates.',
    stack: ['React', 'CRDT Sync', 'Hybrid RAG', 'TypeScript', 'Design System'],
    metrics: [
      { value: '4.2×', label: 'Faster spec-to-ship cycle' },
      { value: '99.4%', label: 'Cited requirement traceability' },
      { value: '< 45ms', label: 'P95 interaction response' },
    ],
    imageSrc: './assets/services/service-ai.webp',
  },
  {
    id: 'beacon-flow',
    name: 'BeaconFlow',
    category: 'Workflow Platform',
    status: 'Production · SaaS Onboarding',
    tagline: 'Automated client onboarding, connector health, and integration workflow hub.',
    problem:
      'Customer implementation teams lost weeks chasing credentials, API mapping sheets, and webhook setup.',
    solution:
      'Created a self-serve onboarding portal with guided schema mapping, live test sandboxes, and automated status notifications.',
    stack: ['React', 'REST/Webhooks', 'Automation Engine', 'TypeScript'],
    metrics: [
      { value: '120+', label: 'Supported tool connectors' },
      { value: '60%', label: 'Lower onboarding drop-off' },
      { value: '9 days', label: 'Median customer go-live' },
    ],
    imageSrc: './assets/services/service-automation.webp',
  },
];
