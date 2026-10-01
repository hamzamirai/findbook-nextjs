"use client";

import { m as motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import AppStoreBadge from "@/components/ui/AppStoreBadge";

export default function CTA({ dict }: { dict: any }) {
  const h = dict.cta;
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section ref={ref} className="relative py-32">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[36px] border border-border bg-card p-10 text-center sm:p-16"
        >
          {/* Background flourish */}
          <span
            aria-hidden
            className="pointer-events-none absolute -top-32 -right-32 h-72 w-72 rounded-full bg-brand-glow/30 blur-3xl"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-brand-gold/20 blur-3xl"
          />

          <h2 className="text-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            {h.title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-foreground/70 sm:text-lg">
            {h.subtitle}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <AppStoreBadge primary={h.primary} subtitle={dict.common.appStoreSubtitle} />
            <a href="#features" className="btn-secondary">
              {h.secondary}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
