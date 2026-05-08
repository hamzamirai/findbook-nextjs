import Link from "next/link";
import { BookOpen } from "lucide-react";
import LanguageSelector from "./LanguageSelector";
import ThemeToggle from "./ThemeToggle";
import type { Locale } from "@/lib/locales";

export default function Footer({ dict, locale }: { dict: any; locale: Locale }) {
  const f = dict.footer;
  const year = new Date().getFullYear();

  const product = [
    { href: `/${locale}#how-it-works`, label: f.links.howItWorks },
    { href: `/${locale}#features`, label: f.links.features },
    { href: `/${locale}#platforms`, label: f.links.platforms },
    { href: `/${locale}#pricing`, label: f.links.pricing },
  ];
  const legal = [
    { href: `/${locale}/privacy`, label: f.links.privacy },
    { href: `/${locale}/terms`, label: f.links.terms },
  ];
  const company = [
    { href: `mailto:support@findmybook.app`, label: f.links.support },
    { href: `/${locale}#press`, label: f.links.press },
  ];

  return (
    <footer className="border-t border-border bg-background/60 mt-24">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr_1fr_auto]">
          <div>
            <Link href={`/${locale}`} className="inline-flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-spine bg-[length:200%_200%] animate-gradient-shift">
                <BookOpen size={16} className="text-white" />
              </span>
              <span className="text-display text-[17px] font-semibold">{dict.common.appName}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">{f.tagline}</p>
          </div>

          <FooterCol title={f.product} links={product} />
          <FooterCol title={f.legal} links={legal} />
          <FooterCol title={f.company} links={company} />

          <div className="flex flex-col items-start gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {f.language}
            </span>
            <div className="flex items-center gap-2">
              <LanguageSelector />
              <ThemeToggle />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <span>{f.copyright.replace("{year}", String(year))}</span>
          <span className="font-medium">FindMyBook · v0.1</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {title}
      </span>
      {links.map((l) => (
        <Link key={l.href} href={l.href} className="text-sm text-foreground/80 transition hover:text-foreground">
          {l.label}
        </Link>
      ))}
    </div>
  );
}
