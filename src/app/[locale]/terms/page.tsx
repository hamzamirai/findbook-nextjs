import type { Metadata } from "next";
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
    path: "/terms",
    title: `${dict.footer.links.terms} · ${APP_NAME}`,
    description: dict.meta.description,
    ogAlt: dict.meta.ogAlt,
  });
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);

  return (
    <article className="mx-auto max-w-3xl px-6 py-32 prose prose-neutral dark:prose-invert sm:px-8">
      <h1 className="text-display">{dict.footer.links.terms}</h1>
      <p className="text-foreground/70">
        These terms govern your use of the Find Book iOS / iPadOS / macOS / visionOS
        application and any related online services.
      </p>

      <h2>Subscriptions</h2>
      <p>
        Subscriptions are managed by Apple. They auto-renew unless cancelled at least 24 hours before the
        end of the current period. Payment is charged to your Apple ID. You can manage or cancel your
        subscription at any time from <em>Settings → Apple ID → Subscriptions</em>.
      </p>

      <h2>Credits</h2>
      <p>
        Credit packs are one-time purchases consumed by AI-powered actions. Server-authoritative
        accounting prevents silent expiry. Refund requests are handled by Apple per their App Store policy.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Don&apos;t use Find Book to scan or distribute copyrighted content you don&apos;t have rights to.
        Don&apos;t attempt to reverse-engineer the app, scrape the AI provider responses, or abuse rate limits.
      </p>

      <p className="text-xs text-muted-foreground">
        Updated 2026-05-08. Contact <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
    </article>
  );
}
