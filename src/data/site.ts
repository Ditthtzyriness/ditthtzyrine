export const site = {
  name: 'DITTH',
  tagline: 'Engineering Digital Experiences.',
  description:
    'DITTH is an independent software developer building thoughtful digital products, scalable applications, and meaningful software experiences.',
  url: 'https://ditthtzyrine.my.id',
  // Editable placeholder — replace with a real address. Shown on the contact page.
  email: 'hello@ditthtzyrine.my.id',
  availability: true,
  availabilityText: 'Available for new projects',
  socials: {
    github: '', // e.g. 'https://github.com/your-handle'
    linkedin: '', // e.g. 'https://www.linkedin.com/in/your-handle'
    telegram: '' // e.g. 'https://t.me/your-handle'
  }
} as const;

export type SocialLink = { label: string; href: string };

export function getSocialLinks(): SocialLink[] {
  return [
    { label: 'GitHub', href: site.socials.github },
    { label: 'LinkedIn', href: site.socials.linkedin },
    { label: 'Telegram', href: site.socials.telegram }
  ].filter((link) => link.href.length > 0);
}
