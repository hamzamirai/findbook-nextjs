import type { Metadata } from "next";
import LocaleRedirect from "@/components/LocaleRedirect";
import { SITE_URL } from "@/lib/utils";

const TITLE = "Find Book: AI Book Scanner and Book Identifier";
const DESCRIPTION =
  "Scan a book cover, spine or ISBN barcode and Find Book identifies it in seconds. A private home library for iPhone, iPad, Mac and Apple Vision Pro.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/en` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/`,
    siteName: "Find Book",
    type: "website",
    images: [{ url: "/og-image.webp", width: 1200, height: 630, alt: "Find Book app" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.webp"],
  },
};

export default function RootRedirect() {
  return <LocaleRedirect />;
}
