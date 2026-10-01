"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { AnimatePresence, m as motion } from "framer-motion";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

// Cycle: light → dark → system → light …
// Only Sun/Moon icons are shown — in `system` mode the icon reflects the
// OS-resolved theme, with a small dot to indicate "auto".
const NEXT: Record<string, string> = {
  light: "dark",
  dark: "system",
  system: "light",
};

export default function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <button
        aria-label="Theme"
        className="relative h-9 w-9 rounded-full border border-border bg-input/40"
      />
    );
  }

  const current = theme ?? "system";
  const isDarkVisual = resolvedTheme === "dark";
  const next = NEXT[current] ?? "light";
  const isSystem = current === "system";

  return (
    <motion.button
      type="button"
      aria-label={`Theme: ${current}. Click to switch to ${next}.`}
      onClick={() => setTheme(next)}
      whileTap={{ scale: 0.9 }}
      className={cn(
        "group relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full",
        "border border-border bg-card/60 text-foreground/80",
        "transition-colors hover:text-foreground",
      )}
      title={`Theme: ${current} → ${next}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDarkVisual ? (
          <motion.span
            key="moon"
            initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-0 grid place-items-center"
          >
            <Moon size={16} />
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-0 grid place-items-center"
          >
            <Sun size={16} />
          </motion.span>
        )}
      </AnimatePresence>

      {/* Auto/system indicator — small glowing dot on the bottom-right */}
      {isSystem && (
        <span
          aria-hidden
          className="absolute bottom-1 end-1 h-1.5 w-1.5 rounded-full bg-brand-glow shadow-[0_0_6px_rgba(124,109,255,0.8)]"
        />
      )}
    </motion.button>
  );
}
