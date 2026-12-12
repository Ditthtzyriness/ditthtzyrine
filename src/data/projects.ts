export type Project = {
  slug: string;
  title: string;
  category: string;
  status: string;
  year: string;
  role: string;
  tagline: string;
  summary: string;
  description: string[];
  problem: string;
  objectives: string[];
  architecture: string;
  features: string[];
  contributions: string[];
  outcome: string;
  stack: string[];
  visual: number;
  links: { live: string | null; source: string | null };
};

export const projects: Project[] = [
  {
    slug: 'ditth-ai-office',
    title: 'DITTH AI Office',
    category: 'AI Systems',
    status: 'In Development',
    year: '2026',
    role: 'Design & Engineering',
    tagline: 'A multi-agent AI development workspace concept with specialized AI roles.',
    summary:
      'A workspace concept where specialized AI roles plan, build, and review together — under explicit human direction.',
    description: [
      'DITTH AI Office is a multi-agent AI development workspace concept. Instead of a single chat window, work is organized into roles: one agent plans, one implements, one reviews — each with a narrow, well-defined contract.',
      'The idea is simple: AI output is most trustworthy when it is specialized, inspectable, and correctable. Every agent action is surfaced as a reviewable step rather than an opaque stream.'
    ],
    problem:
      'General-purpose AI assistants blur planning, implementation, and review into one undifferentiated stream, which makes their output hard to trust and harder to correct.',
    objectives: [
      'Give each AI role a narrow, explicit contract',
      'Make every agent action reviewable and reversible',
      'Keep the human in command of what gets applied',
      'Prove the pattern on real, small engineering tasks first'
    ],
    architecture:
      'A Next.js interface talks to an orchestration layer that routes tasks between role-specific agents. Shared state lives in PostgreSQL; agents communicate through typed messages validated with Zod, so a malformed handoff fails loudly instead of silently.',
    features: [
      'Role-based agent workspace',
      'Task planning and handoff between agents',
      'Review queue for every proposed change',
      'Typed message contracts with schema validation'
    ],
    contributions: [
      'Product concept and interaction design',
      'Orchestration layer and agent role contracts',
      'Interface, state model, and review workflow'
    ],
    outcome:
      'In active development. The role-contract pattern is proven on small tasks first; the full workspace ships as the pattern matures.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Zod', 'REST API'],
    visual: 0,
    links: { live: null, source: null }
  },
  {
    slug: 'eduvance',
    title: 'EduVance',
    category: 'Web Applications',
    status: 'Concept',
    year: '2026',
    role: 'Full-Stack Development',
    tagline: 'A smart student management system concept.',
    summary:
      'A student management system concept covering records, schedules, and progress — modeled relationally from day one.',
    description: [
      'EduVance is a student management system concept: student records, class schedules, attendance, and academic progress in one coherent system.',
      'The design principle is editorial: information dense but calm. Every screen answers a specific question a teacher or administrator actually has.'
    ],
    problem:
      'Student information systems tend to accrete features until the core questions — who is enrolled, where are they, how are they doing — take ten clicks to answer.',
    objectives: [
      'Model students, classes, and terms relationally from the start',
      'Answer the three most common questions in one screen each',
      'Keep roles and permissions explicit',
      'Stay maintainable with a small, boring stack'
    ],
    architecture:
      'Next.js App Router with server components for data-heavy screens, a Node.js API layer for mutations, and PostgreSQL accessed through a typed ORM layer. Validation happens on the server with Zod schemas shared with the client forms.',
    features: [
      'Student records and enrollment',
      'Class and schedule management',
      'Attendance tracking',
      'Academic progress overview'
    ],
    contributions: [
      'Data modeling and schema design',
      'API design and server-side validation',
      'Interface design and implementation'
    ],
    outcome:
      'A fully specified concept. Schema and screens are designed; implementation follows the same review-driven pattern as DITTH AI Office once capacity allows.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Zod'],
    visual: 1,
    links: { live: null, source: null }
  },
  {
    slug: 'rdk-store',
    title: 'RDK Store',
    category: 'Platforms',
    status: 'In Development',
    year: '2026',
    role: 'Design & Engineering',
    tagline: 'A digital services platform.',
    summary:
      'A storefront for digital services — ordered like a catalog, priced clearly, fulfilled automatically where possible.',
    description: [
      'RDK Store is a digital services platform concept: a catalog of digital offerings with clear product pages, transparent pricing, and order tracking.',
      'The storefront is intentionally quiet — the product is the point, and the interface stays out of the way.'
    ],
    problem:
      'Most digital-service storefronts bury the actual offer under upsells, timers, and noise, which erodes exactly the trust a paid service needs.',
    objectives: [
      'Present each service as a clear, scoped product',
      'Keep the purchase path under three steps',
      'Automate fulfillment for deterministic services',
      'Make order state legible to the buyer at all times'
    ],
    architecture:
      'A Next.js storefront with server-rendered catalog pages, a Node.js API for orders, and PostgreSQL as the system of record. Fulfillment providers are isolated behind interfaces so they can be swapped without touching domain logic.',
    features: [
      'Service catalog with scoped product pages',
      'Order lifecycle with visible status',
      'Automated fulfillment for deterministic services',
      'Admin-free operations by design'
    ],
    contributions: [
      'Catalog and order data model',
      'API design and server-side validation',
      'Storefront interface and checkout flow'
    ],
    outcome:
      'In active development. The catalog and order model are implemented; payment and fulfillment integrations follow.',
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'REST API'],
    visual: 2,
    links: { live: null, source: null }
  },
  {
    slug: 'mycode-tech',
    title: 'MyCode Tech',
    category: 'Platforms',
    status: 'In Development',
    year: '2026',
    role: 'Design & Engineering',
    tagline: 'A technology and software platform.',
    summary:
      'A platform for technical writing, small tools, and product experiments — content and software under one roof.',
    description: [
      'MyCode Tech is a technology and software platform: a home for technical writing, small tools, and product experiments.',
      'Content and software are treated as one product — articles link to the tools they describe, and the tools document themselves.'
    ],
    problem:
      'Technical knowledge is usually scattered across disconnected blogs, gists, and half-finished demos. Context gets lost between reading and doing.',
    objectives: [
      'Pair every write-up with a working artifact when possible',
      'Keep publishing and tooling on one coherent platform',
      'Make search and navigation feel editorial',
      'Ship a foundation that grows without rewrites'
    ],
    architecture:
      'Content is stored as structured, typed data and rendered through the same design system as the tools. Next.js handles both publishing and application routes; PostgreSQL holds anything that needs to be queried rather than compiled.',
    features: [
      'Editorial publishing with structured content',
      'Integrated micro-tools alongside articles',
      'Full-text-friendly navigation',
      'Unified design system across content and software'
    ],
    contributions: [
      'Platform architecture and information design',
      'Design system and editorial layouts',
      'Content model and rendering pipeline'
    ],
    outcome:
      'In active development. This portfolio is the first surface of the platform; the publishing layer follows.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
    visual: 3,
    links: { live: null, source: null }
  },
  {
    slug: 'telegram-business-ai',
    title: 'Telegram Business AI',
    category: 'AI Systems',
    status: 'In Development',
    year: '2026',
    role: 'Backend & AI Engineering',
    tagline: 'A Telegram automation and AI assistant ecosystem.',
    summary:
      'An ecosystem where a Telegram bot is the front door to scheduling, retrieval, and AI-assisted answers.',
    description: [
      'Telegram Business AI is an automation and AI assistant ecosystem built around Telegram as the interface businesses already use.',
      'The bot is the front door; behind it, deterministic automation handles the routine and AI handles the fuzzy — with clear boundaries between the two.'
    ],
    problem:
      'Small operations drown in repetitive coordination — answering the same questions, relaying the same updates. AI chatbots often make this worse by being confidently wrong about things that have exact answers.',
    objectives: [
      'Route deterministic questions to exact, validated answers',
      'Reserve AI for genuinely fuzzy requests',
      'Keep humans escalation-ready at every step',
      'Operate entirely inside Telegram — no new app to adopt'
    ],
    architecture:
      'A Node.js service consumes Telegram updates through webhooks, applies a routing layer that classifies intent, and dispatches to either deterministic handlers or an AI assistant with retrieval. State and logs live in PostgreSQL; every automated reply is recorded with its trigger.',
    features: [
      'Intent routing between deterministic and AI paths',
      'AI assistant with retrieval over trusted content',
      'Command surface for admins',
      'Audit log of every automated reply'
    ],
    contributions: [
      'Bot architecture and intent routing design',
      'AI integration and prompt boundaries',
      'Webhook handling and rate limiting'
    ],
    outcome:
      'In active development. The deterministic layer is proven in daily use; the AI-assisted path is rolling out behind audit logging.',
    stack: ['Node.js', 'TypeScript', 'Telegram API', 'PostgreSQL', 'REST API'],
    visual: 4,
    links: { live: null, source: null }
  }
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
