"use client";

import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useKrona } from "@/lib/store";
import Link from "next/link";

export default function SettingsPage() {
  const { locale, setLocale, world, updateBusiness } = useKrona();

  return (
    <div className="flex flex-col gap-6 px-4 py-6 md:px-8">
      <header>
        <p className="k-label">{locale === "tr" ? "Ayarlar" : "Settings"}</p>
        <h1 className="font-display mt-2 text-4xl">{locale === "tr" ? "Mekân" : "The house"}</h1>
      </header>
      <Card className="p-5">
        <p className="k-label">{locale === "tr" ? "İşletme" : "Business"}</p>
        <label className="mt-4 block text-sm text-soft">
          {locale === "tr" ? "Ad" : "Name"}
          <input
            className="mt-2 min-h-12 w-full rounded-k border border-line bg-transparent px-4 text-ink"
            value={world.business.name}
            onChange={(event) => updateBusiness({ name: event.target.value })}
          />
        </label>
        <label className="mt-4 block text-sm text-soft">
          {locale === "tr" ? "Telefon" : "Phone"}
          <input
            className="mt-2 min-h-12 w-full rounded-k border border-line bg-transparent px-4 text-ink"
            value={world.business.phone}
            onChange={(event) => updateBusiness({ phone: event.target.value })}
          />
        </label>
        <label className="mt-4 block text-sm text-soft">
          {locale === "tr" ? "Adres" : "Address"}
          <input
            className="mt-2 min-h-12 w-full rounded-k border border-line bg-transparent px-4 text-ink"
            value={world.business.address}
            onChange={(event) => updateBusiness({ address: event.target.value })}
          />
        </label>
      </Card>
      <Card className="p-5">
        <p className="k-label">{locale === "tr" ? "Tema / marka" : "Theme / brand"}</p>
        <p className="mt-2 mb-4 max-w-lg text-sm leading-6 text-soft">
          {locale === "tr"
            ? "Klinik ve Atelier ayrı ciltlerdir. Yeni bir dikey eklemek için /studio ve docs/THEMES.md."
            : "Clinic and Atelier are separate skins. Add a vertical via /studio and docs/THEMES.md."}
        </p>
        <ThemeSwitcher />
        <Link href="/studio" className="mt-4 inline-block text-sm underline">
          Token stüdyosu
        </Link>
      </Card>
      <Card className="p-5">
        <p className="k-label">{locale === "tr" ? "Dil" : "Language"}</p>
        <div className="mt-3 flex gap-2">
          <Button variant={locale === "tr" ? "primary" : "line"} onClick={() => setLocale("tr")}>
            Türkçe
          </Button>
          <Button variant={locale === "en" ? "primary" : "line"} onClick={() => setLocale("en")}>
            English
          </Button>
        </div>
      </Card>
      <Card className="p-5">
        <p className="k-label">{locale === "tr" ? "Saatler" : "Hours"}</p>
        <p className="mt-2 mb-4 text-sm text-soft">
          {locale === "tr"
            ? "Kapalı günler müşteri takviminde soluk durur; slot üretilmez."
            : "Closed days fade in the customer calendar; no slots are minted."}
        </p>
        <ul className="space-y-3 text-sm">
          {world.business.hours
            .slice()
            .sort((a, b) => (a.weekday === 0 ? 7 : a.weekday) - (b.weekday === 0 ? 7 : b.weekday))
            .map((day) => {
              const labels =
                locale === "tr"
                  ? ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"]
                  : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
              const patchDay = (next: { open: string | null; close: string | null }) => {
                updateBusiness({
                  hours: world.business.hours.map((item) =>
                    item.weekday === day.weekday ? { ...item, ...next } : item,
                  ),
                });
              };
              return (
                <li key={day.weekday} className="flex flex-col gap-2 border-t border-line pt-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="min-w-28">{labels[day.weekday]}</span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      className="k-press min-h-11 rounded-k border border-line px-3 text-xs uppercase tracking-[0.12em]"
                      onClick={() =>
                        patchDay(
                          day.open
                            ? { open: null, close: null }
                            : { open: "10:00", close: "18:00" },
                        )
                      }
                    >
                      {day.open ? (locale === "tr" ? "Kapat" : "Close") : locale === "tr" ? "Aç" : "Open"}
                    </button>
                    {day.open ? (
                      <>
                        <input
                          type="time"
                          className="min-h-11 rounded-k border border-line bg-transparent px-3 text-ink"
                          value={day.open}
                          onChange={(event) => patchDay({ open: event.target.value, close: day.close })}
                        />
                        <span className="text-faint">–</span>
                        <input
                          type="time"
                          className="min-h-11 rounded-k border border-line bg-transparent px-3 text-ink"
                          value={day.close ?? "18:00"}
                          onChange={(event) => patchDay({ open: day.open, close: event.target.value })}
                        />
                      </>
                    ) : (
                      <span className="text-soft">{locale === "tr" ? "Kapalı" : "Closed"}</span>
                    )}
                  </div>
                </li>
              );
            })}
        </ul>
      </Card>
    </div>
  );
}
