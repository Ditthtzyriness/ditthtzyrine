import type { Metadata } from 'next';
import { site, getSocialLinks } from '@/data/site';
import { ContactForm } from '@/components/contact-form';
import { AvailabilityBadge } from '@/components/availability-badge';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start a conversation with DITTH — a validated contact form, a direct email, and a clear picture of what happens after you write.',
  alternates: { canonical: '/contact' }
};

const nextSteps = [
  'You send a message — it is validated server-side the moment it arrives.',
  'I read every message personally and reply as soon as possible.',
  'If the conversation fits, work moves through discovery before anything else.'
];

export default function ContactPage() {
  const socials = getSocialLinks();

  return (
    <div className="pt-32 sm:pt-40">
      <div className="container-page pb-8">
        <Reveal>
          <SectionLabel index="09">Contact</SectionLabel>
          <h1 className="display-1 mt-6 max-w-3xl">
            Let&apos;s <span className="serif-accent text-olive">connect.</span>
          </h1>
          <p className="body-lg mt-7 max-w-2xl">
            A project, a question, or a starting point — the form reaches me directly.
            Submissions are validated server-side, and nothing is claimed as sent unless the
            backend confirms it.
          </p>
          {site.availability && (
            <div className="mt-8">
              <AvailabilityBadge text={site.availabilityText} />
            </div>
          )}
        </Reveal>

        <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal>
              <section aria-labelledby="contact-direct">
                <h2
                  id="contact-direct"
                  className="font-display text-lg font-semibold tracking-tight text-olive"
                >
                  Direct
                </h2>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-5 block break-all text-lg text-ivory transition-colors duration-300 hover:text-olive"
                >
                  {site.email}
                </a>
                {socials.length > 0 && (
                  <ul className="mt-6 space-y-2.5">
                    {socials.map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-beige/70 transition-colors duration-300 hover:text-olive"
                        >
                          {social.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </Reveal>

            <Reveal delay={0.08}>
              <section aria-labelledby="contact-next" className="mt-14">
                <h2
                  id="contact-next"
                  className="font-display text-lg font-semibold tracking-tight text-olive"
                >
                  What happens next
                </h2>
                <ol className="mt-5 space-y-4">
                  {nextSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-4">
                      <span aria-hidden className="mt-0.5 font-display text-xs text-olive">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[15px] leading-relaxed text-beige/85">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-14 border-t pt-8 text-xs leading-relaxed text-muted">
                Prefer email? Write directly — the form exists for convenience, not for tracking.
                No newsletters, no analytics on this site.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}

