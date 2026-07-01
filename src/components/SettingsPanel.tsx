"use client";

import { useEffect, type RefObject } from "react";
import { Moon, Sun, X } from "lucide-react";
import { locales } from "@/i18n";
import { accentThemes, type AccentTheme, type ColorMode } from "@/lib/themes";
import { useTheme } from "@/context/ThemeContext";

interface SettingsPanelProps {
  open: boolean;
  onClose: () => void;
  anchorRef: RefObject<HTMLElement | null>;
}

const accentOrder: AccentTheme[] = ["purple", "red", "blue", "green"];

export function SettingsPanel({ open, onClose, anchorRef }: SettingsPanelProps) {
  const { settings, t, setMode, setAccent, setLocale } = useTheme();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (anchorRef.current?.contains(target)) return;
      onClose();
    };

    const frame = requestAnimationFrame(() => {
      document.addEventListener("pointerdown", onPointerDown);
    });

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, onClose, anchorRef]);

  if (!open) return null;

  return (
    <div
      data-lenis-prevent
      className="absolute right-0 top-full z-50 mt-2 w-[min(18rem,calc(100vw-3rem))] max-h-[min(70dvh,32rem)] overflow-y-auto overscroll-contain rounded-2xl border border-border bg-surface p-4 shadow-[0_16px_48px_rgba(0,0,0,0.45)]"
      role="dialog"
      aria-label={t.settings.title}
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted">
          {t.settings.title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label={t.settings.close}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-hover hover:text-foreground active:bg-surface-hover"
        >
          <X size={16} />
        </button>
      </div>

      <div className="space-y-5">
        <div>
          <p className="mb-2 text-sm font-medium text-foreground">{t.settings.language}</p>
          <div className="grid grid-cols-1 gap-2">
            {locales.map((locale) => {
              const active = settings.locale === locale;

              return (
                <button
                  key={locale}
                  type="button"
                  onClick={() => setLocale(locale)}
                  className={`min-h-11 rounded-xl border px-3 py-2.5 text-left text-sm transition-all active:scale-[0.98] ${
                    active
                      ? "border-accent/50 bg-accent/10 text-foreground"
                      : "border-border text-muted hover:border-accent/30 hover:text-foreground"
                  }`}
                >
                  {t.settings.languages[locale]}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-foreground">{t.settings.mode}</p>
          <div className="grid grid-cols-2 gap-2">
            {(["dark", "light"] as ColorMode[]).map((mode) => {
              const active = settings.mode === mode;
              const Icon = mode === "dark" ? Moon : Sun;

              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setMode(mode)}
                  className={`flex min-h-11 items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm transition-all active:scale-[0.98] ${
                    active
                      ? "border-accent/50 bg-accent/10 text-foreground"
                      : "border-border text-muted hover:border-accent/30 hover:text-foreground"
                  }`}
                >
                  <Icon size={16} />
                  {mode === "dark" ? t.settings.dark : t.settings.light}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-foreground">{t.settings.theme}</p>
          <div className="grid grid-cols-4 gap-2">
            {accentOrder.map((accent) => {
              const active = settings.accent === accent;
              const theme = accentThemes[accent];

              return (
                <button
                  key={accent}
                  type="button"
                  onClick={() => setAccent(accent)}
                  aria-label={t.settings.themes[accent]}
                  title={t.settings.themes[accent]}
                  className={`flex min-h-16 flex-col items-center justify-center gap-1.5 rounded-xl border p-2 transition-all active:scale-[0.98] ${
                    active
                      ? "border-accent/50 bg-accent/10"
                      : "border-border hover:border-accent/30"
                  }`}
                >
                  <span
                    className="h-6 w-6 rounded-full border border-white/10"
                    style={{
                      background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentSoft})`,
                    }}
                  />
                  <span className="text-[10px] text-muted">{t.settings.themes[accent]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
