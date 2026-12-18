import { isLocale, type Locale } from "@/i18n";

export type ColorMode = "dark" | "light";
export type AccentTheme = "purple" | "red" | "blue" | "green";

export interface SiteSettings {
  mode: ColorMode;
  accent: AccentTheme;
  locale: Locale;
}

export const defaultSettings: SiteSettings = {
  mode: "dark",
  accent: "purple",
  locale: "en",
};

export const STORAGE_KEY = "portfolio-settings";

export const accentThemes: Record<
  AccentTheme,
  { accent: string; accentSoft: string }
> = {
  purple: { accent: "#f5f5f5", accentSoft: "#737373" },
  red: { accent: "#f5f5f5", accentSoft: "#737373" },
  blue: { accent: "#f5f5f5", accentSoft: "#737373" },
  green: { accent: "#f5f5f5", accentSoft: "#737373" },
};

export function applySiteSettings({ mode, accent, locale }: SiteSettings) {
  const root = document.documentElement;
  const theme = accentThemes[accent];

  void mode;
  root.classList.remove("light");
  root.dataset.accent = accent;
  root.lang = locale;
  root.style.setProperty("--color-accent", theme.accent);
  root.style.setProperty("--color-accent-soft", theme.accentSoft);
}

export function loadStoredSettings(): SiteSettings {
  if (typeof window === "undefined") return defaultSettings;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSettings;

    const parsed = JSON.parse(raw) as Partial<SiteSettings>;
    const mode = parsed.mode === "light" ? "light" : "dark";
    const accent =
      parsed.accent && parsed.accent in accentThemes
        ? parsed.accent
        : defaultSettings.accent;
    const locale =
      parsed.locale && isLocale(parsed.locale)
        ? parsed.locale
        : defaultSettings.locale;

    return { mode, accent, locale };
  } catch {
    return defaultSettings;
  }
}
