"use client";

import { m as motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionHeader } from "./HowItWorks";
import DeviceFrame from "@/components/ui/DeviceFrame";
import ScanAnimation from "@/components/ui/ScanAnimation";
import {
  BarcodeSearchIcon,
  ScanFrameIcon,
  TextSearchIcon,
  VoiceSearchIcon,
} from "@/components/ui/BookplateIcons";

const INPUT_ICONS = [ScanFrameIcon, BarcodeSearchIcon, TextSearchIcon, VoiceSearchIcon];

export default function InputMethods({ dict }: { dict: any }) {
  const h = dict.inputMethods;
  const heroDict = dict.hero;
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  const scanWords = [
    heroDict?.wordTitle ?? "TITLE",
    heroDict?.wordAuthor ?? "AUTHOR",
    heroDict?.wordISBN ?? "ISBN",
    heroDict?.wordPublisher ?? "PUBLISHER",
  ];

  return (
    <section id="features" ref={ref} className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeader kicker={h.kicker} title={h.title} subtitle={h.subtitle} />

        {/* Featured Camera scan mockup */}
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_auto_1fr]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="hidden lg:block"
          >
            <div className="ms-auto max-w-sm space-y-3 text-end">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-glow/30 bg-brand-glow/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-brand-glow dark:border-brand-gold/30 dark:bg-brand-gold/10 dark:text-brand-gold">
                <ScanFrameIcon size={15} /> {h.items?.[0]?.tag ?? "Camera"}
              </span>
              <h3 className="text-display text-2xl font-semibold tracking-tight">
                {h.items?.[0]?.title ?? "Point and scan"}
              </h3>
              <p className="text-sm leading-relaxed text-foreground/70">
                {h.items?.[0]?.desc ?? ""}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto"
          >
            <DeviceFrame size="md" alt={heroDict?.scanLabel ?? "Camera scan"}>
              <ScanAnimation
                scanLabel={heroDict?.scanLabel ?? "Scanning…"}
                words={scanWords}
              />
            </DeviceFrame>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="hidden lg:block"
          >
            <div className="me-auto max-w-sm space-y-2 text-foreground/70">
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-brand-glow" />
                  <span>{h.featureOcr ?? "Real-time OCR on cover, spine, and title pages."}</span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-brand-glow" />
                  <span>{h.featureOffline ?? "Works offline. No upload required."}</span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-brand-glow" />
                  <span>{h.featurePrivate ?? "Images stay on device by default."}</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Two more demo mockups — Book Details + Next Read */}
        <div className="relative mt-16 flex flex-wrap items-center justify-center gap-12 sm:gap-20">
          {/* Aurora glow backdrop */}
          <span
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-72 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-glow/20 blur-3xl"
          />

          {/* Book Details */}
          <motion.div
            initial={{ opacity: 0, x: -40, rotate: -14, scale: 0.92 }}
            animate={inView ? { opacity: 1, x: 0, rotate: -6, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.25, type: "spring", stiffness: 70, damping: 14 }}
            whileHover={{ rotate: 0, scale: 1.04, transition: { duration: 0.4 } }}
            className="relative z-10 animate-float-slow"
          >
            <DeviceFrame
              size="sm"
              screenshot="/screens/book-details.webp"
              alt={h.bookDetailsLabel ?? "Book details"}
            />
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-border bg-background/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-foreground/70 backdrop-blur">
              {h.bookDetailsLabel ?? "Book details"}
            </span>
          </motion.div>

          {/* Next Read */}
          <motion.div
            initial={{ opacity: 0, x: 40, rotate: 14, scale: 0.92 }}
            animate={inView ? { opacity: 1, x: 0, rotate: 6, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4, type: "spring", stiffness: 70, damping: 14 }}
            whileHover={{ rotate: 0, scale: 1.04, transition: { duration: 0.4 } }}
            className="relative z-10 animate-float"
          >
            <DeviceFrame
              size="sm"
              screenshot="/screens/next-read.webp"
              alt={h.nextReadLabel ?? "Next read"}
            />
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-border bg-background/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-foreground/70 backdrop-blur">
              {h.nextReadLabel ?? "Next read"}
            </span>
          </motion.div>
        </div>

        {/* 4-card grid below */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {h.items.map((item: any, i: number) => {
            const Icon = INPUT_ICONS[i] ?? ScanFrameIcon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass-card group relative flex flex-col gap-5 overflow-hidden rounded-3xl p-6"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-glow/10 text-brand-glow">
                  <Icon size={27} />
                </span>
                <div>
                  <h3 className="text-display text-xl font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">{item.desc}</p>
                </div>
                <span className="mt-auto inline-flex w-fit rounded-full border border-border bg-input/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-foreground/70">
                  {item.tag}
                </span>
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
