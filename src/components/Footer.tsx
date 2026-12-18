"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/portfolio";
import { useTheme } from "@/context/ThemeContext";

export function Footer() {
  const { t } = useTheme();
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="border-t border-border px-6 py-8"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-xs text-muted">
          © {year} {siteConfig.name}. {t.footer.rights}
        </p>
        <p className="font-mono text-xs text-muted">{t.footer.builtWith}</p>
      </div>
    </motion.footer>
  );
}
