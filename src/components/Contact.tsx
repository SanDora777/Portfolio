"use client";

import { motion } from "framer-motion";
import { Instagram, Mail } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { useTheme } from "@/context/ThemeContext";

function TelegramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
    </svg>
  );
}

export function Contact() {
  const { t } = useTheme();

  const socialLinks = [
    { href: `mailto:${siteConfig.email}`, icon: Mail, label: t.contact.email },
    { href: siteConfig.telegram, icon: TelegramIcon, label: t.contact.telegram },
    { href: siteConfig.instagram, icon: Instagram, label: t.contact.instagram },
  ];

  return (
    <section id="contact" className="section-glow px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 transition-shadow duration-500 hover:shadow-[0_20px_60px_rgba(0,0,0,0.2)] md:p-16"
        >
          <div
            className="glow-orb -right-20 -top-20 h-64 w-64 opacity-20"
            style={{ background: "radial-gradient(circle, var(--color-accent-soft) 0%, transparent 70%)" }}
          />

          <div className="relative z-10 text-center">
            <p className="mb-3 font-mono text-sm tracking-widest text-accent uppercase">
              {t.contact.label}
            </p>
            <h2 className="mb-4 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              {t.contact.title}
            </h2>
            <p className="mx-auto mb-10 max-w-md text-muted">{t.contact.description}</p>

            <motion.a
              href={`mailto:${siteConfig.email}`}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="btn-luxury mb-10 inline-block max-w-full break-all rounded-full bg-accent px-6 py-4 text-sm font-medium text-background accent-glow-md sm:break-normal sm:px-10 sm:text-base"
            >
              {siteConfig.email}
            </motion.a>

            <div className="flex items-center justify-center gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  aria-label={link.label}
                  className="social-icon-luxury flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted hover:border-accent/50 hover:text-foreground"
                >
                  <link.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
