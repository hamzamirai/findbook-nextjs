"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, BookOpen } from "lucide-react";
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
    <nav className="glass-nav fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href={`/${locale}`} className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-spine bg-[length:200%_200%] animate-gradient-shift">
            <BookOpen size={16} className="text-white" />
          </span>
          <span className="text-display text-[17px] font-semibold tracking-tight">
            {dict.common.appName}
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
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

        <button
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="fixed inset-x-0 top-14 bottom-0 z-40 flex flex-col gap-8 bg-background/95 p-6 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-5">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-display text-2xl font-semibold"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <LanguageSelector />
            <ThemeToggle />
          </div>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener"
            onClick={() => setOpen(false)}
            className="btn-primary justify-center py-3 text-base"
          >
            {n.download}
          </a>
        </div>
      )}
    </nav>
  );
}
