import type { Metadata } from 'next';
import Link from 'next/link';
import { faqItems } from '@/data/faq';
import { FaqAccordion } from '@/components/faq-accordion';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Questions, answered — the technologies, projects, and working approach behind DITTH, explained honestly.',
  alternates: { canonical: '/faq' }
};

export default function FaqPage() {
  return (
    <div className="pt-32 sm:pt-40">
      <div className="container-page">
        <Reveal>
          <SectionLabel index="08">FAQ</SectionLabel>
          <h1 className="display-1 mt-6 max-w-3xl">
            Questions, <span className="serif-accent text-olive">answered.</span>
          </h1>
          <p className="body-lg mt-7 max-w-2xl">
            Straight answers about the technologies, the projects, and the way the work happens.
            Anything unanswered is one message away.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-16 max-w-3xl pb-8">
            <FaqAccordion items={faqItems} />
          </div>
        </Reveal>

        <Reveal>
          <div className="mb-8 mt-16 max-w-3xl rounded-lg border bg-surface-2 p-8 sm:p-10">
            <p className="label-muted">Still curious?</p>
            <h2 className="display-2 mt-4">
              Ask <span className="serif-accent text-olive">directly.</span>
            </h2>
            <p className="body mt-4 max-w-xl">
              The contact form is validated server-side and read personally. If direct email
              delivery is not configured, the page will say so — and show a direct address
              instead of pretending a message was sent.
            </p>
            <Link href="/contact" className="btn-primary mt-8">
              Get in Touch
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
