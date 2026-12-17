import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/lib/dictionaries";
import { LOCALES } from "@/lib/locales";
import { pageMetadata } from "@/lib/seo";
import { APP_NAME, SUPPORT_EMAIL } from "@/lib/utils";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/support",
    title: `${dict.support.title} · ${APP_NAME}`,
    description: dict.support.intro,
    ogAlt: dict.meta.ogAlt,
  });
}

export default async function SupportPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const s = dict.support;

  return (
    <article className="mx-auto max-w-3xl px-6 py-32 sm:px-8">
      <h1 className="text-display text-4xl font-semibold tracking-tight sm:text-5xl">{s.title}</h1>
      <p className="mt-6 text-lg leading-relaxed text-foreground/75">{s.intro}</p>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <a href={`mailto:${SUPPORT_EMAIL}`} className="btn-primary justify-center">
          {s.email}
        </a>
        <Link href={`/${locale}#faq`} className="btn-secondary justify-center">
          {s.faq}
        </Link>
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>
    </article>
  );
}
