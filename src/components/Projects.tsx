"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/portfolio";
import { useTheme } from "@/context/ThemeContext";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  const { t } = useTheme();
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-glow px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-3 font-mono text-sm tracking-widest text-accent uppercase">
            {t.projects.label}
          </p>
          <h2 className="mb-4 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            {t.projects.title}
          </h2>
          <p className="mb-12 max-w-2xl text-muted">{t.projects.intro}</p>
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
