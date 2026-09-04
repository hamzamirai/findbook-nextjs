import type { Metadata } from "next";
import LocaleRedirect from "@/components/LocaleRedirect";

export const metadata: Metadata = {
  metadataBase: new URL("https://findmybook-aiscanner.web.app"),
  title: "FindBook – AI Book Scanner",
  description:
    "Scan any book cover with your camera. FindBook instantly identifies it and adds it to your personal library.",
  openGraph: {
    title: "FindBook – AI Book Scanner",
    description:
      "Scan any book cover with your camera. FindBook instantly identifies it and adds it to your personal library.",
    url: "https://findmybook-aiscanner.web.app/",
    siteName: "FindBook",
    type: "website",
    images: [{ url: "/og-image.webp", width: 1200, height: 630, alt: "FindBook app" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FindBook – AI Book Scanner",
    description:
      "Scan any book cover with your camera. FindBook instantly identifies it and adds it to your personal library.",
    images: ["/og-image.webp"],
  },
};

export default function RootRedirect() {
  return <LocaleRedirect />;
}
