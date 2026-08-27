"use client";

import { Button } from "@/components/ui/Button";
import { tx } from "@/lib/format";
import { useKrona } from "@/lib/store";
import { THEMES } from "@/lib/themes";
import Link from "next/link";

export function Hero() {
  const { locale, themeId, world } = useKrona();
  const theme = THEMES[themeId];

  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-10 md:px-6 md:pb-24 md:pt-16">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <div>
          <p className="k-label k-rise">{tx(locale, theme.vertical)}</p>
          <h1 className="hero-title k-rise k-rise-delay-1 mt-5">
            {locale === "tr" ? (
              <>
                Zamanı
                <br />
                taçlandır.
              </>
            ) : (
              <>
                Crown
                <br />
                the hour.
              </>
            )}
          </h1>
          <p className="k-rise k-rise-delay-2 mt-6 max-w-xl text-base leading-7 text-soft md:text-lg md:leading-8">
            {locale === "tr"
              ? "Krona, klinik ve atölyeler için yazılmış bir randevu yüzeyi. Diş hekimi sakinliği ile berber ustalığı aynı üründe, ayrı görsel dillerde yaşar."
              : "Krona is an appointment surface written for clinics and ateliers. Dental calm and barber craft live in one product, as distinct visual languages."}
          </p>
          <div className="k-rise k-rise-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/book">
              <Button className="w-full min-w-44 sm:w-auto">
                {locale === "tr" ? "Randevu al" : "Book a visit"}
              </Button>
            </Link>
            <Link href="/admin">
              <Button variant="line" className="w-full min-w-44 sm:w-auto">
                {locale === "tr" ? "Operatör paneli" : "Operator desk"}
              </Button>
            </Link>
          </div>
        </div>

        <div className="relative k-rise k-rise-delay-2">
          <div className="k-card relative overflow-hidden p-6 md:p-8">
            <p className="k-label">{world.business.neighborhood}</p>
            <h2 className="font-display mt-3 text-4xl leading-none md:text-5xl">{world.business.name}</h2>
            <p className="mt-3 text-sm text-soft">{tx(locale, world.business.tagline)}</p>
            <div className="mt-8 space-y-3">
              {world.staff.slice(0, 3).map((person, index) => (
                <div key={person.id} className="flex items-center justify-between gap-3 border-t border-line pt-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="grid h-10 w-10 place-items-center rounded-k-sm text-xs font-semibold text-accent-fg"
                      style={{ background: person.tone }}
                    >
                      {person.initials}
                    </span>
                    <div>
                      <p className="text-sm font-medium">{person.name}</p>
                      <p className="text-xs text-soft">{tx(locale, person.title)}</p>
                    </div>
                  </div>
                  <span className="text-xs text-faint">{String(index + 1).padStart(2, "0")}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-center justify-between text-xs text-soft">
              <span>{tx(locale, theme.mood)}</span>
              <span className="font-mono">KR—{themeId.slice(0, 3).toUpperCase()}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
