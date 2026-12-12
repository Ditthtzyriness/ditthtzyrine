import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { techGroups } from '@/data/stack';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Technology Stack',
  description:
    'The technology stack behind DITTH — TypeScript, React, Next.js, Node.js, PostgreSQL, and the tooling that keeps deployment boring.',
  alternates: { canonical: '/stack' }
};

export default function StackPage() {
  return (
    <div className="pt-32 sm:pt-40">
      <div className="container-page">
        <Reveal>
          <SectionLabel index="03">Stack</SectionLabel>
          <h1 className="display-1 mt-6 max-w-3xl">
            A focused <span className="serif-accent text-olive">toolkit.</span>
          </h1>
          <p className="body-lg mt-7 max-w-2xl">
            Every technology here earns its place. Not a collection of buzzwords — a working set
            chosen for reliability, coherence, and long-term maintainability.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {techGroups.map((group, i) => (
            <Reveal key={group.id} delay={i * 0.06} className={cn(i === 0 && 'md:col-span-2')}>
              <div className="group h-full rounded-lg border bg-surface-2 p-8 transition-colors duration-300 hover:border-strong sm:p-10">
                <p className="label-muted">{String(i + 1).padStart(2, '0')}</p>
                <h2 className="mt-4 font-display text-xl font-semibold tracking-tight text-ivory transition-colors duration-300 group-hover:text-olive sm:text-2xl">
                  {group.title}
                </h2>
                <p className="body mt-3 max-w-lg">{group.description}</p>
                <ul className="mt-7 flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="tag transition-colors duration-300 group-hover:border-strong"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16 border-t pt-12">
            <p className="prose-editorial max-w-2xl">
              The stack evolves deliberately. New technology is adopted when it removes real
              complexity — never for novelty, never for the résumé. What stays constant is the
              shape: strong types end to end, explicit contracts, validation on the server, and
              deployment that behaves the same way every time.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link href="/expertise" className="btn-secondary">
                How it is applied
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/process"
                className="text-sm text-muted transition-colors duration-300 hover:text-olive"
              >
                Or how the work moves
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
