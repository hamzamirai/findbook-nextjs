"use client";

import { useEffect, useState } from "react";
import { ScanFrameIcon } from "@/components/ui/BookplateIcons";

const FALLBACK_WORDS = ["TITLE", "AUTHOR", "ISBN", "PUBLISHER"];

export default function ScanAnimation({
  scanLabel,
  words = FALLBACK_WORDS,
}: {
  scanLabel: string;
  words?: string[];
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="relative h-full w-full">
      {/* "Book cover" backdrop */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#181349] via-[#2a2466] to-[#7c6dff]" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.18) 35%, transparent 70%)",
          backgroundSize: "200% 200%",
          animation: "gradient-shift 6s ease infinite",
        }}
      />
      <div className="absolute inset-x-0 top-0 z-20 px-6 pt-14">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-white/70">FINDBOOK</p>
        <h3 className="text-display mt-2 text-2xl font-semibold leading-tight text-white">
          The Library
          <br />
          at Night
        </h3>
        <p className="mt-1 text-xs text-white/60">Matias Enard · 2010</p>
      </div>

      <div className="absolute inset-x-6 bottom-6 z-20 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <ScanFrameIcon size={17} className="text-white" />
          <span className="text-xs font-medium text-white">{scanLabel}</span>
          <span className="ms-auto inline-flex h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
        </div>
      </div>

      {/* Scan line */}
      {mounted && <div className="scan-line animate-scan-line" />}

      {/* Floating OCR words */}
      {mounted && (
        <div className="absolute inset-0 z-10 overflow-hidden">
          {words.map((w, i) => (
            <span
              key={w + i}
              className="absolute text-[10px] font-bold tracking-wider text-white/85 animate-word-rise"
              style={{
                left: `${15 + i * 22}%`,
                bottom: "30%",
                animationDelay: `${i * 0.7}s`,
                textShadow: "0 0 16px rgba(124, 109, 255, 0.8)",
              }}
            >
              {w}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
