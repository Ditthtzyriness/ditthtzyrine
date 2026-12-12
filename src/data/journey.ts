export type JourneyEntry = {
  index: string;
  phase: string;
  title: string;
  description: string;
  current?: boolean;
};

export const journeyEntries: JourneyEntry[] = [
  {
    index: '01',
    phase: 'Foundations',
    title: 'Learning how the web actually works',
    description:
      'Started with the fundamentals: semantic HTML, CSS layout systems, and plain JavaScript. Understanding the platform before the frameworks that abstract it.'
  },
  {
    index: '02',
    phase: 'Frontend Craft',
    title: 'Component thinking with React',
    description:
      'Moved into component-driven interfaces with React and TypeScript. Building screens with real state, real data, and real accessibility constraints.'
  },
  {
    index: '03',
    phase: 'Full-Stack Development',
    title: 'Expanding across the stack',
    description:
      'Node.js APIs, relational data modeling with PostgreSQL, and server-side rendering with Next.js. One language, end to end.'
  },
  {
    index: '04',
    phase: 'Systems & Architecture',
    title: 'From features to systems',
    description:
      'Shifted focus from individual features to whole systems: modular structure, explicit contracts, validation, and deployment pipelines that behave predictably.'
  },
  {
    index: '05',
    phase: 'AI Integration',
    title: 'Practical automation and AI',
    description:
      'Began building AI-assisted tooling and automation — multi-agent workspaces, Telegram integrations, and API-driven intelligence with clear boundaries.'
  },
  {
    index: '06',
    phase: 'Now',
    title: 'Independent development as DITTH',
    description:
      'Building thoughtful digital products, scalable applications, and meaningful software experiences — engineered with purpose, designed to be maintained.',
    current: true
  },
  {
    index: '07',
    phase: 'Future Direction',
    title: 'Deeper systems, documented in public',
    description:
      'Deepening the architecture and AI-integration practice, and documenting the work as it ships — so the reasoning is visible, not just the result.'
  }
];
