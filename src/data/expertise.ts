export type ExpertiseCategory = {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
};

export const expertiseCategories: ExpertiseCategory[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend Engineering',
    description:
      'Interfaces that feel considered — fast, accessible, and quietly refined. Built with strong types end to end and motion that earns its place.',
    items: ['React', 'Next.js', 'TypeScript', 'Responsive Interfaces']
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend Engineering',
    description:
      'Server-side foundations built for clarity, safety, and long-term maintenance — explicit contracts, validated inputs, predictable errors.',
    items: ['Node.js', 'PHP', 'API Development', 'Server-side Architecture']
  },
  {
    id: 'architecture',
    index: '03',
    title: 'Software Architecture',
    description:
      'Systems designed before they are coded — modular structure, documented boundaries, and components that stay easy to reason about.',
    items: ['System Design', 'Application Structure', 'Modular Engineering']
  },
  {
    id: 'database',
    index: '04',
    title: 'Database Engineering',
    description:
      'Data models that stay correct as products grow. Relational modeling first, managed platforms where they remove real toil.',
    items: ['PostgreSQL', 'Supabase', 'Data Modeling']
  },
  {
    id: 'infrastructure',
    index: '05',
    title: 'Infrastructure',
    description:
      'Deployment pipelines that are boring in the best way — reproducible builds, health checks, and environments that behave.',
    items: ['Railway', 'Git', 'GitHub', 'Deployment']
  },
  {
    id: 'automation',
    index: '06',
    title: 'Automation & AI',
    description:
      'Practical automation — AI where it earns its place, deterministic logic where exact answers exist, and clear boundaries between the two.',
    items: ['AI Integration', 'Telegram Automation', 'API Integrations']
  }
];
