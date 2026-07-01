"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Project } from "@/data/portfolio";
import { assetPath } from "@/lib/assetPath";

interface ProjectCoverProps {
  project: Project;
  large?: boolean;
  animated?: boolean;
}

function getProjectIcon(project: Project) {
  return assetPath(project.icon ?? `/projects/${project.id}/icon.png`);
}

function CoverBadges({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  return (
    <div className={`absolute left-4 top-4 flex gap-2 ${className}`}>
      <span className="rounded-full border border-white/10 bg-black/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/70 backdrop-blur-sm">
        {project.type}
      </span>
      {project.subtitle && (
        <span
          className="rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-wider backdrop-blur-sm"
          style={{
            borderColor: `${project.color}44`,
            color: project.color,
            backgroundColor: `${project.color}11`,
          }}
        >
          {project.subtitle}
        </span>
      )}
    </div>
  );
}

function CoverBackdrop({ project }: { project: Project }) {
  return (
    <>
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background: `radial-gradient(circle at 50% 80%, ${project.color}33 0%, transparent 55%)`,
        }}
      />
      <div className="project-cover-grid absolute inset-0 opacity-15" />
    </>
  );
}

export function ProjectCover({ project, large = false, animated = true }: ProjectCoverProps) {
  const iconSrc = getProjectIcon(project);
  const iconSize = large ? 48 : 40;
  const coverHeight = large ? "h-52 md:h-72" : "h-48 md:h-52";
  const isWeb = project.type === "web";

  if (project.coverImage) {
    return (
      <div
        className={`relative overflow-hidden ${coverHeight}`}
        style={{
          background: `linear-gradient(160deg, ${project.gradientFrom} 0%, #0a0a0b 45%, ${project.gradientTo}18 100%)`,
        }}
      >
        <CoverBackdrop project={project} />

        <div
          className={`absolute inset-0 flex items-end justify-center px-4 pb-0 pt-6 ${
            isWeb ? "items-center pb-4 pt-4" : ""
          }`}
        >
          <motion.div
            className={
              isWeb
                ? "relative w-[88%] max-w-[520px]"
                : "relative w-[38%] max-w-[140px] min-w-[100px]"
            }
            whileHover={animated ? { y: -4, scale: 1.02 } : undefined}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div
              className="absolute -inset-2 rounded-[1.5rem] opacity-50 blur-xl"
              style={{ backgroundColor: project.color }}
            />
            {isWeb ? (
              <div
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111] shadow-2xl"
                style={{
                  boxShadow: `0 16px 40px rgba(0,0,0,0.5), 0 0 0 1px ${project.color}25`,
                }}
              >
                <div className="flex items-center gap-2 border-b border-white/10 bg-[#0a0a0a] px-3 py-2">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                  </div>
                  <div className="mx-auto h-4 w-full max-w-[120px] rounded bg-white/5" />
                </div>
                <div className="relative aspect-[16/10] overflow-hidden bg-black">
                  <Image
                    src={assetPath(project.coverImage)}
                    alt={project.title}
                    fill
                    className="object-cover object-top"
                    sizes="520px"
                  />
                </div>
              </div>
            ) : (
              <div
                className="relative overflow-hidden rounded-[1.25rem] border border-white/10 bg-black p-1 shadow-2xl"
                style={{
                  boxShadow: `0 16px 40px rgba(0,0,0,0.5), 0 0 0 1px ${project.color}25`,
                }}
              >
                <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1rem]">
                  <Image
                    src={assetPath(project.coverImage)}
                    alt={project.title}
                    fill
                    className="object-cover object-top"
                    sizes="140px"
                  />
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {!isWeb && (
          <div className="absolute right-4 top-4">
            <div
              className="overflow-hidden rounded-[22%] shadow-lg ring-1 ring-white/20"
              style={{ width: iconSize, height: iconSize }}
            >
              <Image
                src={iconSrc}
                alt={`${project.title} icon`}
                width={iconSize}
                height={iconSize}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-surface via-surface/80 to-transparent" />
        <CoverBadges project={project} />
      </div>
    );
  }

  const fallbackIconSize = large ? 96 : 80;

  return (
    <div
      className={`relative overflow-hidden ${coverHeight}`}
      style={{
        background: `linear-gradient(135deg, ${project.gradientFrom} 0%, #0a0a0b 50%, ${project.gradientTo}33 100%)`,
      }}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at 70% 30%, ${project.color}44 0%, transparent 60%)`,
        }}
      />
      <div className="project-cover-grid absolute inset-0 opacity-20" />
      {animated ? (
        <motion.div
          className="absolute -right-6 -top-6 h-32 w-32 rounded-full blur-3xl"
          style={{ backgroundColor: project.color }}
          animate={{ opacity: [0.15, 0.35, 0.15], scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : (
        <div
          className="absolute -right-6 -top-6 h-32 w-32 rounded-full opacity-25 blur-3xl"
          style={{ backgroundColor: project.color }}
        />
      )}
      <div className="absolute inset-0 flex items-center justify-center">
        {animated ? (
          <motion.div
            className="relative overflow-hidden rounded-[22%] shadow-2xl ring-1 ring-white/15"
            style={{ width: fallbackIconSize, height: fallbackIconSize }}
            whileHover={{ scale: 1.06, rotate: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Image
              src={iconSrc}
              alt={`${project.title} icon`}
              width={fallbackIconSize}
              height={fallbackIconSize}
              className="h-full w-full object-cover"
            />
          </motion.div>
        ) : (
          <div
            className="relative overflow-hidden rounded-[22%] shadow-2xl ring-1 ring-white/15"
            style={{ width: fallbackIconSize, height: fallbackIconSize }}
          >
            <Image
              src={iconSrc}
              alt={`${project.title} icon`}
              width={fallbackIconSize}
              height={fallbackIconSize}
              className="h-full w-full object-cover"
            />
          </div>
        )}
      </div>

      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface to-transparent" />
      <CoverBadges project={project} className="bg-black/30" />
    </div>
  );
}
