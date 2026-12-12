import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { expertiseCategories } from '@/data/expertise';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Expertise',
  description:
    'Frontend and backend engineering, software architecture, database design, infrastructure, and practical AI integration — the capabilities behind DITTH.',
  alternates: { canonical: '/expertise' }
};

export default function ExpertisePage() {
  return (
    <div className="pt-32 sm:pt-40">
      <div className="container-page">
        <Reveal>
          <SectionLabel index="02">Expertise</SectionLabel>
          <h1 className="display-1 mt-6 max-w-3xl">
            Capabilities, <span className="serif-accent text-olive">considered.</span>
          </h1>
          <p className="body-lg mt-7 max-w-2xl">
            Engineering is not a list of tools — it is the judgment about when and how to use
            them. These are the areas where that judgment has been earned.
          </p>
        </Reveal>
      </div>

      {expertiseCategories.map((category, i) => (
        <section key={category.id} className="section border-t">
          <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className={cn('lg:col-span-5', i % 2 === 1 && 'lg:order-2')}>
              <Reveal>
                <SectionLabel index={category.index} muted>
                  Capability
                </SectionLabel>
                <h2 className="display-2 mt-5">{category.title}</h2>
                <p className="body-lg mt-6 max-w-md">{category.description}</p>
              </Reveal>
            </div>
            <div className={cn('lg:col-span-7', i % 2 === 1 && 'lg:order-1')}>
              <Reveal delay={0.1}>
                <ul className="divide-y divide-[rgba(213,208,189,0.12)] border-y">
                  {category.items.map((item, j) => (
                    <li
                      key={item}
                      className="group flex items-baseline justify-between gap-6 py-5"
                    >
                      <span className="font-display text-lg font-medium tracking-tight text-ivory transition-colors duration-300 group-hover:text-olive sm:text-xl">
                        {item}
                      </span>
                      <span className="label-muted">{String(j + 1).padStart(2, '0')}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      <section className="section border-t">
        <div className="container-page">
          <Reveal>
            <h2 className="display-2 max-w-2xl">
              The right capability, <span className="serif-accent text-olive">applied deliberately.</span>
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link href="/services" className="btn-primary">
                See the services
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/stack"
                className="text-sm text-muted transition-colors duration-300 hover:text-olive"
              >
                Or the technology stack behind them
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
