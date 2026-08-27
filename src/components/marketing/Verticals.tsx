"use client";

import { Reveal } from "@/components/ui/Reveal";
import { useKrona } from "@/lib/store";
import { THEMES } from "@/lib/themes";

const extras = [
  {
    id: "spa",
    name: { tr: "Spa & wellness", en: "Spa & wellness" },
    status: { tr: "Sıradaki tema", en: "Next theme" },
    note: { tr: "Lumen — buhar, taş, düşük kontrast.", en: "Lumen — steam, stone, low contrast." },
  },
  {
    id: "vet",
    name: { tr: "Veteriner", en: "Veterinary" },
    status: { tr: "Sıradaki tema", en: "Next theme" },
    note: { tr: "Yuva — sıcak terracotta, yumuşak köşe.", en: "Yuva — warm terracotta, soft corners." },
  },
];

export function Verticals() {
  const { locale, setThemeId } = useKrona();

  return (
    <section id="dikeyler" className="mx-auto max-w-6xl px-4 py-20 md:px-6">
      <Reveal>
        <p className="k-label">Dikeyler</p>
        <h2 className="font-display mt-3 max-w-2xl text-4xl leading-[0.95] md:text-6xl">
          {locale === "tr" ? "Aynı randevu. Ayrı bir dünya." : "The same booking. A different world."}
        </h2>
      </Reveal>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {Object.values(THEMES).map((theme) => (
          <button
            key={theme.id}
            type="button"
            onClick={() => setThemeId(theme.id)}
            className="k-card k-press p-7 text-left"
          >
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ background: theme.preview.accent }} />
              <span className="k-label">{theme.id}</span>
            </div>
            <h3 className="font-display mt-5 text-4xl">{theme.name[locale]}</h3>
            <p className="mt-2 text-sm text-soft">{theme.vertical[locale]}</p>
            <p className="mt-4 max-w-md text-sm leading-6 text-soft">{theme.description[locale]}</p>
          </button>
        ))}
        {extras.map((item) => (
          <div key={item.id} className="k-card border-dashed p-7 opacity-80">
            <p className="k-label">{item.status[locale]}</p>
            <h3 className="font-display mt-5 text-4xl">{item.name[locale]}</h3>
            <p className="mt-4 text-sm leading-6 text-soft">{item.note[locale]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
