"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Camera, Barcode, Hash, Mic } from "lucide-react";
import { SectionHeader } from "./HowItWorks";

const ICONS = [Camera, Barcode, Hash, Mic];

export default function InputMethods({ dict }: { dict: any }) {
  const h = dict.inputMethods;
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="features" ref={ref} className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeader kicker={h.kicker} title={h.title} subtitle={h.subtitle} />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {h.items.map((item: any, i: number) => {
            const Icon = ICONS[i] ?? Camera;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass-card relative flex flex-col gap-5 overflow-hidden rounded-3xl p-6"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-glow/10 text-brand-glow">
                  <Icon size={22} />
                </span>
                <div>
                  <h3 className="text-display text-xl font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">{item.desc}</p>
                </div>
                <span className="mt-auto inline-flex w-fit rounded-full border border-border bg-input/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-foreground/70">
                  {item.tag}
                </span>
                {/* corner spotlight */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-brand-glow/20 blur-3xl"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
