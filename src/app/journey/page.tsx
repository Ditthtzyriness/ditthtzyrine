import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { journeyEntries } from '@/data/journey';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Journey',
  description:
    'The development journey behind DITTH — from web fundamentals to full-stack engineering, systems architecture, and practical AI integration.',
  alternates: { canonical: '/journey' }
};

export default function JourneyPage() {
  return (
    <div className="pt-32 sm:pt-40">
      <div className="container-page">
        <Reveal>
          <SectionLabel index="05">Journey</SectionLabel>
          <h1 className="display-1 mt-6 max-w-3xl">
            The road so <span className="serif-accent text-olive">far.</span>
          </h1>
          <p className="body-lg mt-7 max-w-2xl">
            Not a résumé — a record of how the practice formed. Each phase compounded into the
            next: fundamentals before frameworks, features before systems, systems before
            intelligence.
          </p>
        </Reveal>

        <ol className="relative mt-20 space-y-14 border-l border-[rgba(213,208,189,0.12)] pl-8 sm:pl-12">
          {journeyEntries.map((entry, i) => (
            <li key={entry.index} className="relative">
              <span
                aria-hidden
                className={cn(
                  'absolute -left-[41px] top-0 grid h-6 w-6 place-items-center rounded-full border font-display text-[10px] font-medium sm:-left-[61px]',
                  entry.current
                    ? 'border-olive bg-olive/15 text-olive'
                    : 'border-[rgba(213,208,189,0.28)] bg-obsidian text-muted'
                )}
              >
                {entry.index}
              </span>
              <Reveal delay={i * 0.03}>
                <div
                  className={cn(
                    entry.current && 'rounded-lg border border-olive/30 bg-surface-2 p-6 sm:p-8'
                  )}
                >
                  <p className={cn('label-muted', entry.current && 'text-olive')}>
                    {entry.phase}
                    {entry.current ? ' — Now' : ''}
                  </p>
                  <h2
                    className={cn(
                      'mt-2 font-display font-semibold tracking-tight',
                      entry.current ? 'text-2xl text-ivory sm:text-3xl' : 'text-xl text-ivory sm:text-2xl'
                    )}
                  >
                    {entry.title}
                  </h2>
                  <p className="body mt-3 max-w-2xl">{entry.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal>
          <div className="mt-20 border-t pt-12">
            <p className="label-muted">Future Direction</p>
            <h2 className="display-2 mt-5 max-w-2xl">
              Deeper systems, <span className="serif-accent text-olive">documented in public.</span>
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link href="/projects" className="btn-primary">
                See the current work
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/contact"
                className="text-sm text-muted transition-colors duration-300 hover:text-olive"
              >
                Or get in touch
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
