import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { site } from '@/data/site';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Who I am, how I think, and how I work — the engineering philosophy and creative practice behind DITTH.',
  alternates: { canonical: '/about' }
};

const facts = [
  { label: 'Role', value: 'Independent Software Developer' },
  { label: 'Focus', value: 'Full-stack product engineering' },
  { label: 'Practice', value: 'Design, architecture, build, maintenance' },
  { label: 'Status', value: site.availabilityText }
];

export default function AboutPage() {
  return (
    <div className="pb-8 pt-32 sm:pt-40">
      <div className="container-page">
        <Reveal>
          <SectionLabel index="01">About</SectionLabel>
          <h1 className="display-1 mt-6 max-w-3xl">
            The person behind <span className="serif-accent text-olive">DITTH.</span>
          </h1>
        </Reveal>
      </div>

      <div className="container-page mt-16 grid gap-12 sm:mt-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <div
                aria-hidden
                className="grid aspect-square w-full max-w-[260px] place-items-center rounded-lg border bg-surface-2"
              >
                <span className="font-serif text-8xl italic leading-none text-olive">D</span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <dl className="mt-10 divide-y divide-[rgba(213,208,189,0.12)] border-y">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex items-baseline justify-between gap-6 py-4">
                    <dt className="label-muted">{fact.label}</dt>
                    <dd className="text-right text-sm text-beige/85">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8">
          <Reveal>
            <section aria-labelledby="about-introduction">
              <h2
                id="about-introduction"
                className="font-display text-lg font-semibold tracking-tight text-olive"
              >
                Introduction
              </h2>
              <p className="prose-editorial mt-5">
                I&apos;m DITTH — an independent software developer. I design and build digital
                products end to end: the interface, the API behind it, the data model underneath,
                and the infrastructure that keeps it running. I work independently by choice,
                which means every decision — visual, technical, or structural — is made
                deliberately and owned completely.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="about-who" className="mt-14">
              <h2
                id="about-who"
                className="font-display text-lg font-semibold tracking-tight text-olive"
              >
                Who I Am
              </h2>
              <p className="prose-editorial mt-5">
                I care about software the way editors care about prose. Not just whether it works,
                but whether it reads well — whether the next person can open the codebase and
                understand what was intended, and why. That belief shapes everything: typed
                contracts, explicit validation, small modules, and documentation that keeps up
                with the code.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="about-philosophy" className="mt-14">
              <h2
                id="about-philosophy"
                className="font-display text-lg font-semibold tracking-tight text-olive"
              >
                Engineering Philosophy
              </h2>
              <p className="mt-5 max-w-2xl font-display text-xl font-medium leading-snug tracking-tight text-ivory sm:text-2xl">
                Good software is not only functional. It is{' '}
                <span className="serif-accent text-olive">thoughtfully designed</span>, carefully
                engineered, and built to solve real problems.
              </p>
              <p className="prose-editorial mt-5">
                Function is the entry requirement, not the finish line. A feature that works but
                confuses is unfinished. A system that ships but cannot be maintained is a debt,
                not a delivery. I optimize for the long term: boring dependencies, clear
                boundaries, and honest trade-offs made out loud.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="about-creative" className="mt-14">
              <h2
                id="about-creative"
                className="font-display text-lg font-semibold tracking-tight text-olive"
              >
                Creative Thinking
              </h2>
              <p className="prose-editorial mt-5">
                The design sense is editorial — calm palettes, strong typography, generous
                whitespace, and asymmetry where it guides the eye. Constraints are treated as
                instruments: fewer colors, fewer fonts, fewer moving parts, each one earning its
                place. The result should feel quiet and considered without relying on effects.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="about-approach" className="mt-14">
              <h2
                id="about-approach"
                className="font-display text-lg font-semibold tracking-tight text-olive"
              >
                Development Approach
              </h2>
              <p className="prose-editorial mt-5">
                Work moves through discovery, strategy, architecture, development, testing,
                deployment, and maintenance — in that order, without skipping steps. Requirements
                are understood before they are planned, planned before they are built, and
                verified honestly before they are reported as done. Small increments, strict
                typing, and server-side validation from the first commit.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="about-interests" className="mt-14">
              <h2
                id="about-interests"
                className="font-display text-lg font-semibold tracking-tight text-olive"
              >
                Personal Interests
              </h2>
              <p className="prose-editorial mt-5">
                Outside the editor: typography, architecture, and the quiet craft of tools that
                last. I pay attention to how good products age — which decisions compound, and
                which ones rot. Most of what I know about software design, I learned watching
                systems either stay legible or stop being so.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="about-focus" className="mt-14">
              <h2
                id="about-focus"
                className="font-display text-lg font-semibold tracking-tight text-olive"
              >
                Current Focus
              </h2>
              <p className="prose-editorial mt-5">
                Right now the focus is <strong>DITTH AI Office</strong> — a multi-agent workspace
                concept where specialized AI roles plan, build, and review under explicit human
                direction — alongside the <strong>Telegram Business AI</strong> ecosystem and the
                platforms that will carry them. The through-line is always the same: software
                that is specialized, inspectable, and correctable.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <div className="mt-16 flex flex-wrap items-center gap-6 border-t pt-10">
              <Link href="/journey" className="btn-secondary">
                The journey so far
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/contact"
                className="text-sm text-muted transition-colors duration-300 hover:text-olive"
              >
                Or start a conversation
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
