'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { Project } from '@/data/projects';
import { ProjectCard } from './project-card';
import { cn } from '@/lib/utils';

export function ProjectFilter({ projects }: { projects: Project[] }) {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  );
  const [active, setActive] = useState('All');
  const reduce = useReducedMotion();

  const filtered =
    active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            aria-pressed={active === category}
            className={cn(
              'rounded-full border px-4 py-2 font-display text-xs font-medium uppercase tracking-widest transition-colors duration-300',
              active === category
                ? 'border-olive bg-olive/10 text-olive'
                : 'text-muted hover:border-strong hover:text-beige'
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <motion.div
        layout={!reduce}
        className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-16"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.div
              key={project.slug}
              layout={!reduce}
              initial={reduce ? undefined : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{
                duration: 0.5,
                delay: reduce ? 0 : i * 0.06,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
