"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { profiles } from "@/i18n/profile";
import { assetPath } from "@/lib/assetPath";

const ease = [0.22, 1, 0.36, 1] as const;

function RevealLine({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.2, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const { settings } = useTheme();
  const p = profiles[settings.locale];
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "0%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-dvh flex-col overflow-hidden px-6 pt-28 pb-10 md:px-10"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between font-mono text-[11px] tracking-[0.25em] text-muted uppercase"
      >
        {p.meta.map((m) => (
          <span key={m} className="hidden first:inline sm:inline">
            {m}
          </span>
        ))}
      </motion.div>

      <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 py-10 md:grid-cols-12">
        <motion.div style={{ y: textY, opacity: fade }} className="relative z-10 md:col-span-7">
          <h1 className="text-[18vw] leading-[0.85] font-medium tracking-[-0.05em] text-foreground md:text-[10.5vw] xl:text-[9.5rem]">
            <RevealLine delay={0.3}>Nikita</RevealLine>
            <RevealLine delay={0.42}>
              <span className="font-serif-display italic text-white/60">Lukin</span>
            </RevealLine>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease }}
            className="mt-10 max-w-md"
          >
            <p className="mb-3 font-mono text-xs tracking-[0.2em] text-foreground uppercase">
              {p.role}
            </p>
            <p className="text-base leading-relaxed text-muted md:text-lg">{p.heroLead}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-mono btn-mono-solid">
                {p.viewWork}
                <ArrowDownRight size={16} />
              </a>
              <a href="#contact" className="btn-mono btn-mono-ghost">
                {p.contactMe}
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.6, delay: 0.2, ease }}
          className="relative mx-auto aspect-square w-full max-w-[340px] overflow-hidden rounded-sm md:col-span-5 md:max-w-[460px]"
        >
          <motion.img
            src={assetPath("/me.jpg")}
            alt="Nikita Lukin"
            style={{ y: imgY, scale: imgScale }}
            className="absolute inset-0 h-full w-full object-cover object-center grayscale contrast-[1.15] brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-5 left-5 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] text-foreground uppercase">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>
            {p.available}
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="relative z-10 mx-auto flex w-full max-w-7xl items-center gap-4 font-mono text-[11px] tracking-[0.25em] text-muted uppercase transition-colors hover:text-foreground"
      >
        <span className="relative h-10 w-px overflow-hidden bg-white/10">
          <motion.span
            className="absolute left-0 top-0 h-1/2 w-px bg-white"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          />
        </span>
        {p.scroll}
      </motion.a>
    </section>
  );
}
