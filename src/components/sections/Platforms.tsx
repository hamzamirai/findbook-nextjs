"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Smartphone, Tablet, Laptop, Glasses, Tv, Watch } from "lucide-react";
import { SectionHeader } from "./HowItWorks";
import { cn } from "@/lib/utils";

const ICONS = [Smartphone, Tablet, Laptop, Glasses, Tv, Watch];

export default function Platforms({ dict }: { dict: any }) {
  const h = dict.platforms;
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="platforms" ref={ref} className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeader kicker={h.kicker} title={h.title} subtitle={h.subtitle} />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {h.items.map((item: any, i: number) => {
            const Icon = ICONS[i] ?? Smartphone;
            const featured = i === 3; // Vision Pro highlight
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={cn(
                  "glass-card flex items-center gap-4 rounded-2xl p-5 transition",
                  featured && "ring-1 ring-brand-glow/40",
                )}
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-foreground/5 text-foreground/85 dark:bg-foreground/10">
                  <Icon size={22} strokeWidth={1.6} />
                </span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-display text-lg font-semibold">{item.name}</h3>
                    {featured && (
                      <span className="rounded-full bg-brand-glow/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-brand-glow">
                        spatial
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-foreground/65">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
