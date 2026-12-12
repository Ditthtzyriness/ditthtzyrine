import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Globe,
  Layers,
  AppWindow,
  Braces,
  Workflow,
  Bot,
  Network,
  Compass,
  ArrowUpRight,
  type LucideIcon
} from 'lucide-react';
import { services } from '@/data/services';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Website development, full-stack applications, SaaS, APIs, automation, AI integration, software architecture, and custom digital solutions — by DITTH.',
  alternates: { canonical: '/services' }
};

const icons: Record<string, LucideIcon> = {
  globe: Globe,
  layers: Layers,
  'app-window': AppWindow,
  braces: Braces,
  workflow: Workflow,
  bot: Bot,
  network: Network,
  compass: Compass
};

export default function ServicesPage() {
  return (
    <div className="pt-32 sm:pt-40">
      <div className="container-page">
        <Reveal>
          <SectionLabel index="06">Services</SectionLabel>
          <h1 className="display-1 mt-6 max-w-3xl">
            What I can build{' '}
            <span className="serif-accent text-olive">with you.</span>
          </h1>
          <p className="body-lg mt-7 max-w-2xl">
            Each service is scoped honestly: a clear problem, a defined shape, and an approach
            that has been proven before it is promised.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {services.map((service, i) => {
            const Icon = icons[service.icon] ?? Compass;
            return (
              <Reveal key={service.id} delay={(i % 2) * 0.06}>
                <div className="group flex h-full flex-col rounded-lg border bg-surface-2 p-8 transition-colors duration-300 hover:border-strong sm:p-10">
                  <span
                    aria-hidden
                    className="grid h-10 w-10 place-items-center rounded-md border text-olive transition-colors duration-300 group-hover:border-olive"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <h2 className="mt-6 font-display text-xl font-semibold tracking-tight text-ivory transition-colors duration-300 group-hover:text-olive sm:text-2xl">
                    {service.title}
                  </h2>
                  <p className="body mt-3 flex-1">{service.description}</p>
                  <Link
                    href="/contact"
                    className="mt-7 inline-flex items-center gap-2 text-sm text-olive transition-colors duration-300 hover:text-beige"
                  >
                    Start a conversation
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-16 border-t pt-12 pb-8">
            <p className="prose-editorial max-w-2xl">
              Every engagement follows the same process — discovery before strategy, strategy
              before architecture, architecture before code. Scope is drawn honestly, progress is
              verifiable, and nothing is reported as done before it is verified.
            </p>
            <Link href="/process" className="btn-secondary mt-10">
              See the process
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
