"use client";

import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { profiles } from "@/i18n/profile";

const ease = [0.22, 1, 0.36, 1] as const;

export function SectionHead({ label, title }: { label: string; title: [string, string] }) {
  return (
    <div className="mb-16 md:mb-24">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-6 font-mono text-[11px] tracking-[0.25em] text-muted uppercase"
      >
        {label}
      </motion.p>
      <h2 className="text-4xl leading-[0.95] font-medium tracking-[-0.04em] sm:text-5xl md:text-7xl">
        {title.map((line, i) => (
          <span key={line} className="block overflow-hidden pb-[0.08em]">
            <motion.span
              className={`block ${i === 1 ? "font-serif-display italic text-white/55" : ""}`}
              initial={{ y: "110%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.1, delay: i * 0.1, ease }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h2>
    </div>
  );
}

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return <span ref={ref}>{n}</span>;
}

export function About() {
  const { settings } = useTheme();
  const p = profiles[settings.locale];

  return (
    <section id="about" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHead label={p.aboutLabel} title={p.aboutTitle} />

        <div className="grid gap-12 md:grid-cols-12">
          <div className="space-y-7 md:col-span-7 md:col-start-6">
            {p.story.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1, delay: i * 0.08, ease }}
                className={
                  i === 0
                    ? "text-xl leading-snug text-foreground md:text-2xl"
                    : "text-base leading-relaxed text-muted md:text-lg"
                }
              >
                {para}
              </motion.p>
            ))}
          </div>
        </div>

        <div className="mt-24 grid grid-cols-2 border-t border-white/10 md:grid-cols-4">
          {p.stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.08, ease }}
              className="border-b border-white/10 py-8 pr-4 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0"
            >
              <div className="text-5xl font-medium tracking-[-0.04em] md:text-6xl">
                <Counter value={s.value} />
                {s.suffix}
              </div>
              <div className="mt-3 font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
