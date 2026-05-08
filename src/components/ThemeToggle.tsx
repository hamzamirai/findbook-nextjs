"use client";

import { useEffect, useState } from "react";
import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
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

  const next = theme === "light" ? "dark" : theme === "dark" ? "system" : "light";

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(next)}
      className={cn(
        "group relative inline-flex h-9 w-9 items-center justify-center rounded-full",
        "border border-border bg-card/60 text-foreground/80",
        "transition-all hover:scale-105 hover:text-foreground",
      )}
      title={`Theme: ${theme} → ${next}`}
    >
      {theme === "light" && <Sun size={16} className="transition" />}
      {theme === "dark" && <Moon size={16} className="transition" />}
      {theme === "system" && <Monitor size={16} className="transition" />}
    </button>
  );
}
