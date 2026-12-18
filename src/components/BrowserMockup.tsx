"use client";

import Image from "next/image";
import { assetPath } from "@/lib/assetPath";

interface BrowserMockupProps {
  src: string;
  alt: string;
  accentColor?: string;
  className?: string;
  priority?: boolean;
}

export function BrowserMockup({
  src,
  alt,
  accentColor = "#d4d4d4",
  className = "",
  priority = false,
}: BrowserMockupProps) {
  return (
    <div className={`relative mx-auto w-full ${className}`}>
      <div
        className="absolute -inset-3 rounded-2xl opacity-40 blur-2xl"
        style={{ backgroundColor: accentColor }}
      />
      <div
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111] shadow-[0_20px_60px_rgba(0,0,0,0.55)]"
        style={{
          boxShadow: `0 20px 60px rgba(0,0,0,0.55), 0 0 0 1px ${accentColor}22, 0 0 40px ${accentColor}15`,
        }}
      >
        <div className="flex items-center gap-2 border-b border-white/10 bg-[#0a0a0a] px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <div className="mx-auto h-6 w-full max-w-xs rounded-md bg-white/5" />
        </div>
        <div className="relative aspect-[16/10] overflow-hidden bg-black">
          <Image
            src={assetPath(src)}
            alt={alt}
            fill
            priority={priority}
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 640px"
          />
        </div>
      </div>
    </div>
  );
}
