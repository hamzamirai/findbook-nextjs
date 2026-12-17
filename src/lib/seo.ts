import type { Metadata } from "next";
import { LOCALES, type Locale } from "./locales";
import { APP_NAME, APP_STORE_ID, APP_STORE_URL, SITE_URL } from "./utils";

// Open Graph wants language_TERRITORY, not the bare language code used in the URL.
const OG_LOCALES: Record<Locale, string> = {
  en: "en_US",
  es: "es_ES",
  fr: "fr_FR",
  de: "de_DE",
  it: "it_IT",
  pt: "pt_BR",
  zh: "zh_CN",
  ja: "ja_JP",
  ko: "ko_KR",
  ar: "ar_SA",
};

/** Metadata for one localized page. `path` is "" for the home page or "/support" style. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  ogAlt,
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
  ogAlt: string;
}): Metadata {
  const url = `${SITE_URL}/${locale}${path}`;
  const languages: Record<string, string> = Object.fromEntries(
    LOCALES.map((l) => [l, `${SITE_URL}/${l}${path}`]),
  );
  languages["x-default"] = `${SITE_URL}/en${path}`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      title,
      description,
      url,
      siteName: APP_NAME,
      locale: OG_LOCALES[locale as Locale] ?? OG_LOCALES.en,
      type: "website",
      images: [{ url: "/og-image.webp", width: 1200, height: 630, alt: ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.webp"],
    },
    // Renders <meta name="apple-itunes-app">, the Safari Smart App Banner.
    itunes: { appId: APP_STORE_ID },
    icons: { icon: "/favicon.png", apple: "/apple-touch-icon.png" },
  };
}

/** schema.org data for the app and its publisher. No aggregateRating: the app has no ratings yet. */
export function appJsonLd(dict: any, locale: string) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "MobileApplication",
      name: APP_NAME,
      alternateName: dict.meta.title,
      description: dict.meta.description,
      url: `${SITE_URL}/${locale}`,
      image: `${SITE_URL}/og-image.webp`,
      inLanguage: locale,
      operatingSystem: "iOS, iPadOS, macOS, visionOS",
      applicationCategory: "BookApplication",
      downloadUrl: APP_STORE_URL,
      installUrl: APP_STORE_URL,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: APP_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/apple-touch-icon.png`,
    },
  ];
}

export function faqJsonLd(dict: any) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dict.faq.items.map((item: { q: string; a: string }) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** Serialized for a <script type="application/ld+json"> tag. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
