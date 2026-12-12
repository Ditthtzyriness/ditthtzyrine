import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How DITTH handles contact form data — minimal collection, server-side validation, and no tracking by default.',
  alternates: { canonical: '/privacy' }
};

const sections = [
  {
    title: 'Overview',
    body: [
      'This site is designed to collect as little as possible. There are no analytics scripts, no advertising, no third-party trackers, and no cookies set by this site for tracking purposes.'
    ]
  },
  {
    title: 'What is collected',
    body: [
      'When you use the contact form, the following is submitted: your name, email address, subject, and message. The server also reads your IP address transiently for rate limiting — it is held in memory for a short window and is not written to a database.'
    ]
  },
  {
    title: 'How it is used',
    body: [
      'Contact form data is used for one purpose only: reading your message and replying to it. If transactional email is configured, the submission is delivered to the site owner through the configured email provider. If it is not configured, the site says so plainly instead of claiming a message was sent.'
    ]
  },
  {
    title: 'What is not done',
    body: [
      'Nothing is sold, shared, or used for marketing. Nothing is added to a newsletter. If email delivery is not configured on a deployment, submissions are validated and then discarded — the interface will tell you exactly that.'
    ]
  },
  {
    title: 'Your choices',
    body: [
      'You can reach the site owner directly by email instead of using the form. To request deletion of anything you have sent, write to the address on the contact page and it will be handled.'
    ]
  },
  {
    title: 'Changes',
    body: [
      'This policy may be updated as the site evolves. The date below reflects the latest revision.'
    ]
  }
];

export default function PrivacyPage() {
  return (
    <div className="pt-32 sm:pt-40">
      <div className="container-page pb-8">
        <Reveal>
          <SectionLabel index="10" muted>
            Legal
          </SectionLabel>
          <h1 className="display-1 mt-6">
            Privacy <span className="serif-accent text-olive">Policy.</span>
          </h1>
          <p className="body-lg mt-7 max-w-2xl">
            Short, readable, and honest — the same standard as everything else here.
          </p>
        </Reveal>

        <div className="mt-16 max-w-3xl">
          {sections.map((section, i) => (
            <Reveal key={section.title} delay={i * 0.03}>
              <section aria-labelledby={`privacy-${i}`} className="mt-12 first:mt-0">
                <h2
                  id={`privacy-${i}`}
                  className="font-display text-lg font-semibold tracking-tight text-olive"
                >
                  {section.title}
                </h2>
                <div className="prose-editorial mt-4">
                  {section.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>
              </section>
            </Reveal>
          ))}

          <Reveal>
            <p className="mt-14 border-t pt-8 text-xs text-muted">
              Last updated: December 2026. Questions?{' '}
              <Link
                href="/contact"
                className="text-olive underline underline-offset-4 transition-colors hover:text-beige"
              >
                Contact
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
