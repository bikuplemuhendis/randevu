"use client";

import { tx } from "@/lib/format";
import { useKrona } from "@/lib/store";
import { THEMES } from "@/lib/themes";
import Link from "next/link";

export function ThemeShowcase() {
  const { locale, themeId } = useKrona();
  const theme = THEMES[themeId];

  return (
    <section id="temalar" className="mx-auto max-w-6xl px-4 py-20 md:px-6">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="k-label">{locale === "tr" ? "Tema vitrini" : "Theme vitrine"}</p>
          <h2 className="font-display mt-3 max-w-xl text-4xl md:text-5xl">
            {locale === "tr" ? "Renk değişmez. Karakter değişir." : "Color does not change. Character does."}
          </h2>
        </div>
        <Link href="/studio" className="text-sm underline decoration-line-strong underline-offset-4">
          {locale === "tr" ? "Token stüdyosunu aç" : "Open the token studio"}
        </Link>
      </div>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        <div className="k-card p-6 lg:col-span-2">
          <p className="k-label">{tx(locale, theme.name)}</p>
          <p className="font-display mt-4 text-3xl leading-tight">{tx(locale, theme.mood)}</p>
          <p className="mt-4 max-w-xl text-sm leading-6 text-soft">{tx(locale, theme.description)}</p>
          <dl className="mt-8 grid grid-cols-2 gap-4 text-sm md:grid-cols-4">
            {[
              ["canvas", theme.preview.canvas],
              ["ink", theme.preview.ink],
              ["accent", theme.preview.accent],
              ["radius", themeId === "klinik" ? "28px" : "6px"],
            ].map(([key, value]) => (
              <div key={key}>
                <dt className="k-label">{key}</dt>
                <dd className="mt-2 font-mono text-xs">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="k-card flex flex-col justify-between p-6">
          <p className="k-label">{locale === "tr" ? "Tipografi" : "Typography"}</p>
          <p className="font-display mt-6 text-5xl">Aa</p>
          <p className="mt-4 text-sm text-soft">
            {themeId === "klinik"
              ? locale === "tr"
                ? "Fraunces + Outfit. Yumuşak serif, klinik sans."
                : "Fraunces + Outfit. Soft serif, clinical sans."
              : locale === "tr"
                ? "Cormorant + Figtree. Editorial serif, zanaat sans."
                : "Cormorant + Figtree. Editorial serif, craft sans."}
          </p>
        </div>
      </div>
    </section>
  );
}
