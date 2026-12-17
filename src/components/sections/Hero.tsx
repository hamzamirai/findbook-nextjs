import { ArrowRight, Sparkles } from "lucide-react";
import DeviceFrame from "@/components/ui/DeviceFrame";
import AppStoreBadge from "@/components/ui/AppStoreBadge";
import { cn } from "@/lib/utils";

export default function Hero({ dict }: { dict: any }) {
  const h = dict.hero;
  const t = dict.trust;

  return (
    <section className="aurora-canvas book-grid relative flex min-h-screen items-center pt-28 pb-24">
      <div className="mx-auto grid w-full max-w-7xl gap-16 px-6 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        {/* Left column */}
        <div className="flex flex-col items-start gap-7">
          <div
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs font-medium text-foreground/80 backdrop-blur"
          >
            <Sparkles size={12} className="text-brand-glow" />
            <span>{h.badge}</span>
          </div>

          <h1
            className={cn(
              "text-display max-w-2xl text-5xl leading-[1.05] tracking-tight",
              "sm:text-6xl lg:text-7xl",
            )}
          >
            <span className="block">{h.titleLead}</span>
            <span className="block text-gradient-spine">{h.titleHighlight}</span>
          </h1>

          <p
            className="max-w-xl text-lg leading-relaxed text-foreground/75 sm:text-xl"
          >
            {h.subtitle}
          </p>

          <div
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <AppStoreBadge primary={h.ctaPrimary} subtitle={dict.common.appStoreSubtitle} />
            <a href="#how-it-works" className="btn-secondary group">
              {h.ctaSecondary}
              <ArrowRight
                size={16}
                className="transition group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
              />
            </a>
          </div>

          <div
            className="mt-4 flex flex-col gap-2 text-xs text-muted-foreground"
          >
            <span className="font-semibold uppercase tracking-widest">{t.platformsLine}</span>
            <span className="flex flex-wrap gap-x-3 gap-y-1 text-foreground/65">
              {t.items.map((item: string, i: number) => (
                <span key={item} className="inline-flex items-center gap-2">
                  {i > 0 && <span aria-hidden className="opacity-30">·</span>}
                  {item}
                </span>
              ))}
            </span>
          </div>
        </div>

        {/* Right column — phone gallery */}
        <div className="relative flex h-[560px] items-center justify-center lg:h-[640px]">
          {/* Glow */}
          <div className="absolute left-1/2 top-1/2 -z-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-glow/30 blur-3xl" />

          {/* Back-left — History */}
          <div className="animate-fade-in absolute left-2 top-12 z-10 -rotate-[10deg] sm:left-6 sm:top-16">
            <DeviceFrame
              size="sm"
              screenshot="/screens/history.webp"
              alt={h.deviceAltHistory ?? "Scan history"}
              className="animate-float-slow opacity-90"
            />
          </div>

          {/* Front-center — Home */}
          <div className="relative z-30 animate-float">
            <DeviceFrame
              size="md"
              screenshot="/screens/home.webp"
              alt={h.deviceAltHome ?? "Find Book home screen"}
              priority
            />
          </div>

          {/* Back-right — TopListBooks */}
          <div className="animate-fade-in absolute right-2 bottom-8 z-10 rotate-[10deg] sm:right-6 sm:bottom-12">
            <DeviceFrame
              size="sm"
              screenshot="/screens/toplist.webp"
              alt={h.deviceAltTopList ?? "Top book list"}
              className="animate-float-slow opacity-90"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
