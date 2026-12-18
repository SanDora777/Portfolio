"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import type Lenis from "lenis";
import { useLenis } from "@/components/SmoothScroll";
import { useTheme } from "@/context/ThemeContext";
import { locales } from "@/i18n";

const langLabel = { ru: "RU", uk: "UA", de: "DE", en: "EN" } as const;

export function Header() {
  const { t, settings, setLocale } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  const navLinks = [
    { href: "#about", label: t.nav.about },
    { href: "#projects", label: t.nav.projects },
    { href: "#contact", label: t.nav.contact },
  ];

  useLenis(
    useCallback((instance: Lenis) => {
      setScrolled(instance.scroll > 40);
    }, []),
  );

  useEffect(() => {
    if (lenis) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [lenis]);

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, lenis]);

  const langs = (
    <div className="flex items-center gap-1 font-mono text-[11px] tracking-[0.15em]">
      {locales.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span className="mx-1.5 text-white/20">/</span>}
          <button
            type="button"
            onClick={() => setLocale(l)}
            className={`transition-colors ${
              settings.locale === l ? "text-foreground" : "text-muted hover:text-foreground"
            }`}
          >
            {langLabel[l]}
          </button>
        </span>
      ))}
    </div>
  );

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled ? "border-b border-white/[0.06] bg-background/70 backdrop-blur-xl" : ""
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
          <a href="#" className="text-sm font-medium tracking-[-0.01em]">
            Nikita Lukin<span className="text-muted">®</span>
          </a>

          <div className="hidden items-center gap-10 md:flex">
            <nav className="flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="link-underline text-sm text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            {langs}
          </div>

          <button
            type="button"
            aria-label={t.a11y.toggleMenu}
            onClick={() => setOpen((o) => !o)}
            className="relative z-[70] flex h-11 w-11 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span className={`h-px w-6 bg-foreground transition-transform duration-500 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-foreground transition-transform duration-500 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-background px-6 pt-28 pb-10 md:hidden"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <span key={link.href} className="overflow-hidden">
                  <motion.a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.25 + i * 0.07, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="block text-5xl font-medium tracking-[-0.04em]"
                  >
                    {link.label}
                  </motion.a>
                </span>
              ))}
            </nav>
            {langs}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
