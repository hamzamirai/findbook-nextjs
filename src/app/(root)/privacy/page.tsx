import type { Metadata } from "next";
import LocaleRedirect from "@/components/LocaleRedirect";
import { SITE_URL } from "@/lib/utils";

// Locale-less entry point: /privacy resolves the visitor's locale and forwards to
// /<locale>/privacy, falling back to /en/privacy. Kept as a real page so the URL
// answers with 200 instead of a 404 for crawlers and App Store reviewers.
export const metadata: Metadata = {
  title: "Privacy Policy – Find Book",
  alternates: { canonical: `${SITE_URL}/en/privacy` },
  robots: { index: false, follow: true },
};

export default function PrivacyRedirect() {
  return <LocaleRedirect path="/privacy" />;
}
