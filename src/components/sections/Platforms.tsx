"use client";

import Image from "next/image";
import { m as motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionHeader } from "./HowItWorks";
import { cn } from "@/lib/utils";

// Each platform card maps to an SF Symbols-derived SVG.
// SVGs default to black (paths have no fill or `fill-opacity` only) and flip via `dark:invert`.
const ICONS: { src: string; alt: string; w: number; h: number }[] = [
  { src: "/icons/iphone.svg",     alt: "iPhone",      w: 19, h: 31 },
  { src: "/icons/ipad.svg",       alt: "iPad",        w: 25, h: 34 },
  { src: "/icons/macbook.svg",    alt: "Mac",         w: 43, h: 24 },
  { src: "/icons/visionpro.svg",  alt: "Vision Pro",  w: 28, h: 16 },
  { src: "/icons/appletv.svg",    alt: "Apple TV",    w: 30, h: 30 },
  { src: "/icons/applewatch.svg", alt: "Apple Watch", w: 22, h: 32 },
];

export default function Platforms({ dict }: { dict: any }) {
  const h = dict.platforms;
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="platforms" ref={ref} className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeader kicker={h.kicker} title={h.title} subtitle={h.subtitle} />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {h.items.map((item: any, i: number) => {
            const icon = ICONS[i];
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
                  {icon && (
                    <Image
                      src={icon.src}
                      alt={icon.alt}
                      width={icon.w}
                      height={icon.h}
                      className="max-h-7 max-w-7 object-contain dark:invert"
                    />
                  )}
                </span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-display text-lg font-semibold">{item.name}</h3>
                    {featured && (
                      <span className="rounded-full bg-brand-glow/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-brand-glow dark:bg-brand-gold/15 dark:text-brand-gold">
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
