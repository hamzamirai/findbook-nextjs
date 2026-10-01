"use client";

import { m as motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Check } from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "./HowItWorks";
import { cn, APP_STORE_URL } from "@/lib/utils";
import type { Locale } from "@/lib/locales";

export default function Pricing({ dict, locale }: { dict: any; locale: Locale }) {
  const h = dict.pricing;
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="pricing" ref={ref} className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeader kicker={h.kicker} title={h.title} subtitle={h.subtitle} />

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {h.tiers.map((tier: any, i: number) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn(
                "relative flex flex-col rounded-3xl border p-8",
                tier.highlight
                  ? "border-brand-glow/40 bg-card shadow-[0_30px_80px_-30px_rgba(124,109,255,0.45)] dark:border-brand-gold/40 dark:shadow-[0_30px_80px_-30px_rgba(212,175,55,0.35)]"
                  : "glass-card",
              )}
            >
              {tier.highlight && (
                <span className="absolute -top-3 start-6 rounded-full bg-gradient-to-r from-brand-glow to-brand-ink px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white dark:from-brand-gold dark:to-brand-gold dark:text-brand-ink">
                  {tier.tag}
                </span>
              )}
              {!tier.highlight && (
                <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  {tier.tag}
                </span>
              )}
              <h3 className="text-display mt-3 text-2xl font-semibold tracking-tight">{tier.name}</h3>
              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="text-display text-4xl font-bold tracking-tight">{tier.price}</span>
                <span className="text-sm text-muted-foreground">{tier.period}</span>
              </div>

              <ul className="mt-6 flex flex-col gap-3 text-sm">
                {tier.features.map((f: string) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check size={16} className="mt-0.5 shrink-0 text-brand-glow" />
                    <span className="text-foreground/85">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener"
                className={cn(
                  "mt-8",
                  tier.highlight ? "btn-primary justify-center" : "btn-secondary justify-center",
                )}
              >
                {tier.cta}
              </a>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-muted-foreground">{h.footnote}</p>
      </div>
    </section>
  );
}
