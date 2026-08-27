"use client";

import { Button } from "@/components/ui/Button";
import { useKrona } from "@/lib/store";
import Link from "next/link";

const plans = [
  {
    id: "vitrin",
    name: { tr: "Vitrin", en: "Vitrine" },
    price: { tr: "0₺", en: "₺0" },
    note: { tr: "Demo dünya, sahte veri.", en: "Demo world, mock data." },
    items: {
      tr: ["Tek şube vitrini", "Klinik + Atelier temaları", "Müşteri + operatör turu"],
      en: ["Single-location vitrine", "Clinic + Atelier themes", "Customer + operator tour"],
    },
    cta: { tr: "Vitrini aç", en: "Open vitrine" },
    href: "/book",
    featured: false,
  },
  {
    id: "atolye",
    name: { tr: "Atölye", en: "Atelier" },
    price: { tr: "1.490₺", en: "₺1,490" },
    note: { tr: "aylık · tek mekân", en: "monthly · one room" },
    items: {
      tr: ["Sınırsız hizmet & ekip", "SMS hatırlatma kotası", "Marka rengi + tema"],
      en: ["Unlimited services & staff", "SMS reminder quota", "Brand color + theme"],
    },
    cta: { tr: "Operatörü dene", en: "Try operator" },
    href: "/admin",
    featured: true,
  },
  {
    id: "maison",
    name: { tr: "Maison", en: "Maison" },
    price: { tr: "3.900₺", en: "₺3,900" },
    note: { tr: "aylık · çok şube", en: "monthly · multi-room" },
    items: {
      tr: ["Çok şube takvimi", "Özel dikey teması", "Beyaz etiket vitrin"],
      en: ["Multi-location calendar", "Custom vertical theme", "White-label vitrine"],
    },
    cta: { tr: "Temaları incele", en: "Inspect themes" },
    href: "/studio",
    featured: false,
  },
];

export function Pricing() {
  const { locale } = useKrona();
  return (
    <section id="fiyat" className="border-y border-line py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <p className="k-label">{locale === "tr" ? "Fiyat" : "Pricing"}</p>
        <h2 className="font-display mt-3 text-4xl md:text-5xl">
          {locale === "tr" ? "Şeffaf. Az katman." : "Transparent. Few layers."}
        </h2>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className="k-card flex flex-col p-6"
              style={plan.featured ? { outline: "1px solid var(--k-accent)" } : undefined}
            >
              <p className="k-label">{plan.name[locale]}</p>
              <p className="font-display mt-4 text-5xl">{plan.price[locale]}</p>
              <p className="mt-2 text-sm text-soft">{plan.note[locale]}</p>
              <ul className="mt-6 flex flex-1 flex-col gap-2 text-sm text-soft">
                {plan.items[locale].map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
              <Link href={plan.href} className="mt-8">
                <Button variant={plan.featured ? "primary" : "line"} className="w-full">
                  {plan.cta[locale]}
                </Button>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
