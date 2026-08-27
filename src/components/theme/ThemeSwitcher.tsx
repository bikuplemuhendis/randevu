"use client";

import { cn } from "@/lib/cn";
import { tx } from "@/lib/format";
import { useKrona } from "@/lib/store";
import { THEMES, THEME_IDS } from "@/lib/themes";

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { themeId, setThemeId, locale } = useKrona();

  return (
    <div
      className={cn(
        "inline-flex rounded-k bg-muted/80 p-1",
        compact ? "min-h-10" : "min-h-12",
      )}
      role="tablist"
      aria-label={locale === "tr" ? "Sektör teması" : "Industry theme"}
    >
      {THEME_IDS.map((id) => {
        const active = id === themeId;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => setThemeId(id)}
            className={cn(
              "k-press rounded-k-sm px-3 text-[0.72rem] font-semibold tracking-[0.14em] uppercase",
              active ? "bg-surface text-ink shadow-[var(--k-shadow)]" : "text-soft",
            )}
            data-theme-option={id}
          >
            {tx(locale, THEMES[id].name)}
          </button>
        );
      })}
    </div>
  );
}
