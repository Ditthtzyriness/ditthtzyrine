import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { site } from '@/data/site';
import { projects } from '@/data/projects';
import { expertiseCategories } from '@/data/expertise';
import { Reveal } from '@/components/reveal';
import { Magnetic } from '@/components/magnetic';
import { SectionLabel } from '@/components/section-label';
import { ScrollIndicator } from '@/components/scroll-indicator';
import { HeroMark } from '@/components/hero-mark';
import { AvailabilityBadge } from '@/components/availability-badge';
import { ProjectCard } from '@/components/project-card';

export default function HomePage() {
  const featured = projects.slice(0, 2);

  return (
    <>
      <section className="relative flex min-h-[92svh] flex-col justify-center overflow-hidden">
        <div aria-hidden className="hero-grid absolute inset-0" />
        <div className="container-page relative">
          {site.availability && (
            <Reveal>
              <AvailabilityBadge text={site.availabilityText} />
            </Reveal>
          )}
          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1fr_auto]">
            <div>
              <Reveal delay={0.05}>
                <p className="label">Independent Software Developer</p>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="display-1 mt-6">
                  Engineering
                  <br />
                  <span className="serif-accent text-olive">Digital Experiences.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="body-lg mt-7 max-w-xl">
                  I build thoughtful digital products, scalable applications, and meaningful
                  software experiences.
                </p>
              </Reveal>
              <Reveal delay={0.26}>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Magnetic>
                    <Link href="/projects" className="btn-primary">
                      Explore My Work
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </Magnetic>
                  <Magnetic>
                    <Link href="/contact" className="btn-secondary">
                      Let&apos;s Connect
                    </Link>
                  </Magnetic>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.3} className="hidden lg:block">
              <HeroMark />
            </Reveal>
          </div>
          <Reveal delay={0.4}>
            <div className="mt-16 lg:mt-24">
              <ScrollIndicator />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section border-t">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionLabel index="01">Profile</SectionLabel>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <p className="font-display text-2xl font-medium leading-snug tracking-tight text-ivory sm:text-3xl lg:text-4xl">
                Good software is not only functional. It is{' '}
                <span className="serif-accent text-olive">thoughtfully designed</span>, carefully
                engineered, and built to solve real problems.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="body mt-8 max-w-2xl">
                DITTH is the independent practice of a full-stack developer — planning,
                architecting, building, and maintaining software as one coherent craft. The work
                spans interfaces, APIs, data models, and the infrastructure between them.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 text-sm text-olive transition-colors duration-300 hover:text-beige"
              >
                More about the practice
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section border-t">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <SectionLabel index="02">Selected Work</SectionLabel>
              <h2 className="display-2 mt-5">
                Projects, <span className="serif-accent text-olive">built deliberately.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link href="/projects" className="btn-secondary">
                All Projects
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-x-12">
            {featured.map((project, i) => (
              <Reveal
                key={project.slug}
                delay={i * 0.08}
                className={i === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}
              >
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t">
        <div className="container-page">
          <Reveal>
            <SectionLabel index="03">Capabilities</SectionLabel>
          </Reveal>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {expertiseCategories.slice(0, 3).map((category, i) => (
              <Reveal key={category.id} delay={i * 0.08}>
                <div className="border-t pt-6">
                  <p className="label-muted">{category.index}</p>
                  <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-ivory">
                    {category.title}
                  </h3>
                  <p className="body mt-3">{category.description}</p>
                  <ul className="mt-5 space-y-2">
                    {category.items.map((item) => (
                      <li key={item} className="border-t pt-2 text-sm text-beige/80">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <Link
              href="/expertise"
              className="mt-12 inline-flex items-center gap-2 text-sm text-olive transition-colors duration-300 hover:text-beige"
            >
              Full expertise
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section border-t">
        <div className="container-page">
          <Reveal>
            <SectionLabel index="04" muted>
              Next
            </SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="display-1 mt-6 max-w-3xl">
              Let&apos;s build something{' '}
              <span className="serif-accent text-olive">considered.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Magnetic>
                <Link href="/contact" className="btn-primary">
                  Start a Conversation
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
              </Magnetic>
              <Link
                href="/services"
                className="text-sm text-muted transition-colors duration-300 hover:text-olive"
              >
                See what I build
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
