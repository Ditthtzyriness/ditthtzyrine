export type TechGroup = {
  id: string;
  title: string;
  description: string;
  items: string[];
};

export const techGroups: TechGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    description: 'The foundation everything else is written in.',
    items: ['TypeScript', 'JavaScript', 'PHP']
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Component-driven interfaces with strong typing end to end.',
    items: ['React', 'Next.js', 'Tailwind CSS']
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'APIs and services designed around clear contracts.',
    items: ['Node.js', 'REST API']
  },
  {
    id: 'data',
    title: 'Data',
    description: 'Relational modeling first — managed platforms where they remove toil.',
    items: ['PostgreSQL', 'Supabase']
  },
  {
    id: 'platform',
    title: 'Tooling & Platform',
    description: 'Version control, containers, and deployment that stay out of the way.',
    items: ['Git', 'GitHub', 'Docker', 'Railway']
  }
];
