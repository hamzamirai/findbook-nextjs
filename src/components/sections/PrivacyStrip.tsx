"use client";

import { m as motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionHeader } from "./HowItWorks";
import {
  DataExportIcon,
  OnDevicePrivacyIcon,
  PrivacyManifestIcon,
} from "@/components/ui/BookplateIcons";

const PRIVACY_ICONS = [OnDevicePrivacyIcon, PrivacyManifestIcon, DataExportIcon];

export default function PrivacyStrip({ dict }: { dict: any }) {
  const h = dict.privacy;
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="privacy" ref={ref} className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeader kicker={h.kicker} title={h.title} subtitle={h.subtitle} />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {h.points.map((point: any, i: number) => {
            const Icon = PRIVACY_ICONS[i] ?? OnDevicePrivacyIcon;
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass-card group flex flex-col gap-4 rounded-3xl p-7"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-glow/10 text-brand-ink dark:bg-brand-gold/10 dark:text-brand-gold">
                  <Icon size={27} />
                </span>
                <h3 className="text-display text-lg font-semibold tracking-tight">{point.title}</h3>
                <p className="text-sm leading-relaxed text-foreground/70">{point.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
