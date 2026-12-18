"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";
import { profiles } from "@/i18n/profile";
import { SectionHead } from "./About";

const ease = [0.22, 1, 0.36, 1] as const;

export function Marquee() {
  const { settings } = useTheme();
  const items = profiles[settings.locale].marquee;
  const row = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-white/10 py-8 select-none">
      <div className="marquee">
        {row.map((item, i) => (
          <span
            key={i}
            className="flex items-center whitespace-nowrap text-4xl font-medium tracking-[-0.03em] text-white/85 md:text-6xl"
          >
            <span className={i % 2 ? "font-serif-display italic text-white/40" : ""}>{item}</span>
            <span className="mx-8 inline-block h-2 w-2 rounded-full bg-white/30 md:mx-12" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Path() {
  const { settings } = useTheme();
  const p = profiles[settings.locale];

  return (
    <section id="path" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHead label={p.pathLabel} title={p.pathTitle} />

        <ol className="border-t border-white/10">
          {p.path.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.9, delay: i * 0.05, ease }}
              className="group relative grid gap-3 border-b border-white/10 py-8 md:grid-cols-12 md:items-baseline md:gap-6 md:py-10"
            >
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-white transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
              <span className="font-mono text-[11px] tracking-[0.25em] text-muted uppercase md:col-span-2">
                {String(i + 1).padStart(2, "0")} · {step.when}
              </span>
              <h3 className="text-2xl font-medium tracking-[-0.02em] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 md:col-span-5 md:text-4xl">
                {step.title}
              </h3>
              <p className="text-muted md:col-span-5">{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Mind() {
  const { settings } = useTheme();
  const p = profiles[settings.locale];

  return (
    <section id="mind" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHead label={p.mindLabel} title={p.mindTitle} />

        <div className="grid gap-px overflow-hidden rounded-sm bg-white/10 md:grid-cols-3">
          {p.mind.map((m, i) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.1 }}
              className="group relative bg-background p-8 transition-colors duration-700 hover:bg-[#0e0e0e] md:p-10"
            >
              <p className="mb-14 font-mono text-[11px] tracking-[0.25em] text-muted uppercase">
                {String(i + 1).padStart(2, "0")} / {m.title}
              </p>
              <p className="mb-5 font-serif-display text-4xl text-foreground italic md:text-5xl">
                {m.value}
              </p>
              <p className="leading-relaxed text-muted">{m.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 grid gap-10 md:grid-cols-12">
          <p className="font-mono text-[11px] tracking-[0.25em] text-muted uppercase md:col-span-4">
            {p.languagesLabel}
          </p>
          <div className="space-y-7 md:col-span-8">
            {p.languages.map((l, i) => (
              <div key={l.name}>
                <div className="mb-3 flex items-baseline justify-between">
                  <span className="text-xl font-medium tracking-[-0.01em] md:text-2xl">{l.name}</span>
                  <span className="font-mono text-xs tracking-[0.15em] text-muted uppercase">
                    {l.level}
                  </span>
                </div>
                <div className="h-px w-full bg-white/10">
                  <motion.div
                    className="h-px bg-white"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${l.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.6, delay: 0.2 + i * 0.1, ease }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
