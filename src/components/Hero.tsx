"use client";

import { motion } from "framer-motion";
import { useCallback, useState } from "react";
import { ArrowDown } from "lucide-react";
import type Lenis from "lenis";
import { useLenis } from "@/components/SmoothScroll";
import { siteConfig } from "@/data/portfolio";
import { useTheme } from "@/context/ThemeContext";

function ParallaxOrb({
  className,
  style,
  speed = 0.15,
  animationDelay,
}: {
  className: string;
  style: React.CSSProperties;
  speed?: number;
  animationDelay?: string;
}) {
  const [offset, setOffset] = useState(0);

  useLenis(
    useCallback(
      (lenis: Lenis) => {
        setOffset(lenis.scroll * speed);
      },
      [speed],
    ),
  );

  return (
    <div
      className={className}
      style={{
        ...style,
        transform: `translateY(${-offset}px)`,
        animationDelay,
      }}
    />
  );
}

export function Hero() {
  const { t } = useTheme();

  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden px-6 pb-20">
      <div className="grid-bg absolute inset-0" />
      <div className="noise-overlay" />

      <ParallaxOrb
        className="glow-orb animate-float -top-32 left-1/4 h-96 w-96 opacity-30"
        style={{
          background: "radial-gradient(circle, var(--color-accent-soft) 0%, transparent 70%)",
        }}
        speed={0.12}
      />
      <ParallaxOrb
        className="glow-orb animate-float -right-20 top-1/3 h-72 w-72 opacity-20 animate-glow-pulse"
        style={{
          background: "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
        }}
        speed={0.08}
        animationDelay="3s"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 font-mono text-sm tracking-widest text-accent uppercase"
        >
          {t.hero.label}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
        >
          <span className="gradient-text">{siteConfig.name}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3 text-xl text-foreground sm:text-2xl"
        >
          {t.site.role}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-10 max-w-lg text-base text-muted sm:text-lg"
        >
          {t.site.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#projects"
            className="btn-luxury group relative overflow-hidden rounded-full bg-accent px-8 py-3 text-sm font-medium text-background accent-glow-sm"
          >
            {t.hero.viewWork}
          </a>
          <a
            href="#contact"
            className="btn-luxury btn-luxury-outline rounded-full border border-border px-8 py-3 text-sm text-foreground transition-all hover:bg-surface"
          >
            {t.hero.contactMe}
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted transition-colors duration-300 hover:text-foreground"
        aria-label={t.hero.scrollToAbout}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2.4, ease: [0.45, 0, 0.55, 1] }}
        >
          <ArrowDown size={20} />
        </motion.div>
      </motion.a>
    </section>
  );
}
