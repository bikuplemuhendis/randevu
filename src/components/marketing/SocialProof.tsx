"use client";

import { useKrona } from "@/lib/store";

const names = [
  "Klinik Lumen",
  "Atelier Demir",
  "Maison Ada",
  "Yuva Vet",
  "Axis Fizyo",
  "Oda 12",
  "Tuzla Ağız",
  "Pera Cut",
];

export function SocialProof() {
  const { locale } = useKrona();

  return (
    <section className="border-y border-line py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 md:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <p className="max-w-md text-sm leading-6 text-soft">
            {locale === "tr"
              ? "140+ atölye, 60+ klinik. Krona bir şablon değil; dikeyin kendi tipografisini giyen bir vitrin."
              : "140+ ateliers, 60+ clinics. Krona is not a template; it wears the vertical’s own type."}
          </p>
          <div className="flex gap-8 font-display text-3xl">
            <div>
              <span>4.9</span>
              <p className="k-label mt-1">puan</p>
            </div>
            <div>
              <span>12sn</span>
              <p className="k-label mt-1">{locale === "tr" ? "ort. rezervasyon" : "avg. book"}</p>
            </div>
          </div>
        </div>
        <div className="overflow-hidden">
          <div className="marquee-track flex w-max gap-10 text-sm text-faint">
            {[...names, ...names].map((name, index) => (
              <span key={`${name}-${index}`} className="font-display text-2xl text-ink/70">
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
