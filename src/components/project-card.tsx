import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/data/projects';
import { ProjectVisual } from './project-visual';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <article>
        <div className="overflow-hidden rounded-lg border transition-colors duration-300 group-hover:border-strong">
          <ProjectVisual project={project} />
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <p className="label-muted">
              {project.category} · {project.status}
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-ivory transition-colors duration-300 group-hover:text-olive sm:text-2xl">
              {project.title}
            </h3>
            <p className="body mt-2 max-w-xl">{project.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.slice(0, 4).map((tech) => (
                <li key={tech} className="tag">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
          <span
            aria-hidden
            className="mt-1 shrink-0 rounded-full border p-2.5 text-beige transition-colors duration-300 group-hover:border-olive group-hover:text-olive"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </article>
    </Link>
  );
}
