"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getTranslations, type Locale, type Translations } from "@/i18n";
import {
  applySiteSettings,
  defaultSettings,
  loadStoredSettings,
  STORAGE_KEY,
  type AccentTheme,
  type ColorMode,
  type SiteSettings,
} from "@/lib/themes";

interface ThemeContextValue {
  settings: SiteSettings;
  t: Translations;
  setMode: (mode: ColorMode) => void;
  setAccent: (accent: AccentTheme) => void;
  setLocale: (locale: Locale) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function persistSettings(next: SiteSettings) {
  applySiteSettings(next);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  document.title = getTranslations(next.locale).meta.title;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);

  useEffect(() => {
    const stored = loadStoredSettings();
    setSettings(stored);
    persistSettings(stored);
  }, []);

  const setMode = useCallback((mode: ColorMode) => {
    setSettings((prev) => {
      const next = { ...prev, mode };
      persistSettings(next);
      return next;
    });
  }, []);

  const setAccent = useCallback((accent: AccentTheme) => {
    setSettings((prev) => {
      const next = { ...prev, accent };
      persistSettings(next);
      return next;
    });
  }, []);

  const setLocale = useCallback((locale: Locale) => {
    setSettings((prev) => {
      const next = { ...prev, locale };
      persistSettings(next);
      return next;
    });
  }, []);

  const t = useMemo(
    () => getTranslations(settings.locale),
    [settings.locale],
  );

  const value = useMemo(
    () => ({ settings, t, setMode, setAccent, setLocale }),
    [settings, t, setMode, setAccent, setLocale],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
