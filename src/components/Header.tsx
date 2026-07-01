"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, Settings, X } from "lucide-react";
import type Lenis from "lenis";
import { useLenis } from "@/components/SmoothScroll";
import { useTheme } from "@/context/ThemeContext";
import { SettingsPanel } from "@/components/SettingsPanel";

export function Header() {
  const { t } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const settingsAnchorRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  const closeSettings = useCallback(() => setSettingsOpen(false), []);
  const toggleSettings = useCallback(() => {
    setSettingsOpen((open) => !open);
    setMobileOpen(false);
  }, []);

  const navLinks = [
    { href: "#about", label: t.nav.about },
    { href: "#projects", label: t.nav.projects },
    { href: "#contact", label: t.nav.contact },
  ];

  useLenis(
    useCallback((instance: Lenis) => {
      setScrolled(instance.scroll > 20);
    }, []),
  );

  useEffect(() => {
    if (lenis) return;

    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [lenis]);

  useEffect(() => {
    if (!lenis) return;
    const shouldLock = mobileOpen || settingsOpen;
    if (shouldLock) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [mobileOpen, settingsOpen, lenis]);

  useEffect(() => {
    const shouldLock = mobileOpen || settingsOpen;
    document.body.style.overflow = shouldLock ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, settingsOpen]);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,backdrop-filter,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? "border-b border-border bg-background/75 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="font-mono text-sm tracking-wider text-foreground transition-colors duration-300 hover:text-accent"
        >
          NL<span className="text-accent">.</span>
        </a>

        <div className="flex items-center gap-2 md:gap-4">
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link-luxury text-sm text-muted hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div ref={settingsAnchorRef} className="relative">
            <button
              type="button"
              onClick={toggleSettings}
              aria-label={t.settings.open}
              aria-expanded={settingsOpen}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted transition-all duration-300 hover:border-accent/50 hover:text-foreground active:scale-95 md:h-9 md:w-9"
            >
              <Settings size={16} />
            </button>
            <SettingsPanel
              open={settingsOpen}
              onClose={closeSettings}
              anchorRef={settingsAnchorRef}
            />
          </div>

          <button
            type="button"
            aria-label={t.a11y.toggleMenu}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-foreground transition-colors duration-300 hover:bg-surface active:bg-surface md:hidden"
            onClick={() => {
              setMobileOpen((open) => !open);
              setSettingsOpen(false);
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={mobileOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{
          duration: mobileOpen ? 0.35 : 0.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`overflow-hidden border-b border-border bg-background/95 backdrop-blur-2xl md:hidden ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <nav className="flex flex-col gap-1 px-6 py-4">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              initial={false}
              animate={mobileOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
              transition={{ delay: mobileOpen ? i * 0.05 : 0, duration: 0.3 }}
              className="min-h-11 rounded-lg px-3 py-2.5 text-sm text-muted transition-colors duration-300 hover:bg-surface hover:text-foreground active:bg-surface active:text-foreground"
            >
              {link.label}
            </motion.a>
          ))}
        </nav>
      </motion.div>
    </motion.header>
  );
}
