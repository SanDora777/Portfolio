import { de } from "./de";
import { en } from "./en";
import { uk } from "./uk";
import { ru } from "./ru";
import type { Locale, ProjectTranslation, Translations } from "./types";

export type { Locale, ProjectTranslation, Translations };

export const locales: Locale[] = ["ru", "uk", "de", "en"];

export const translations: Record<Locale, Translations> = {
  en,
  de,
  uk,
  ru,
};

export function getTranslations(locale: Locale): Translations {
  return translations[locale] ?? translations.en;
}

export function getProjectTranslation(
  locale: Locale,
  projectId: string,
): ProjectTranslation | undefined {
  return getTranslations(locale).projects.items[projectId];
}

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
