"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { PhoneMockup } from "./PhoneMockup";
import { BrowserMockup } from "./BrowserMockup";
import { assetPath } from "@/lib/assetPath";

interface GalleryScreenshot {
  src: string;
  caption: string;
}

interface ProjectGalleryProps {
  screenshots: GalleryScreenshot[];
  accentColor: string;
  projectTitle: string;
  previewLabel: string;
  variant?: "mobile" | "web";
}

export function ProjectGallery({
  screenshots,
  accentColor,
  projectTitle,
  previewLabel,
  variant = "mobile",
}: ProjectGalleryProps) {
  const [active, setActive] = useState(0);
  const current = screenshots[active];
  const isWeb = variant === "web";
  const Mockup = isWeb ? BrowserMockup : PhoneMockup;

  return (
    <div className="animate-fade-up animation-delay-150">
      <h2 className="mb-6 font-mono text-sm uppercase tracking-widest text-accent">
        {previewLabel}
      </h2>
      <div className="rounded-3xl border border-border bg-surface p-6 md:p-10">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:gap-12">
          <div
            className={`w-full shrink-0 lg:sticky lg:top-28 ${
              isWeb ? "max-w-[640px]" : "max-w-[280px]"
            }`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.src}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <Mockup
                  src={current.src}
                  alt={`${projectTitle} · ${current.caption}`}
                  accentColor={accentColor}
                  priority
                />
              </motion.div>
            </AnimatePresence>
            <p className="mt-5 text-center text-sm text-muted">{current.caption}</p>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-2">
            {screenshots.map((shot, i) => (
              <button
                key={shot.src}
                type="button"
                onClick={() => setActive(i)}
                className={`group relative overflow-hidden rounded-2xl border p-1.5 text-left transition-all duration-300 active:scale-[0.98] ${
                  active === i
                    ? "border-accent/50 bg-background accent-glow-sm"
                    : "border-border bg-background/50 hover:border-accent/30"
                }`}
              >
                <div
                  className={`relative overflow-hidden rounded-xl bg-black ${
                    isWeb ? "aspect-[16/10]" : "aspect-[9/19.5]"
                  }`}
                >
                  <Image
                    src={assetPath(shot.src)}
                    alt={shot.caption}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="160px"
                  />
                </div>
                <p className="mt-2 truncate px-1 text-xs text-muted">{shot.caption}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
