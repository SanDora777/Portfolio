"use client";

import { Check, ExternalLink } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { useTheme } from "@/context/ThemeContext";
import { ProjectCover } from "./ProjectCover";
import { ProjectGallery } from "./ProjectGallery";

interface ProjectDetailProps {
  project: Project;
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const { t } = useTheme();
  const copy = t.projects.items[project.id];

  if (!copy) return null;

  const screenshots =
    project.screenshots?.map((shot, index) => ({
      src: shot.src,
      caption: copy.screenshotCaptions[index] ?? "",
    })) ?? [];

  const previewLabel =
    project.type === "web" ? t.projectPage.sitePreview : t.projectPage.appPreview;

  return (
    <div className="animate-fade-up">
      <div className="overflow-hidden rounded-3xl border border-border">
        <ProjectCover project={project} large animated={false} />
      </div>

      <div className="mt-10 animate-fade-up animation-delay-100">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span className="font-mono text-sm text-muted">{project.year}</span>
          <span className="text-muted">·</span>
          <span className="rounded-full border border-border px-3 py-1 font-mono text-xs uppercase tracking-wider text-muted">
            {t.projectPage.types[project.type]}
          </span>
        </div>

        <h1 className="mb-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        {project.subtitle && (
          <p
            className="mb-6 font-mono text-sm tracking-wider"
            style={{ color: project.color }}
          >
            {project.subtitle}
          </p>
        )}

        <p className="mb-10 text-lg leading-relaxed text-muted md:text-xl">
          {copy.longDescription}
        </p>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-10 inline-flex items-center gap-2 rounded-full border px-5 py-3 font-mono text-sm transition-colors hover:border-accent/50 hover:bg-accent/10"
            style={{
              borderColor: `${project.color}44`,
              color: project.color,
            }}
          >
            {t.projectPage.visitLiveSite}
            <ExternalLink size={16} />
          </a>
        )}
      </div>

      {screenshots.length > 0 && (
        <div className="mb-10">
          <ProjectGallery
            screenshots={screenshots}
            accentColor={project.color}
            projectTitle={project.title}
            previewLabel={previewLabel}
            variant={project.type === "web" ? "web" : "mobile"}
          />
        </div>
      )}

      <div className="mb-10 animate-fade-up animation-delay-200">
        <h2 className="mb-6 font-mono text-sm uppercase tracking-widest text-accent">
          {t.projectPage.keyFeatures}
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {copy.highlights.map((item, i) => (
            <li
              key={item}
              className="animate-fade-up flex items-start gap-3 rounded-xl border border-border bg-surface p-4"
              style={{ animationDelay: `${300 + i * 60}ms` }}
            >
              <div
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                style={{
                  backgroundColor: `${project.color}22`,
                  color: project.color,
                }}
              >
                <Check size={12} />
              </div>
              <span className="text-sm leading-relaxed text-foreground/90">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="animate-fade-up animation-delay-300">
        <h2 className="mb-4 font-mono text-sm uppercase tracking-widest text-accent">
          {t.projectPage.techStack}
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-surface px-4 py-2 font-mono text-sm text-muted transition-colors hover:border-accent/40 hover:text-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
