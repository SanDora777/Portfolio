"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/portfolio";
import { useTheme } from "@/context/ThemeContext";
import { ProjectCard } from "./ProjectCard";
import { profiles } from "@/i18n/profile";

export function Projects() {
  const { t, settings } = useTheme();
  const p = profiles[settings.locale];
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-6 font-mono text-[11px] tracking-[0.25em] text-muted uppercase">
            {p.workLabel}
          </p>
          <h2 className="mb-6 text-4xl leading-[0.95] font-medium tracking-[-0.04em] sm:text-5xl md:text-7xl">
            {t.projects.title}
          </h2>
          <p className="mb-16 max-w-xl text-lg text-muted md:mb-24">{t.projects.intro}</p>
        </motion.div>

        <div className="mb-6 grid gap-5 md:grid-cols-2">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} large />
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i + featured.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
