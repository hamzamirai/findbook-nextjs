import "server-only";
import { LOCALES, type Locale } from "./locales";

const dictionaries: Record<Locale, () => Promise<any>> = {
  en: () => import("@/dictionaries/en.json").then((m) => m.default),
  es: () => import("@/dictionaries/es.json").then((m) => m.default),
  fr: () => import("@/dictionaries/fr.json").then((m) => m.default),
  de: () => import("@/dictionaries/de.json").then((m) => m.default),
  it: () => import("@/dictionaries/it.json").then((m) => m.default),
  pt: () => import("@/dictionaries/pt.json").then((m) => m.default),
  zh: () => import("@/dictionaries/zh.json").then((m) => m.default),
  ja: () => import("@/dictionaries/ja.json").then((m) => m.default),
  ko: () => import("@/dictionaries/ko.json").then((m) => m.default),
  ar: () => import("@/dictionaries/ar.json").then((m) => m.default),
};

export async function getDictionary(locale: string) {
  const safeLocale = (LOCALES as readonly string[]).includes(locale) ? (locale as Locale) : "en";
  const loader = dictionaries[safeLocale] ?? dictionaries.en;
  return loader();
}
