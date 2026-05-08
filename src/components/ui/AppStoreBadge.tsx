import { Apple } from "lucide-react";
import { APP_STORE_URL } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function AppStoreBadge({
  primary,
  subtitle,
  className,
}: {
  primary: string;
  subtitle: string;
  className?: string;
}) {
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener"
      className={cn(
        "inline-flex items-center gap-3 rounded-2xl border border-border bg-foreground px-5 py-3",
        "text-background transition hover:scale-[1.02] hover:shadow-2xl",
        "dark:border-border dark:bg-background dark:text-foreground",
        className,
      )}
    >
      <Apple size={28} className="-mt-0.5" />
      <div className="text-start leading-tight">
        <div className="text-[10px] uppercase tracking-widest opacity-70">{subtitle}</div>
        <div className="text-base font-semibold">{primary}</div>
      </div>
    </a>
  );
}
