export const locales = ["id", "en", "zh"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "id";

export const localeNames: Record<Locale, string> = {
  id: "ID",
  en: "EN",
  zh: "中文",
};

export const localeHtmlLang: Record<Locale, string> = {
  id: "id",
  en: "en",
  zh: "zh-CN",
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
