"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import DeviceFrame from "@/components/ui/DeviceFrame";
import AppStoreBadge from "@/components/ui/AppStoreBadge";
import { cn } from "@/lib/utils";

export default function Hero({ dict }: { dict: any }) {
  const h = dict.hero;
  const t = dict.trust;
  const reduce = useReducedMotion();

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

          {/* Back-left — History */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -30, rotate: -12 }}
            animate={{ opacity: 1, x: 0, rotate: -10 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="absolute left-2 top-12 z-10 sm:left-6 sm:top-16"
          >
            <DeviceFrame
              size="sm"
              screenshot="/screens/history.png"
              alt={h.deviceAltHistory ?? "Scan history"}
              className="animate-float-slow opacity-90"
            />
          </motion.div>

          {/* Front-center — Home */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative z-30 animate-float"
          >
            <DeviceFrame
              size="md"
              screenshot="/screens/home.png"
              alt={h.deviceAltHome ?? "FindMyBook home screen"}
              priority
            />
          </motion.div>

          {/* Back-right — TopListBooks */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 30, rotate: 12 }}
            animate={{ opacity: 1, x: 0, rotate: 10 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="absolute right-2 bottom-8 z-10 sm:right-6 sm:bottom-12"
          >
            <DeviceFrame
              size="sm"
              screenshot="/screens/toplist.png"
              alt={h.deviceAltTopList ?? "Top book list"}
              className="animate-float-slow opacity-90"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
