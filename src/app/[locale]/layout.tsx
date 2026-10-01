import type { Metadata } from "next";
import "../globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import { getDictionary } from "@/lib/dictionaries";
import { LOCALES, isRtlLocale, type Locale } from "@/lib/locales";

export const dynamicParams = false;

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
  const url = `https://findmybook.app/${locale}`;
  const languages: Record<string, string> = Object.fromEntries(
    LOCALES.map((l) => [l, `https://findmybook.app/${l}`]),
  );
  languages["x-default"] = `https://findmybook.app/en`;

  return {
    metadataBase: new URL("https://findmybook.app"),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: url,
      languages,
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      url,
      siteName: "FindBook",
      locale,
      type: "website",
      images: [{ url: "/og-image.webp", width: 1200, height: 630, alt: dict.meta.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: ["/og-image.webp"],
    },
    icons: {
      icon: "/favicon.png",
      apple: "/apple-touch-icon.png",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isRtl = isRtlLocale(locale);
  const dict = await getDictionary(locale);

  // Synchronous theme + html-class init script — must run before React hydrates
  // to prevent a flash of wrong theme on static export.
  const themeInit = `(function(){try{var t=localStorage.getItem('findbook-theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark'||((!t||t==='system')&&d)){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){}})();`;

  return (
    <html lang={locale} dir={isRtl ? "rtl" : "ltr"} suppressHydrationWarning className="scroll-smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem storageKey="findbook-theme">
          <MotionProvider>
            <div className="flex min-h-screen flex-col">
              <Navbar dict={dict} locale={locale as Locale} />
              <main className="flex-grow">{children}</main>
              <Footer dict={dict} locale={locale as Locale} />
            </div>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
