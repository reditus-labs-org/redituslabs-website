import type { BlogArticle } from '../types/content';

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'debugging-grounded-retrieval-pipelines',
    category: 'Intelligent Systems',
    date: 'December 2026',
    readTime: '6 min read',
    title: 'Designing Retrieval Pipelines That Engineers Can Actually Debug',
    excerpt:
      'Why production AI features fail silently without intermediate trace inspection, deterministic chunking, and strict citation checks.',
    author: 'Reditus Engineering',
    role: 'Systems Architecture',
    takeaways: [
      'Log retrieved chunk IDs, scores, and rerank deltas alongside every generated response.',
      'Separate extraction prompts from answer synthesis so schema errors fail fast.',
      'Pair semantic embeddings with exact lexical matching for part codes, IDs, and acronyms.',
    ],
    body: [
      'Most AI prototypes fail not because the base model lacks reasoning ability, but because teams treat the retrieval layer as an opaque black box. When an assistant gives a subtly outdated answer, engineers need to inspect which documents entered the context window in seconds.',
      'Across our client deployments at Reditus Labs, we structure every intelligent workflow as three testable stages: deterministic document normalization, hybrid vector plus BM25 retrieval, and citation-verified synthesis.',
      'By capturing intermediate retrieval scores and enforcing schema checks before displaying output, teams gain real observability. Product leads can trace every claim back to its source paragraph, and engineers can add regression tests whenever an edge case appears.',
    ],
  },
  {
    slug: 'tenancy-boundaries-from-day-one',
    category: 'Product & SaaS',
    date: 'November 2026',
    readTime: '5 min read',
    title: 'Why Every SaaS Prototype Needs Tenancy Boundaries From Day One',
    excerpt:
      'Retrofitting workspace isolation, audit trails, and role permissions after your first ten customers is ten times harder than modeling them early.',
    author: 'Reditus Product Lab',
    role: 'SaaS & Product Engineering',
    takeaways: [
      'Scope every database query and background job explicitly to a verified workspace ID.',
      'Design RBAC around clear domain capabilities rather than ad-hoc boolean flags.',
      'Keep billing state, feature entitlements, and seat counts decoupled from auth tokens.',
    ],
    body: [
      'Founders often hear that early prototypes should cut architectural corners to ship fast. While skipping premature microservices makes total sense, skipping workspace isolation creates risk that compounds with every new table and API route.',
      'Modeling tenant IDs, audit timestamps, and capability-based permissions cleanly in week one takes less than half a day—and prevents painful migrations when your first enterprise pilot asks for team roles or SSO.',
      'When we build SaaS platforms from zero to one, our focus is keeping the architecture lightweight enough to iterate daily while keeping customer data boundaries rock-solid.',
    ],
  },
  {
    slug: 'accessible-scroll-choreography',
    category: 'Engineering',
    date: 'November 2026',
    readTime: '7 min read',
    title: 'Keeping Scroll Choreography Accessible and Frame-Budget Clean',
    excerpt:
      'How to pair GSAP timelines, Lenis smooth scrolling, and WebGL depth without sacrificing keyboard navigation or reduced-motion users.',
    author: 'Reditus Frontend',
    role: 'Creative Engineering',
    takeaways: [
      'Always wrap scroll animations in matchMedia(prefers-reduced-motion: no-preference).',
      'Animate compositor-friendly transform and clip-path properties instead of layout geometry.',
      'Preserve semantic HTML landmarks and explicit focus restoration on anchor navigation.',
    ],
    body: [
      'Expressive web motion should guide attention and clarify hierarchy—never hijack scrolling, break screen readers, or drop frames on modest laptops.',
      'Our approach pairs real semantic HTML structure with progressive enhancement: when reduced motion is active or WebGL is unavailable, every piece of copy, navigation, and form control remains immediately legible and functional.',
      'By isolating heavy Three.js shaders behind IntersectionObserver and scoping ScrollTrigger timelines to desktop breakpoints, small screens stay snappy while desktop visitors get crisp parallax depth.',
    ],
  },
  {
    slug: 'clarity-over-ornamental-chrome',
    category: 'Design Systems',
    date: 'October 2026',
    readTime: '4 min read',
    title: 'Editorial Interfaces: Why Clarity Beats Ornamental Chrome',
    excerpt:
      'Drawing from technical drafting manuals and print folios to build software interfaces that stay calm under complex workflows.',
    author: 'Reditus Design',
    role: 'Interface & Experience Design',
    takeaways: [
      'Use typographic hierarchy and crisp hairline rules before reaching for heavy cards.',
      'Reserve high-chroma accent color strictly for focal status cues and primary actions.',
      'Verify readability across extreme zoom levels from 320px mobile up to ultrawide displays.',
    ],
    body: [
      'Modern SaaS interfaces often drown users in nested cards, drop shadows, and competing badges. When everything is boxed and highlighted, nothing actually stands out.',
      'By borrowing spacing discipline from editorial print—generous margins, disciplined type scales, quiet monospace metadata, and deliberate bursts of Terminal orange—complex workflows become effortlessly scannable.',
      'Clarity isn’t minimalism for its own sake; it is removing friction between the user’s question and the system’s answer.',
    ],
  },
  {
    slug: 'resilient-automation-without-fragile-scripts',
    category: 'Engineering',
    date: 'October 2026',
    readTime: '5 min read',
    title: 'Automating Back-Office Operations Without Fragile Glue Scripts',
    excerpt:
      'Practical patterns for idempotent webhooks, lock-safe spreadsheet sync, and zero-infrastructure internal bridges.',
    author: 'Reditus Systems',
    role: 'Automation & Integrations',
    takeaways: [
      'Guard shared write targets with explicit execution locks and input sanitization.',
      'Always decouple public form endpoints from private storage links and credentials.',
      'Pair silent automated logging with immediate actionable notifications.',
    ],
    body: [
      'Internal operations often run on brittle manual copy-pasting or sprawling no-code chains that break silently whenever an API field changes.',
      'We design lightweight, defensive integrations—complete with input validation, formula-injection sanitization, lock-safe writes, and instant team alerts—so teams get dependable automation without heavy infrastructure overhead.',
    ],
  },
];
