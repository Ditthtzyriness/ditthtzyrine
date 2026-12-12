export type FaqItem = { question: string; answer: string };

export const faqItems: FaqItem[] = [
  {
    question: 'What technologies do you use?',
    answer:
      'TypeScript end to end, React and Next.js on the frontend, Node.js on the backend, PostgreSQL for data, and Tailwind CSS for interface design. Deployment typically runs on Railway, with Git and GitHub for version control.'
  },
  {
    question: 'What kind of projects do you build?',
    answer:
      'Digital products: full-stack web applications, SaaS foundations, APIs, automation systems, and AI-integrated tooling. The common thread is software that is designed deliberately and engineered to be maintained.'
  },
  {
    question: 'Do you develop SaaS platforms?',
    answer:
      'Yes — from data model to interface. Multi-tenant structure, authentication-ready architecture, server-side validation, and deployment pipelines are part of the standard approach, not add-ons.'
  },
  {
    question: 'Can you integrate AI into applications?',
    answer:
      'Yes, where it earns its place: assistants, structured generation, summarization, and automation. AI is treated as a component of the system — never a gimmick bolted onto one. Deterministic logic handles anything with an exact answer.'
  },
  {
    question: 'Do you work with APIs?',
    answer:
      'Constantly. Designing REST contracts, integrating third-party services, and building the validation and error handling around them is core work — not an afterthought.'
  },
  {
    question: 'How can someone contact you?',
    answer:
      'Through the contact page. Submissions are validated server-side; if transactional email is configured you will get a clear confirmation, and if it is not, the page shows a direct email address instead of pretending a message was sent.'
  }
];
