"use client";

import { m as motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionHeader } from "./HowItWorks";
import {
  ICloudLibraryIcon,
  OfflineLibraryIcon,
  QuizIcon,
  ReadingHistoryIcon,
  RecommendationIcon,
  TopListIcon,
} from "@/components/ui/BookplateIcons";

const FEATURE_ICONS = [
  RecommendationIcon,
  TopListIcon,
  QuizIcon,
  ICloudLibraryIcon,
  ReadingHistoryIcon,
  OfflineLibraryIcon,
];

export default function SmartFeatures({ dict }: { dict: any }) {
  const h = dict.smartFeatures;
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="smart-features" ref={ref} className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeader kicker={h.kicker} title={h.title} subtitle={h.subtitle} />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {h.items.map((item: any, i: number) => {
            const Icon = FEATURE_ICONS[i] ?? RecommendationIcon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="glass-card group flex gap-4 rounded-3xl p-6"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-glow/10 text-brand-glow">
                  <Icon size={25} />
                </span>
                <div>
                  <h3 className="text-display text-lg font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/70">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
