import type { CaseStudy } from '../types/content';

export const CASE_STUDIES: CaseStudy[] = [
  {
    number: 1,
    slug: 'meridian-grounded-retrieval',
    tag: 'intelligent systems',
    title: 'Grounded Claim Retrieval for Meridian Ops',
    client: 'Meridian Logistics',
    year: '2026',
    timeline: '8 weeks',
    challengeBrief: 'Manual SOP lookup across 42k PDFs delayed dispatch resolution.',
    systemBrief: 'Hybrid vector + BM25 pipeline with cited answer trace viewer.',
    outcomeBrief: '64% faster triage across 18 regional hubs.',
    summary:
      'Designed and shipped an enterprise retrieval engine that connects dispatcher queries directly to versioned standard operating procedures with inline citation verification.',
    challengeDetail: [
      'Meridian Logistics operated across 18 regional dispatch centers where compliance rules changed weekly. Operators previously searched nested PDF directories manually during live freight exceptions.',
      'Off-the-shelf semantic search missed SKU codes, regulatory clause identifiers, and hazardous-goods table rows, eroding operator trust within weeks of pilot testing.',
    ],
    architectureDetail: [
      'We built a three-stage ingestion and query pipeline combining structural PDF section chunking, dense vector similarity, and exact lexical BM25 scoring via reciprocal rank fusion.',
      'Every generated response streams through a schema validator that attaches clickable page coordinates and confidence deltas inside an inspector drawer.',
    ],
    deliverables: [
      'Deterministic table-aware document ingestion workers',
      'Hybrid vector + lexical retrieval gateway with trace logging',
      'Citation inspection sidebar inside dispatch operations UI',
    ],
    metrics: [
      { value: '64%', label: 'Reduction in average exception triage time' },
      { value: '99.2%', label: 'Citation alignment across audit fixtures' },
      { value: '310ms', label: 'Median p95 hybrid retrieval latency' },
    ],
    stack: ['TypeScript', 'React', 'PostgreSQL', 'pgvector', 'BM25', 'Node.js'],
  },
  {
    number: 2,
    slug: 'kestrel-multi-tenant-saas',
    tag: 'saas platform',
    title: 'Multi-Tenant Billing & Workspace Core for Kestrel',
    client: 'Kestrel Telemetry',
    year: '2026',
    timeline: '12 weeks',
    challengeBrief: 'Single-tenant pilot scripts blocked enterprise onboarding.',
    systemBrief: 'Scoped tenant isolation, role engine, and metered Stripe billing.',
    outcomeBrief: 'Onboarded 40+ enterprise fleets in Q1.',
    summary:
      'Re-architected a founder prototype into a hardened multi-tenant B2B SaaS platform supporting granular team permissions, usage metering, and self-serve procurement.',
    challengeDetail: [
      'Kestrel had validated strong customer pull with custom single-tenant deployments, but spinning up isolated instances for every new logistics fleet required three days of manual ops work.',
      'Enterprise buyers also demanded SAML single sign-on, workspace-level API token scoping, and transparent seat plus event-volume metering.',
    ],
    architectureDetail: [
      'Reditus engineered row-level tenant isolation across PostgreSQL schemas, coupled with idempotent webhook consumers synchronizing subscription states from Stripe.',
      'We shipped a unified workspace provisioning flow that creates audit trails, role assignments, and sandbox keys in under four seconds.',
    ],
    deliverables: [
      'Tenant-scoped API gateway and RBAC policy middleware',
      'Usage aggregation daemon with daily quota reconciler',
      'Self-serve organization settings and audit log explorer',
    ],
    metrics: [
      { value: '40+', label: 'Enterprise workspaces live in first quarter' },
      { value: '< 4s', label: 'Automated organization provisioning time' },
      { value: '0', label: 'Billing webhook drift incidents post-launch' },
    ],
    stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'Stripe', 'Redis', 'Docker'],
  },
  {
    number: 3,
    slug: 'vanguard-field-companion',
    tag: 'digital products',
    title: 'Offline-First Inspection Companion for Vanguard Grid',
    client: 'Vanguard Energy',
    year: '2026',
    timeline: '10 weeks',
    challengeBrief: 'Crews lost inspection notes in zero-signal substation sites.',
    systemBrief: 'Local IndexedDB mutation queue with deterministic conflict merge.',
    outcomeBrief: '100% inspection completion without paper backups.',
    summary:
      'Engineered an offline-capable inspection interface and sync protocol so substation engineers record annotated measurements cleanly without cellular signal.',
    challengeDetail: [
      'Field technicians inspecting high-voltage corridors frequently lost connectivity mid-form, forcing duplicate paper checklists and manual re-entry at headquarters.',
    ],
    architectureDetail: [
      'We implemented a versioned local mutation log in IndexedDB with field-level vector clocks and resumable multipart media uploads over flaky cellular links.',
      'Supervisors review field sync status in real time with conflict resolution cards that preserve every timestamped photograph.',
    ],
    deliverables: [
      'Local-first inspection form state machine',
      'Background sync worker with exponential backoff',
      'Supervisor conflict resolution dashboard',
    ],
    metrics: [
      { value: '100%', label: 'Zero data-loss rate across 14k inspections' },
      { value: '4.5 hrs', label: 'Weekly admin hours saved per engineer' },
      { value: '18ms', label: 'Local UI input latency on rugged tablets' },
    ],
    stack: ['React', 'IndexedDB', 'Web Workers', 'TypeScript', 'GraphQL'],
  },
  {
    number: 4,
    slug: 'halcyon-clinical-routing',
    tag: 'workflow automation',
    title: 'Automated Referral Triage for Halcyon Health',
    client: 'Halcyon Clinics',
    year: '2026',
    timeline: '9 weeks',
    challengeBrief: 'Faxed intake packets sat queued 36 hours before nurse review.',
    systemBrief: 'OCR extraction worker + human-in-the-loop verification queue.',
    outcomeBrief: 'Intake turnaround cut from 36h to 22 minutes.',
    summary:
      'Built an assisted document intake workstation that parses inbound clinical referrals, flags missing lab attachments, and routes verified packets to the right specialist team.',
    challengeDetail: [
      'Regional clinics received hundreds of multi-page faxed referrals daily. Nurses spent hours manually reading scanned handwriting to route urgent oncology and cardiology requests.',
    ],
    architectureDetail: [
      'Our system extracts structured clinical fields with bounding-box coordinates so intake coordinators verify highlighted regions side by side against the source scan.',
      'Ambiguous fields trigger explicit confidence states rather than silent auto-approvals, preserving strict clinical accountability.',
    ],
    deliverables: [
      'Coordinate-linked PDF extraction pipeline',
      'Keyboard-driven nurse verification workspace',
      'SLA escalation rules and audit export logs',
    ],
    metrics: [
      { value: '22 min', label: 'Median referral routing time (down from 36h)' },
      { value: '94%', label: 'First-pass field extraction agreement' },
      { value: '3.1x', label: 'Daily case throughput per coordinator' },
    ],
    stack: ['Python', 'FastAPI', 'TypeScript', 'React', 'PostgreSQL', 'S3'],
  },
  {
    number: 5,
    slug: 'solstice-design-foundation',
    tag: 'interface design',
    title: 'Unified Editorial Design System for Solstice Financial',
    client: 'Solstice Treasury',
    year: '2026',
    timeline: '7 weeks',
    challengeBrief: 'Four product squads shipped conflicting modal and table UI.',
    systemBrief: 'Tokenized component kit, keyboard focus primitives, and Figma sync.',
    outcomeBrief: 'Frontend delivery velocity up 2.4x across squads.',
    summary:
      'Crafted an accessible design system and living React component library uniting four treasury workflows under a cohesive typographic and interaction grammar.',
    challengeDetail: [
      'Rapid growth left Solstice with duplicated tables, inconsistent keyboard shortcuts, and slow QA cycles ahead of every release.',
    ],
    architectureDetail: [
      'We distilled typography scales, semantic color tokens, accessible Radix-backed primitives, and financial density variants into a versioned monorepo package.',
    ],
    deliverables: [
      'Design token pipeline compiled directly to CSS custom properties',
      '38 accessible data-table, drawer, and command palette components',
      'Automated visual regression stories in CI',
    ],
    metrics: [
      { value: '2.4x', label: 'Faster UI feature shipping across squads' },
      { value: '100%', label: 'WCAG AA contrast & keyboard navigation score' },
      { value: '-41%', label: 'CSS bundle footprint after consolidation' },
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'Playwright'],
  },
  {
    number: 6,
    slug: 'northstar-agent-evals',
    tag: 'intelligent systems',
    title: 'Continuous Agent Evaluation Suite for Northstar Desk',
    client: 'Northstar Software',
    year: '2025',
    timeline: '6 weeks',
    challengeBrief: 'Prompt edits broke ticket classification silently in prod.',
    systemBrief: 'CI evaluation runner grading tool-calls against 1,200 fixtures.',
    outcomeBrief: 'Eliminated regression rollbacks across 19 releases.',
    summary:
      'Constructed a deterministic CI evaluation harness that scores multi-step support agents for accuracy, schema compliance, and cost budgets before merge.',
    challengeDetail: [
      'Customer support automation teams hesitated to iterate on system prompts because fixing one ticket macro frequently broke edge-case refund routing.',
    ],
    architectureDetail: [
      'Every pull request executes 1,200 anonymized production replay cases across synthetic tool stubs, surfacing diff reports directly inside developer reviews.',
    ],
    deliverables: [
      'Replay fixture sanitizer and synthetic tool sandbox',
      'Multi-axis rubric scorer separating reasoning from formatting',
      'Regression gating bot for GitHub pull requests',
    ],
    metrics: [
      { value: '0', label: 'Customer-facing prompt regressions in 19 releases' },
      { value: '1,200', label: 'Automated scenarios executed in < 4 minutes' },
      { value: '-28%', label: 'Average per-resolution inference token spend' },
    ],
    stack: ['TypeScript', 'Node.js', 'Structured Outputs', 'GitHub Actions', 'SQLite'],
  },
  {
    number: 7,
    slug: 'cobalt-realtime-telemetry',
    tag: 'software engineering',
    title: 'Low-Latency Stream Engine for Cobalt Robotics',
    client: 'Cobalt Automation',
    year: '2025',
    timeline: '11 weeks',
    challengeBrief: 'Browser dashboards froze at 60Hz fleet telemetry updates.',
    systemBrief: 'Binary WebSocket batching + Canvas/WebGL telemetry viewport.',
    outcomeBrief: 'Smooth 60fps visibility over 800 active units.',
    summary:
      'Rebuilt the live fleet monitoring UI around binary frame ingestion and GPU-backed viewport rendering so supervisors track hundreds of autonomous units without frame drops.',
    challengeDetail: [
      'React DOM reconciliation choked whenever more than 80 autonomous warehouse units streamed simultaneous lidar health and battery states.',
    ],
    architectureDetail: [
      'We moved telemetry ring buffers off the React render loop and paired compact MessagePack frames with a crisp WebGL canvas overlay.',
    ],
    deliverables: [
      'Binary WebSocket multiplexer with backpressure control',
      '60fps WebGL spatial fleet visualizer',
      'Instant replay scrubber over rolling 24-hour traces',
    ],
    metrics: [
      { value: '60 fps', label: 'Locked viewport framerate under 800-unit load' },
      { value: '82%', label: 'Lower browser memory allocation per shift' },
      { value: '14ms', label: 'Median server-to-pixel state propagation' },
    ],
    stack: ['TypeScript', 'WebGL', 'WebSockets', 'MessagePack', 'React'],
  },
  {
    number: 8,
    slug: 'orion-customs-clearance',
    tag: 'workflow automation',
    title: 'Cross-Border Duty Ledger for Orion Freight',
    client: 'Orion Global Trade',
    year: '2025',
    timeline: '10 weeks',
    challengeBrief: 'HS tariff mismatches caused port holds on 14% of containers.',
    systemBrief: 'Rule-validated classification engine + ERP bidirectional sync.',
    outcomeBrief: 'Port clearance holds dropped below 1.2%.',
    summary:
      'Created an auditable tariff classification workspace linking commercial invoices directly to live customs schedules and NetSuite warehouse records.',
    challengeDetail: [
      'Brokers cross-checked complex harmonized tariff handbooks manually across spreadsheets, generating costly demurrage delays at port.',
    ],
    architectureDetail: [
      'Built explainable rule trees paired with clause-level precedent search, writing verified HS classifications directly into ERP shipment manifests.',
    ],
    deliverables: [
      'Explainable tariff rule verification engine',
      'Side-by-side manifest diff and override log',
      'Idempotent NetSuite webhook synchronization',
    ],
    metrics: [
      { value: '91%', label: 'Reduction in customs documentation holds' },
      { value: '$1.4M', label: 'Estimated annual demurrage savings' },
      { value: '100%', label: 'Immutable classification audit history' },
    ],
    stack: ['TypeScript', 'PostgreSQL', 'Express', 'React', 'NetSuite API'],
  },
  {
    number: 9,
    slug: 'verge-brand-commerce',
    tag: 'digital products',
    title: 'Bespoke Configurator & Flagship Web Platform for Verge',
    client: 'Verge Instruments',
    year: '2025',
    timeline: '9 weeks',
    challengeBrief: 'Legacy storefront hid custom hardware options in PDFs.',
    systemBrief: 'Interactive Lenis + GSAP product configurator and quote engine.',
    outcomeBrief: 'Qualified inbound hardware RFQs tripled.',
    summary:
      'Engineered an interactive studio storefront and technical specification configurator allowing audio engineers to assemble, validate, and quote modular rack builds online.',
    challengeDetail: [
      'Precision studio buyers had to email PDF matrices back and forth with sales reps to check chassis wattage and I/O compatibility.',
    ],
    architectureDetail: [
      'We crafted a constraint-checked configurator with tactile GSAP transitions, instant spec-sheet export, and direct HubSpot CRM quote submission.',
    ],
    deliverables: [
      'Real-time hardware compatibility constraint graph',
      'GSAP-choreographed scroll product storytelling',
      'Automated PDF BOM & CRM quote generator',
    ],
    metrics: [
      { value: '3.2x', label: 'Increase in qualified engineer RFQ submissions' },
      { value: '98', label: 'Lighthouse performance score at desktop launch' },
      { value: '4.1 min', label: 'Average configurator session engagement' },
    ],
    stack: ['React', 'GSAP', 'Lenis', 'TypeScript', 'Vite', 'HubSpot API'],
  },
  {
    number: 10,
    slug: 'aurora-grid-forecasting',
    tag: 'saas platform',
    title: 'Microgrid Load Scenario Studio for Aurora Renewables',
    client: 'Aurora Grid Partners',
    year: '2025',
    timeline: '12 weeks',
    challengeBrief: 'Planning engineers waited overnight for Excel scenario runs.',
    systemBrief: 'Asynchronous worker cluster + interactive demand curve canvas.',
    outcomeBrief: 'Scenario simulation cut from 14 hours to 19 seconds.',
    summary:
      'Delivered an engineering scenario workspace enabling microgrid planners to simulate solar storage curves, tariff tiers, and battery degradation live in the browser.',
    challengeDetail: [
      'Municipal proposal cycles stalled whenever clients requested sensitivity tweaks to battery sizing and peak-shaving thresholds.',
    ],
    architectureDetail: [
      'Replaced fragile macro workbooks with containerized simulation workers streaming progressive annual load envelopes over Server-Sent Events.',
    ],
    deliverables: [
      'Streaming SSE simulation job orchestrator',
      'Interactive multi-year load curve comparison charts',
      'One-click executive proposal deck exporter',
    ],
    metrics: [
      { value: '19s', label: 'Full 25-year storage simulation runtime' },
      { value: '2.7x', label: 'Increase in municipal RFPs answered per month' },
      { value: '99.95%', label: 'Worker cluster job completion reliability' },
    ],
    stack: ['Python', 'TypeScript', 'React', 'Redis Streams', 'SSE', 'Docker'],
  },
];
