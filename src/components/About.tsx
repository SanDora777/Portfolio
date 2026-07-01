"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";
import { useTheme } from "@/context/ThemeContext";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export function About() {
  const { t } = useTheme();

  return (
    <section id="about" className="section-glow px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          variants={fadeUp}
        >
          <p className="mb-3 font-mono text-sm tracking-widest text-accent uppercase">
            {t.about.label}
          </p>
          <h2 className="mb-12 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            {t.about.title}
          </h2>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            variants={fadeUp}
            className="space-y-6"
          >
            <p className="text-lg leading-relaxed text-muted">{t.about.intro}</p>
            <p className="text-lg leading-relaxed text-muted">{t.about.experience}</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            variants={fadeUp}
          >
            <p className="mb-6 font-mono text-sm text-muted">{t.about.techStack}</p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className="skill-pill rounded-full border border-border bg-surface px-4 py-2 text-sm text-foreground hover:border-accent/40 hover:bg-surface-hover"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
