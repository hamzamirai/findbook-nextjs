"use client";

import { m as motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";
import { CloudSyncIcon, OcrPageIcon, ScanFrameIcon } from "@/components/ui/BookplateIcons";

const STEP_ICONS = [ScanFrameIcon, OcrPageIcon, CloudSyncIcon];

export default function HowItWorks({ dict }: { dict: any }) {
  const h = dict.howItWorks;
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="how-it-works" ref={ref} className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeader kicker={h.kicker} title={h.title} subtitle={h.subtitle} />

        <ol className="mt-16 grid gap-6 md:grid-cols-3">
          {h.steps.map((step: any, i: number) => {
            const Icon = STEP_ICONS[i] ?? ScanFrameIcon;
            return (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className={cn(
                  "glass-card group relative flex flex-col gap-5 rounded-3xl p-7",
                  "hover:-translate-y-1 transition-transform duration-300",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-display text-sm font-semibold text-brand-glow">
                    {step.number}
                  </span>
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-glow/10 text-brand-glow">
                    <Icon size={23} />
                  </span>
                </div>
                <div>
                  <h3 className="text-display text-2xl font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">{step.desc}</p>
                </div>

                {i < h.steps.length - 1 && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute end-[-12px] top-1/2 hidden h-px w-6 -translate-y-1/2 bg-gradient-to-r from-brand-glow to-transparent md:block"
                  />
                )}
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function SectionHeader({
  kicker,
  title,
  subtitle,
  align = "center",
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
}) {
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl")}>
      {kicker && (
        <span className="inline-flex rounded-full border border-border bg-card/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-brand-glow dark:text-brand-gold">
          {kicker}
        </span>
      )}
      <h2 className="text-display mt-5 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-foreground/70 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
