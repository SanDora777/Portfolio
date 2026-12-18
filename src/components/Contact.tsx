"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { useTheme } from "@/context/ThemeContext";
import { profiles } from "@/i18n/profile";
import { SectionHead } from "./About";

export function Contact() {
  const { t, settings } = useTheme();
  const p = profiles[settings.locale];

  const socialLinks = [
    { href: siteConfig.telegram, label: t.contact.telegram },
    { href: siteConfig.instagram, label: t.contact.instagram },
    { href: `mailto:${siteConfig.email}`, label: t.contact.email },
  ];

  return (
    <section id="contact" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHead label={p.contactLabel} title={p.contactTitle} />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mb-14 max-w-md text-lg text-muted"
        >
          {p.contactText}
        </motion.p>

        <a
          href={`mailto:${siteConfig.email}`}
          className="group flex items-center justify-between gap-6 border-y border-white/10 py-10 transition-colors duration-500 hover:border-white/40"
        >
          <span className="text-[6.5vw] leading-none font-medium tracking-[-0.04em] break-all transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3 md:text-[4.5vw] xl:text-6xl">
            {siteConfig.email}
          </span>
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/20 transition-all duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-background md:h-20 md:w-20">
            <ArrowUpRight size={24} />
          </span>
        </a>

        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className="link-underline font-mono text-xs tracking-[0.2em] text-muted uppercase transition-colors hover:text-foreground"
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
