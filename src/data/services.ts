export type Service = {
  id: string;
  icon: string;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    id: 'website-development',
    icon: 'globe',
    title: 'Website Development',
    description:
      'Fast, accessible, search-ready websites built with modern frameworks — designed to feel custom, never templated.'
  },
  {
    id: 'full-stack-applications',
    icon: 'layers',
    title: 'Full-Stack Application Development',
    description:
      'End-to-end products: interface, API, and data model designed together as one coherent system.'
  },
  {
    id: 'saas-development',
    icon: 'app-window',
    title: 'SaaS Development',
    description:
      'Multi-tenant SaaS foundations with clean architecture, authentication-ready structure, and room to grow.'
  },
  {
    id: 'api-development',
    icon: 'braces',
    title: 'API Development',
    description:
      'REST APIs with explicit contracts, server-side validation, and predictable error behavior.'
  },
  {
    id: 'automation-systems',
    icon: 'workflow',
    title: 'Automation Systems',
    description:
      'Workflows that remove repetition — scripts, integrations, and scheduled jobs that run quietly and reliably.'
  },
  {
    id: 'ai-integration',
    icon: 'bot',
    title: 'AI Integration',
    description:
      'AI features integrated where they create real value — assistants, structured generation, summarization. Never a gimmick bolted onto a system.'
  },
  {
    id: 'software-architecture',
    icon: 'network',
    title: 'Software Architecture',
    description:
      'System design, application structure, and modular engineering for products that need to last.'
  },
  {
    id: 'custom-solutions',
    icon: 'compass',
    title: 'Custom Digital Solutions',
    description:
      'When off-the-shelf does not fit: scoped, purpose-built software for a specific, well-defined problem.'
  }
];
