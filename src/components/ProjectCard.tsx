"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { useTheme } from "@/context/ThemeContext";
import { ProjectCover } from "./ProjectCover";

interface ProjectCardProps {
  project: Project;
  index: number;
  large?: boolean;
}

export function ProjectCard({ project, index, large = false }: ProjectCardProps) {
  const { t } = useTheme();
  const copy = t.projects.items[project.id];

  if (!copy) return null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative ${large ? "md:col-span-2" : ""}`}
    >
      <Link
        href={`/projects/${project.id}`}
        className="card-luxury group block overflow-hidden rounded-sm border border-white/[0.07] bg-surface hover:border-white/20"
      >
        <div className="grayscale transition-[filter] duration-700 group-hover:grayscale-0"><ProjectCover project={project} large={large} /></div>

        <div className={`relative p-6 ${large ? "md:p-8" : ""}`}>
          <div
            className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20"
            style={{ backgroundColor: project.color }}
          />

          <div className="relative">
            <div className="mb-3 flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-muted">{project.year}</span>
                <h3
                  className={`mt-1 font-semibold tracking-tight text-foreground ${
                    large ? "text-2xl md:text-3xl" : "text-xl"
                  }`}
                >
                  {project.title}
                </h3>
              </div>
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-background"
                
              >
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </div>
            </div>

            <p
              className={`mb-5 text-muted ${large ? "text-base md:text-lg leading-relaxed" : "text-sm leading-relaxed"}`}
            >
              {large ? copy.longDescription : copy.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tags.slice(0, large ? 4 : 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-background px-2.5 py-1 font-mono text-xs text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
