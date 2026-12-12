import type { Metadata } from 'next';
import { projects } from '@/data/projects';
import { ProjectFilter } from '@/components/project-filter';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Selected work by DITTH — AI systems, web applications, and platforms, each engineered deliberately from data model to interface.',
  alternates: { canonical: '/projects' }
};

export default function ProjectsPage() {
  return (
    <div className="pt-32 sm:pt-40">
      <div className="container-page">
        <Reveal>
          <SectionLabel index="04">Projects</SectionLabel>
          <h1 className="display-1 mt-6 max-w-3xl">
            Selected <span className="serif-accent text-olive">work.</span>
          </h1>
          <p className="body-lg mt-7 max-w-2xl">
            Systems and products, each designed before it was coded. Filter by category, or open
            a project to read the problem, the architecture, and the decisions behind it.
          </p>
        </Reveal>

        <div className="mt-16 pb-8">
          <ProjectFilter projects={projects} />
        </div>
      </div>
    </div>
  );
}
