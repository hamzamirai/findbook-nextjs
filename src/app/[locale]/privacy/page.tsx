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
    path: "/privacy",
    title: `${dict.footer.links.privacy} · ${APP_NAME}`,
    description: dict.meta.description,
    ogAlt: dict.meta.ogAlt,
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);

  return (
    <article className="mx-auto max-w-3xl px-6 py-32 prose prose-neutral dark:prose-invert sm:px-8">
      <h1 className="text-display">{dict.footer.links.privacy}</h1>
      <p className="text-foreground/70">
        Find Book is built around Apple&apos;s privacy primitives. This document outlines what we collect,
        why, and how to control it. The full privacy details are also declared in
        <code> PrivacyInfo.xcprivacy</code> on every Apple platform target we ship.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>Anonymous user identifier (for sync across your own Apple devices via iCloud).</li>
        <li>Scan and quiz history, stored locally and in your private iCloud database.</li>
        <li>Crash diagnostics through Apple&apos;s native crash reporting (opt-out available).</li>
      </ul>

      <h2>What we do not collect</h2>
      <ul>
        <li>Your photos. OCR runs on-device using Apple&apos;s Vision framework.</li>
        <li>Your contacts, location, or biometric data.</li>
      </ul>

      <h2>Data export and deletion</h2>
      <p>
        From the in-app Profile → Data &amp; Privacy menu you can export every record we hold about you, or
        delete them. Deletion is propagated to our backend within 24 hours.
      </p>

      <p className="text-xs text-muted-foreground">
        For questions, write to <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
    </article>
  );
}
