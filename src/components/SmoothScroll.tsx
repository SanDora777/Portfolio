"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, useState, type ReactNode } from "react";
import "lenis/dist/lenis.css";

const LENIS_OPTIONS = {
  lerp: 0.065,
  duration: 1.4,
  smoothWheel: true,
  wheelMultiplier: 0.85,
  touchMultiplier: 1.15,
  syncTouch: true,
  syncTouchLerp: 0.07,
  autoRaf: true,
} as const;

const HEADER_OFFSET = -80;

function AnchorScrollHandler() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const handleClick = (event: MouseEvent) => {
      const anchor = (event.target as Element).closest("a[href]");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      if (href === "#") {
        event.preventDefault();
        lenis.scrollTo(0, { duration: 1.2, force: true });
        return;
      }

      if (!href.startsWith("#") || href.length <= 1) return;

      const target = document.querySelector(href) as HTMLElement | null;
      if (!target) return;

      event.preventDefault();
      lenis.scrollTo(target, { offset: HEADER_OFFSET, duration: 1.4, force: true });
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [lenis]);

  return null;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis root options={LENIS_OPTIONS}>
      <AnchorScrollHandler />
      {children}
    </ReactLenis>
  );
}

export { useLenis };
