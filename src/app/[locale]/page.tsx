import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/locales";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import InputMethods from "@/components/sections/InputMethods";
import SmartFeatures from "@/components/sections/SmartFeatures";
import Platforms from "@/components/sections/Platforms";
import Pricing from "@/components/sections/Pricing";
import PrivacyStrip from "@/components/sections/PrivacyStrip";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);

  return (
    <>
      <Hero dict={dict} />
      <HowItWorks dict={dict} />
      <InputMethods dict={dict} />
      <SmartFeatures dict={dict} />
      <Platforms dict={dict} />
      <Pricing dict={dict} locale={locale as Locale} />
      <PrivacyStrip dict={dict} />
      <Testimonials dict={dict} />
      <CTA dict={dict} />
    </>
  );
}
