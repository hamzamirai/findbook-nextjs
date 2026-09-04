"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionHeader } from "./HowItWorks";
import { QuoteMarkIcon } from "@/components/ui/BookplateIcons";

export default function Testimonials({ dict }: { dict: any }) {
  const h = dict.testimonials;
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section ref={ref} className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeader kicker={h.kicker} title={h.title} />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {h.items.map((t: any, i: number) => (
            <motion.figure
              key={t.author + i}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card flex flex-col gap-5 rounded-3xl p-7"
            >
              <QuoteMarkIcon size={27} className="text-brand-glow" />
              <blockquote className="text-display text-lg leading-snug text-foreground/90">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3">
                <span
                  className="grid h-9 w-9 place-items-center rounded-full text-sm font-semibold text-white animate-gradient-shift"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #7c6dff 0%, #181349 50%, #d4af37 100%)",
                    backgroundSize: "200% 200%",
                  }}
                >
                  {t.author.slice(0, 1)}
                </span>
                <span className="flex flex-col text-xs">
                  <span className="font-semibold text-foreground">{t.author}</span>
                  <span className="text-muted-foreground">{t.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
