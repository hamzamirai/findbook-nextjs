import type { Metadata } from "next";
import LocaleRedirect from "@/components/LocaleRedirect";

// Locale-less entry point: /privacy resolves the visitor's locale and forwards to
// /<locale>/privacy, falling back to /en/privacy. Kept as a real page so the URL
// answers with 200 instead of a 404 for crawlers and App Store reviewers.
export const metadata: Metadata = {
  title: "Privacy Policy – FindBook",
  alternates: { canonical: "https://findmybook.app/en/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyRedirect() {
  return <LocaleRedirect path="/privacy" />;
}
