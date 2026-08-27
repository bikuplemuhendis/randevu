"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";
import { useKrona } from "@/lib/store";
import Link from "next/link";

export default function ProfilePage() {
  const { locale, setLocale, world, sessionCustomerId } = useKrona();
  const me = world.customers.find((item) => item.id === sessionCustomerId);

  return (
    <div className="flex flex-col gap-6 px-4 py-6">
      <header>
        <p className="k-label">{locale === "tr" ? "Hesap" : "Account"}</p>
        <h1 className="font-display mt-2 text-4xl">{me?.name}</h1>
        <p className="mt-2 text-sm text-soft">{me?.phone}</p>
      </header>
      <Card className="p-5">
        <p className="k-label">{locale === "tr" ? "Dil" : "Language"}</p>
        <div className="mt-3 flex gap-2">
          <Button variant={locale === "tr" ? "primary" : "line"} className="min-h-10" onClick={() => setLocale("tr")}>
            Türkçe
          </Button>
          <Button variant={locale === "en" ? "primary" : "line"} className="min-h-10" onClick={() => setLocale("en")}>
            English
          </Button>
        </div>
      </Card>
      <Card className="p-5">
        <p className="k-label">{locale === "tr" ? "Sektör cildi" : "Industry skin"}</p>
        <p className="mt-2 mb-4 text-sm text-soft">
          {locale === "tr"
            ? "Klinik ve Atelier aynı uygulama, ayrı karakter."
            : "Clinic and Atelier are the same app, different character."}
        </p>
        <ThemeSwitcher />
      </Card>
      <Card className="p-5">
        <p className="k-label">{locale === "tr" ? "Notlar" : "Notes"}</p>
        <p className="mt-2 text-sm leading-6 text-soft">{me?.notes || "—"}</p>
        <p className="mt-4 text-xs text-faint">
          {me?.visits} {locale === "tr" ? "ziyaret" : "visits"}
        </p>
      </Card>
      <Link href="/" className="text-sm underline">
        {locale === "tr" ? "Vitrine dön" : "Back to vitrine"}
      </Link>
    </div>
  );
}
