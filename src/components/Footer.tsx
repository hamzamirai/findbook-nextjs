import Link from "next/link";
import Image from "next/image";
import LanguageSelector from "./LanguageSelector";
import ThemeToggle from "./ThemeToggle";
import type { Locale } from "@/lib/locales";
import { SUPPORT_EMAIL } from "@/lib/utils";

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
    { href: `mailto:${SUPPORT_EMAIL}`, label: f.links.support },
    { href: `/${locale}#press`, label: f.links.press },
  ];

  return (
    <footer className="border-t border-border bg-background/60 mt-24">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr_1fr_auto]">
          <div>
            <Link href={`/${locale}`} className="inline-flex items-center gap-2">
              <Image
                src="/icons/findmybook-icon.webp"
                alt={dict.common.appName}
                width={32}
                height={32}
                className="h-8 w-8"
              />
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
              <LanguageSelector placement="top" />
              <ThemeToggle />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <span>{f.copyright.replace("{year}", String(year))}</span>
          <span className="font-medium">FindBook · v1</span>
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
