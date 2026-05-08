"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import PhoneFrame from "@/components/ui/PhoneFrame";
import ScanAnimation from "@/components/ui/ScanAnimation";
import AppStoreBadge from "@/components/ui/AppStoreBadge";
import { cn } from "@/lib/utils";

export default function Hero({ dict }: { dict: any }) {
  const h = dict.hero;
  const t = dict.trust;
  const reduce = useReducedMotion();

  const words = [h.wordTitle, h.wordAuthor, h.wordISBN, h.wordPublisher];

  return (
    <section className="aurora-canvas book-grid relative flex min-h-screen items-center pt-28 pb-24">
      <div className="mx-auto grid w-full max-w-7xl gap-16 px-6 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        {/* Left column */}
        <div className="flex flex-col items-start gap-7">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs font-medium text-foreground/80 backdrop-blur"
          >
            <Sparkles size={12} className="text-brand-glow" />
            <span>{h.badge}</span>
          </motion.div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className={cn(
              "text-display max-w-2xl text-5xl leading-[1.05] tracking-tight",
              "sm:text-6xl lg:text-7xl",
            )}
          >
            <span className="block">{h.titleLead}</span>
            <span className="block text-gradient-spine">{h.titleHighlight}</span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="max-w-xl text-lg leading-relaxed text-foreground/75 sm:text-xl"
          >
            {h.subtitle}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <AppStoreBadge primary={h.ctaPrimary} subtitle={dict.common.appStoreSubtitle} />
            <a href="#how-it-works" className="btn-secondary group">
              {h.ctaSecondary}
              <ArrowRight
                size={16}
                className="transition group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
              />
            </a>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 flex flex-col gap-2 text-xs text-muted-foreground"
          >
            <span className="font-semibold uppercase tracking-widest">{t.platformsLine}</span>
            <span className="flex flex-wrap gap-x-3 gap-y-1 text-foreground/65">
              {t.items.map((item: string, i: number) => (
                <span key={item} className="inline-flex items-center gap-2">
                  {i > 0 && <span aria-hidden className="opacity-30">·</span>}
                  {item}
                </span>
              ))}
            </span>
          </motion.div>
        </div>

        {/* Right column — phone gallery */}
        <div className="relative flex h-[560px] items-center justify-center lg:h-[640px]">
          {/* Glow */}
          <div className="absolute left-1/2 top-1/2 -z-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-glow/30 blur-3xl" />

          {/* Back-left phone */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -30, rotate: -12 }}
            animate={{ opacity: 1, x: 0, rotate: -10 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="absolute left-2 top-12 z-10 sm:left-6 sm:top-16"
          >
            <PhoneFrame size="sm" className="animate-float-slow opacity-80">
              <div className="flex h-full w-full flex-col bg-gradient-to-b from-[#fbf9f4] to-[#e8e4da] p-4 dark:from-[#181349] dark:to-[#0d0a30]">
                <div className="text-[10px] font-semibold uppercase tracking-widest text-foreground/60">
                  Library
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {[
                    "from-rose-400 to-rose-600",
                    "from-amber-400 to-orange-500",
                    "from-emerald-400 to-emerald-700",
                    "from-sky-400 to-indigo-600",
                    "from-violet-400 to-fuchsia-600",
                    "from-stone-400 to-stone-700",
                    "from-cyan-400 to-blue-700",
                    "from-yellow-400 to-amber-700",
                    "from-pink-400 to-rose-700",
                  ].map((g, i) => (
                    <div
                      key={i}
                      className={cn("aspect-[2/3] rounded-md bg-gradient-to-br shadow-md", g)}
                    />
                  ))}
                </div>
              </div>
            </PhoneFrame>
          </motion.div>

          {/* Front-center phone (scan animation) */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative z-30 animate-float"
          >
            <PhoneFrame size="md">
              <ScanAnimation scanLabel={h.scanLabel} words={words} />
            </PhoneFrame>
          </motion.div>

          {/* Back-right phone */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 30, rotate: 12 }}
            animate={{ opacity: 1, x: 0, rotate: 10 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="absolute right-2 bottom-8 z-10 sm:right-6 sm:bottom-12"
          >
            <PhoneFrame size="sm" className="animate-float-slow opacity-80">
              <div className="flex h-full w-full flex-col gap-3 bg-gradient-to-b from-[#fbf9f4] to-[#e8e4da] p-4 dark:from-[#181349] dark:to-[#0d0a30]">
                <div className="text-[10px] font-semibold uppercase tracking-widest text-foreground/60">
                  Next read
                </div>
                <div className="rounded-lg bg-foreground/5 p-3 dark:bg-foreground/10">
                  <div className="text-sm font-semibold leading-tight">Solenoid</div>
                  <div className="mt-1 text-[10px] text-foreground/60">M. Cărtărescu</div>
                </div>
                <div className="rounded-lg bg-foreground/5 p-3 dark:bg-foreground/10">
                  <div className="text-sm font-semibold leading-tight">Pachinko</div>
                  <div className="mt-1 text-[10px] text-foreground/60">Min Jin Lee</div>
                </div>
                <div className="rounded-lg bg-foreground/5 p-3 dark:bg-foreground/10">
                  <div className="text-sm font-semibold leading-tight">A Brief History</div>
                  <div className="mt-1 text-[10px] text-foreground/60">S. Hawking</div>
                </div>
              </div>
            </PhoneFrame>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
