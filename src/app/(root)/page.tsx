import type { Metadata } from "next";
import { LOCALES } from "@/lib/locales";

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
  const locales = JSON.stringify(LOCALES);
  const script = `(function(){try{var s=${locales};var saved=null;try{saved=localStorage.getItem('findbook_locale');}catch(e){}if(saved&&s.indexOf(saved)!==-1){window.location.replace('/'+saved+'/');return;}var lang=((navigator.languages&&navigator.languages[0])||navigator.language||'en');var code=(lang+'').toLowerCase().split('-')[0];var locale=s.indexOf(code)!==-1?code:'en';window.location.replace('/'+locale+'/');}catch(e){window.location.replace('/en/');}})();`;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
