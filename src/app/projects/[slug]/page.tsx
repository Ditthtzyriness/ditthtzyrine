import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects, getProjectBySlug } from '@/data/projects';
import { ProjectVisual } from '@/components/project-visual';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';

const heading = 'font-display text-lg font-semibold tracking-tight text-olive';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({
  params
}: {
  params: { slug: string };
}): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} — DITTH`,
      description: project.summary,
      type: 'article'
    }
  };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const meta = [
    { label: 'Role', value: project.role },
    { label: 'Status', value: project.status },
    { label: 'Year', value: project.year },
    { label: 'Category', value: project.category }
  ];

  return (
    <article className="pt-32 sm:pt-40">
      <div className="container-page">
        <Reveal>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-olive"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            All projects
          </Link>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionLabel index={project.category}>{project.status}</SectionLabel>
              <h1 className="display-1 mt-6">{project.title}</h1>
              <p className="body-lg mt-6 max-w-xl">{project.tagline}</p>
            </div>
            <div className="lg:col-span-5 lg:pt-2">
              <dl className="divide-y divide-[rgba(213,208,189,0.12)] border-y">
                {meta.map((item) => (
                  <div key={item.label} className="flex items-baseline justify-between gap-6 py-4">
                    <dt className="label-muted">{item.label}</dt>
                    <dd className="text-right text-sm text-beige/85">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="group mt-14 overflow-hidden rounded-lg border">
            <ProjectVisual project={project} />
          </div>
        </Reveal>

        <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <Reveal>
              <section aria-labelledby="overview">
                <h2 id="overview" className={heading}>
                  Overview
                </h2>
                <div className="prose-editorial mt-5">
                  {project.description.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>
              </section>
            </Reveal>

            <Reveal>
              <section aria-labelledby="problem" className="mt-14">
                <h2 id="problem" className={heading}>
                  Problem & Objectives
                </h2>
                <p className="body mt-5 max-w-2xl">{project.problem}</p>
                <ul className="mt-7 space-y-3">
                  {project.objectives.map((objective) => (
                    <li
                      key={objective}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-beige/85"
                    >
                      <span
                        aria-hidden
                        className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-[2px] bg-olive"
                      />
                      {objective}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>

            <Reveal>
              <section aria-labelledby="architecture" className="mt-14">
                <h2 id="architecture" className={heading}>
                  Architecture
                </h2>
                <p className="body mt-5 max-w-2xl">{project.architecture}</p>
              </section>
            </Reveal>

            <Reveal>
              <section aria-labelledby="contributions" className="mt-14">
                <h2 id="contributions" className={heading}>
                  Development Contributions
                </h2>
                <ul className="mt-5 divide-y divide-[rgba(213,208,189,0.12)] border-y">
                  {project.contributions.map((contribution) => (
                    <li
                      key={contribution}
                      className="py-3.5 text-[15px] leading-relaxed text-beige/85"
                    >
                      {contribution}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <div className="space-y-12 lg:sticky lg:top-28">
              <Reveal>
                <section aria-labelledby="features">
                  <h2 id="features" className={heading}>
                    Key Features
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-[15px] leading-relaxed text-beige/85"
                      >
                        <span
                          aria-hidden
                          className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-[2px] bg-olive"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <Reveal>
                <section aria-labelledby="stack">
                  <h2 id="stack" className={heading}>
                    Technology Stack
                  </h2>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <Reveal>
                <section aria-labelledby="outcome">
                  <h2 id="outcome" className={heading}>
                    Outcome
                  </h2>
                  <p className="body mt-5">{project.outcome}</p>
                </section>
              </Reveal>

              <Reveal>
                <section aria-labelledby="links">
                  <h2 id="links" className={heading}>
                    Links
                  </h2>
                  {project.links.live || project.links.source ? (
                    <ul className="mt-5 space-y-3">
                      {project.links.live && (
                        <li>
                          <a
                            href={project.links.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm text-olive transition-colors hover:text-beige"
                          >
                            Live deployment
                            <ArrowUpRight className="h-4 w-4" aria-hidden />
                          </a>
                        </li>
                      )}
                      {project.links.source && (
                        <li>
                          <a
                            href={project.links.source}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm text-olive transition-colors hover:text-beige"
                          >
                            Source code
                            <ArrowUpRight className="h-4 w-4" aria-hidden />
                          </a>
                        </li>
                      )}
                    </ul>
                  ) : (
                    <p className="body mt-5">
                      Source and live deployment details are available on request —{' '}
                      <Link
                        href="/contact"
                        className="text-olive underline underline-offset-4 transition-colors hover:text-beige"
                      >
                        get in touch
                      </Link>
                      .
                    </p>
                  )}
                </section>
              </Reveal>
            </div>
          </div>
        </div>

        <Reveal>
          <div className="mb-8 mt-20 border-t pb-4 pt-12">
            <p className="label-muted">Next</p>
            <h2 className="display-2 mt-5 max-w-2xl">
              Let&apos;s build something{' '}
              <span className="serif-accent text-olive">considered.</span>
            </h2>
            <div className="mt-8">
              <Link href="/contact" className="btn-primary">
                Start a Conversation
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
