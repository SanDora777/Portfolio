"use client";

import Image from "next/image";
import { assetPath } from "@/lib/assetPath";

interface PhoneMockupProps {
  src: string;
  alt: string;
  accentColor?: string;
  className?: string;
  priority?: boolean;
}

export function PhoneMockup({
  src,
  alt,
  accentColor = "#a78bfa",
  className = "",
  priority = false,
}: PhoneMockupProps) {
  return (
    <div className={`relative mx-auto ${className}`}>
      <div
        className="absolute -inset-3 rounded-[2rem] opacity-40 blur-2xl"
        style={{ backgroundColor: accentColor }}
      />
      <div
        className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-black p-1.5 shadow-[0_20px_60px_rgba(0,0,0,0.55)]"
        style={{
          boxShadow: `0 20px 60px rgba(0,0,0,0.55), 0 0 0 1px ${accentColor}22, 0 0 40px ${accentColor}15`,
        }}
      >
        <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.35rem] bg-black">
          <Image
            src={assetPath(src)}
            alt={alt}
            fill
            priority={priority}
            className="object-cover object-top"
            sizes="(max-width: 768px) 220px, 280px"
          />
        </div>
      </div>
    </div>
  );
}
