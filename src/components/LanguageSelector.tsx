"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Check, Languages } from "lucide-react";
import { m as motion, AnimatePresence } from "framer-motion";
import { LOCALE_LIST, LOCALES, type Locale } from "@/lib/locales";
import { cn } from "@/lib/utils";

export default function LanguageSelector({
  placement = "bottom",
}: {
  placement?: "bottom" | "top";
}) {
  const router = useRouter();
  const pathname = usePathname() ?? "/en";
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const dropUp = placement === "top";

  const segments = pathname.split("/");
  const currentLocale = (LOCALES as readonly string[]).includes(segments[1])
    ? (segments[1] as Locale)
    : "en";
  const current = LOCALE_LIST.find((l) => l.code === currentLocale) ?? LOCALE_LIST[0];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const switchTo = (code: Locale) => {
    const next = [...segments];
    next[1] = code;
    try {
      localStorage.setItem("findbook_locale", code);
    } catch {}
    router.push(next.join("/") || `/${code}`);
    setOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-3 py-1.5",
          "text-[13px] font-medium text-foreground/80 transition hover:text-foreground",
        )}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Languages size={14} />
        <span className="hidden sm:inline">{current.nativeName}</span>
        <span className="sm:hidden uppercase">{current.code}</span>
        <ChevronDown size={14} className={cn("transition-transform duration-200", open && "rotate-180")} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: dropUp ? -8 : 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: dropUp ? -8 : 8, scale: 0.96 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={cn(
              "absolute end-0 w-48 overflow-hidden rounded-2xl border border-border",
              "bg-background/85 backdrop-blur-xl shadow-2xl z-[60]",
              dropUp ? "bottom-full mb-2" : "top-full mt-2",
            )}
          >
            <div className="max-h-[70vh] overflow-y-auto py-1">
              {LOCALE_LIST.map((l) => (
                <li key={l.code} role="option" aria-selected={l.code === current.code}>
                  <button
                    type="button"
                    onClick={() => switchTo(l.code)}
                    className={cn(
                      "flex w-full items-center justify-between px-4 py-2.5 text-[13px] transition",
                      "hover:bg-input/60",
                      l.code === current.code ? "font-semibold text-foreground" : "text-foreground/70",
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-base leading-none" aria-hidden>{l.flag}</span>
                      <span>{l.nativeName}</span>
                    </span>
                    {l.code === current.code && <Check size={14} className="text-brand-glow" />}
                  </button>
                </li>
              ))}
            </div>
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
