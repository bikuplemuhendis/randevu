"use client";

import { Logo } from "@/components/brand/Logo";
import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";
import { Card } from "@/components/ui/Card";
import { useKrona } from "@/lib/store";
import { THEMES } from "@/lib/themes";
import Link from "next/link";

const tokens = [
  "--k-canvas",
  "--k-surface",
  "--k-ink",
  "--k-accent",
  "--k-secondary",
  "--k-radius-lg",
  "--k-shadow",
  "--k-font-display",
  "--k-font-body",
  "--k-label-tracking",
  "--k-hero-style",
  "--k-grain",
];

export default function StudioPage() {
  const { locale, themeId } = useKrona();
  const theme = THEMES[themeId];

  return (
    <div className="min-h-dvh px-4 py-8 md:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <Logo href="/" />
          <ThemeSwitcher />
        </header>
        <div>
          <p className="k-label">Studio</p>
          <h1 className="font-display mt-2 text-5xl">{theme.name[locale]}</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-soft">{theme.description[locale]}</p>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {tokens.map((token) => (
            <Card key={token} className="p-4">
              <p className="k-label">{token}</p>
              <p className="mt-2 font-mono text-sm">{`var(${token})`}</p>
              {token.startsWith("--k-") && ["canvas", "surface", "ink", "accent", "secondary"].some((key) => token.includes(key)) ? (
                <span
                  className="mt-4 block h-12 rounded-k-sm border border-line"
                  style={{ background: `var(${token})` }}
                />
              ) : null}
            </Card>
          ))}
        </div>
        <Card className="p-6">
          <p className="k-label">{locale === "tr" ? "Yeni tema" : "New theme"}</p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-soft">
            <li>src/themes/_template.css dosyasını kopyalayın.</li>
            <li>ThemeId ve THEMES kaydını src/lib/themes.ts içine ekleyin.</li>
            <li>globals.css içinden import edin.</li>
            <li>createWorld ile dikey dünyayı src/lib/mock-data.ts içinde kurun.</li>
            <li>Gerekirse layout.tsx içine yeni bir font çifti bağlayın.</li>
          </ol>
          <p className="mt-4 font-mono text-sm">docs/THEMES.md</p>
        </Card>
        <div className="flex gap-4 text-sm underline">
          <Link href="/">{locale === "tr" ? "Vitrin" : "Vitrine"}</Link>
          <Link href="/book">{locale === "tr" ? "Müşteri" : "Customer"}</Link>
          <Link href="/admin">{locale === "tr" ? "Operatör" : "Operator"}</Link>
        </div>
      </div>
    </div>
  );
}
