import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ProcessTimeline } from '@/components/process-timeline';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';

export const metadata: Metadata = {
  title: 'Process',
  description:
    'How work moves at DITTH — discovery, strategy, architecture, development, testing, deployment, and maintenance, in that order.',
  alternates: { canonical: '/process' }
};

export default function ProcessPage() {
  return (
    <div className="pt-32 sm:pt-40">
      <div className="container-page">
        <Reveal>
          <SectionLabel index="07">Process</SectionLabel>
          <h1 className="display-1 mt-6 max-w-3xl">
            How work <span className="serif-accent text-olive">moves.</span>
          </h1>
          <p className="body-lg mt-7 max-w-2xl">
            Seven phases, in order, without skipping steps. The discipline is the point:
            requirements understood before they are planned, planned before they are built, and
            verified honestly before they are reported as done.
          </p>
        </Reveal>

        <div className="mt-20 pb-4">
          <ProcessTimeline />
        </div>

        <Reveal>
          <div className="mt-20 border-t pt-12 pb-8">
            <h2 className="display-2 max-w-2xl">
              Ready when <span className="serif-accent text-olive">you are.</span>
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link href="/contact" className="btn-primary">
                Start a Conversation
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/faq"
                className="text-sm text-muted transition-colors duration-300 hover:text-olive"
              >
                Or read the FAQ first
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
