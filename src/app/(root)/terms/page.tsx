import type { Metadata } from "next";
import LocaleRedirect from "@/components/LocaleRedirect";

// Locale-less entry point: /terms resolves the visitor's locale and forwards to
// /<locale>/terms, falling back to /en/terms. Kept as a real page so the URL
// answers with 200 instead of a 404 for crawlers and App Store reviewers.
export const metadata: Metadata = {
  title: "Terms of Service – FindBook",
  alternates: { canonical: "https://findmybook.app/en/terms" },
  robots: { index: false, follow: true },
};

export default function TermsRedirect() {
  return <LocaleRedirect path="/terms" />;
}
