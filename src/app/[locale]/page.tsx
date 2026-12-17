import { getDictionary } from "@/lib/dictionaries";
import { LOCALES, type Locale } from "@/lib/locales";
import { faqJsonLd, jsonLdScript } from "@/lib/seo";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import InputMethods from "@/components/sections/InputMethods";
import SmartFeatures from "@/components/sections/SmartFeatures";
import Platforms from "@/components/sections/Platforms";
import Pricing from "@/components/sections/Pricing";
import PrivacyStrip from "@/components/sections/PrivacyStrip";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(dict)) }}
      />
      <Hero dict={dict} />
      <HowItWorks dict={dict} />
      <InputMethods dict={dict} />
      <SmartFeatures dict={dict} />
      <Platforms dict={dict} />
      <Pricing dict={dict} locale={locale as Locale} />
      <PrivacyStrip dict={dict} />
      <FAQ dict={dict} />
      <CTA dict={dict} />
    </>
  );
}
