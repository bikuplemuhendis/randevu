"use client";

import { useKrona } from "@/lib/store";

const steps = [
  {
    n: "01",
    title: { tr: "Temayı giydir", en: "Wear the theme" },
    body: {
      tr: "Klinik porseleni veya atölye mürekkebi. Token’lar ekranı yeniden yazar.",
      en: "Clinic porcelain or atelier ink. Tokens rewrite the screen.",
    },
  },
  {
    n: "02",
    title: { tr: "Hizmeti diz", en: "Compose the service" },
    body: {
      tr: "Süre, fiyat, usta. Müşteri parmakla seçer; takvim boşluğu korur.",
      en: "Duration, price, specialist. The guest picks; the calendar keeps the gap.",
    },
  },
  {
    n: "03",
    title: { tr: "Saati kilitle", en: "Lock the hour" },
    body: {
      tr: "Onay, hatırlatma, iptal. Operatör günü bir bakışta okur.",
      en: "Confirm, remind, cancel. The operator reads the day at a glance.",
    },
  },
];

export function HowItWorks() {
  const { locale } = useKrona();
  return (
    <section id="urun" className="border-y border-line bg-muted/40 py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <p className="k-label">{locale === "tr" ? "Nasıl işler" : "How it works"}</p>
        <h2 className="font-display mt-3 text-4xl md:text-5xl">
          {locale === "tr" ? "Üç hareket. Bir ritim." : "Three gestures. One rhythm."}
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.n} className="border-t border-line pt-6">
              <p className="font-mono text-xs text-faint">{step.n}</p>
              <h3 className="font-display mt-4 text-3xl">{step.title[locale]}</h3>
              <p className="mt-3 text-sm leading-6 text-soft">{step.body[locale]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
