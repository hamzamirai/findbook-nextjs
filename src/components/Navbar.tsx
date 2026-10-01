"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, m as motion } from "framer-motion";
import LanguageSelector from "./LanguageSelector";
import ThemeToggle from "./ThemeToggle";
import { APP_STORE_URL } from "@/lib/utils";
import type { Locale } from "@/lib/locales";

export default function Navbar({ dict, locale }: { dict: any; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const n = dict.navbar;

  const links = [
    { href: `/${locale}#how-it-works`, label: n.howItWorks },
    { href: `/${locale}#features`, label: n.features },
    { href: `/${locale}#platforms`, label: n.platforms },
    { href: `/${locale}#pricing`, label: n.pricing },
  ];

  return (
    <>
      {/* Desktop nav — full-width fixed */}
      <nav className="glass-nav fixed inset-x-0 top-0 z-50 hidden md:block">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href={`/${locale}`} className="flex items-center gap-2">
            <Image
              src="/icons/findmybook-icon.webp"
              alt={dict.common.appName}
              width={32}
              height={32}
              className="h-8 w-8"
              priority
            />
            <span className="text-display text-[17px] font-semibold tracking-tight">
              {dict.common.appName}
            </span>
          </Link>

          <div className="flex items-center gap-7">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[13px] font-medium text-foreground/70 transition hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
            <div className="flex items-center gap-2">
              <LanguageSelector />
              <ThemeToggle />
            </div>
            <a href={APP_STORE_URL} target="_blank" rel="noopener" className="btn-primary py-1.5 text-[13px]">
              {n.download}
            </a>
          </div>
        </div>
      </nav>

      {/* Mobile nav — floating pill (high-opacity glass) */}
      <div className="fixed inset-x-3 top-3 z-50 md:hidden">
        <nav className="flex items-center gap-1 rounded-2xl border border-border/60 bg-background/92 px-2 py-1.5 shadow-lg shadow-black/5 backdrop-blur-xl backdrop-saturate-150">
          <Link
            href={`/${locale}`}
            className="grid h-9 w-9 shrink-0 place-items-center"
            aria-label={dict.common.appName}
          >
            <Image
              src="/icons/findmybook-icon.webp"
              alt={dict.common.appName}
              width={36}
              height={36}
              className="h-9 w-9"
              priority
            />
          </Link>

          <div className="flex flex-1 items-center gap-1 overflow-x-auto no-scrollbar">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="whitespace-nowrap rounded-full px-3 py-1.5 text-[12px] font-medium text-foreground/85 transition hover:bg-foreground/5 hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <motion.button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
            whileTap={{ scale: 0.9 }}
            className="relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-xl border border-border/60 bg-background/70 text-foreground/80 transition hover:bg-foreground/5"
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="x"
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute inset-0 grid place-items-center"
                >
                  <X size={16} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute inset-0 grid place-items-center"
                >
                  <Menu size={16} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </nav>

        {/* Mobile secondary panel — utility actions only (tabs already live in the floating pill) */}
        <AnimatePresence>
          {open && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 380, damping: 28, mass: 0.6 }}
              className="origin-top mt-2 flex flex-col gap-3 rounded-2xl border border-border/60 bg-background/95 p-4 shadow-2xl shadow-black/10 backdrop-blur-xl"
            >
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05, duration: 0.2 }}
                className="flex items-center justify-between"
              >
                <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  {dict.common.appName}
                </span>
                <div className="flex items-center gap-2">
                  <LanguageSelector />
                  <ThemeToggle />
                </div>
              </motion.div>
              <motion.a
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.2 }}
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener"
                onClick={() => setOpen(false)}
                className="btn-primary justify-center py-2.5 text-sm"
              >
                {n.download}
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
