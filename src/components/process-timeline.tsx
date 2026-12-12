'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Reveal } from './reveal';

const steps = [
  {
    index: '01',
    phase: 'Discovery',
    title: 'Understanding the requirements.',
    description:
      'Every engagement starts with listening. What problem is being solved, for whom, and what does success actually look like? Assumptions are surfaced early, before they become expensive.'
  },
  {
    index: '02',
    phase: 'Strategy',
    title: 'Planning the technical direction.',
    description:
      'Scope is drawn honestly: what ships first, what waits, and what is deliberately left out. The plan favors a small, solid core over a large, fragile one.'
  },
  {
    index: '03',
    phase: 'Architecture',
    title: 'Designing the system structure.',
    description:
      'Data models, API contracts, and module boundaries are designed before implementation begins — so the structure is easy to reason about and cheap to change.'
  },
  {
    index: '04',
    phase: 'Development',
    title: 'Implementing the application.',
    description:
      'Built in small, verifiable increments with strict typing and server-side validation from the first commit. Progress is visible, never vague.'
  },
  {
    index: '05',
    phase: 'Testing',
    title: 'Verifying quality and reliability.',
    description:
      'Type checks, lint, production builds, and honest manual verification across desktop and mobile. Nothing is reported as passing unless it was actually executed.'
  },
  {
    index: '06',
    phase: 'Deployment',
    title: 'Preparing production infrastructure.',
    description:
      'Health checks, correct start commands, environment variables documented, and secrets never committed. Deployment is configured so releases stay boring.'
  },
  {
    index: '07',
    phase: 'Maintenance',
    title: 'Improving and maintaining the product.',
    description:
      'Software is finished when it is retired, not before. Dependencies are updated, the design system evolves, and the documentation keeps up with the code.'
  }
];

export function ProcessTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.75', 'end 0.6']
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const reduce = useReducedMotion();

  return (
    <ol
      ref={ref}
      className="relative space-y-14 border-l border-[rgba(213,208,189,0.12)] pl-8 sm:pl-12"
    >
      {!reduce && (
        <motion.span
          aria-hidden
          className="absolute -left-px top-0 h-full w-px origin-top bg-olive"
          style={{ scaleY }}
        />
      )}
      {steps.map((step, i) => (
        <li key={step.index} className="relative">
          <span
            aria-hidden
            className="absolute -left-[41px] top-0 grid h-6 w-6 place-items-center rounded-full border bg-obsidian font-display text-[10px] font-medium text-olive sm:-left-[61px]"
          >
            {step.index}
          </span>
          <Reveal delay={i * 0.04}>
            <p className="label-muted">{step.phase}</p>
            <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-ivory sm:text-2xl">
              {step.title}
            </h2>
            <p className="body mt-3 max-w-2xl">{step.description}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
