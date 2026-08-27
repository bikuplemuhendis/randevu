"use client";

import { useKrona } from "@/lib/store";
import { useState } from "react";

const faqs = [
  {
    q: { tr: "Krona bir klinik yazılımı mı, berber yazılımı mı?", en: "Is Krona clinic software or barber software?" },
    a: {
      tr: "İkisi de değil, ikisi birden. Tema katmanı dikeyi giydirir; ekranlar aynı kalır. Yeni bir sektör eklemek yeni bir token dosyası ve dünya verisi demektir.",
      en: "Neither exclusively. The theme layer dresses the vertical; screens stay. A new industry is a token file plus a world of data.",
    },
  },
  {
    q: { tr: "Gerçek bir backend var mı?", en: "Is there a real backend?" },
    a: {
      tr: "Bu vitrin UI odaklıdır. Randevular, ekip ve hizmetler tarayıcı belleğinde yaşar. Üretim API’si bağlanınca aynı yüzey durur.",
      en: "This vitrine is UI-first. Bookings, staff and services live in the browser. A production API can sit behind the same surface.",
    },
  },
  {
    q: { tr: "Tema nasıl eklenir?", en: "How do I add a theme?" },
    a: {
      tr: "docs/THEMES.md ve /studio yolunu izleyin. CSS değişkenleri, font çifti, yarıçap ve gölge dilini değiştirin — yalnızca rengi değil.",
      en: "Follow docs/THEMES.md and /studio. Change CSS variables, type pairing, radius and shadow language — not just hue.",
    },
  },
  {
    q: { tr: "Türkçe ve İngilizce birlikte mi?", en: "Do Turkish and English live together?" },
    a: {
      tr: "Evet. Varsayılan Türkçe. Profil ve ayarlardan locale değişir; kopya çift dillidir.",
      en: "Yes. Turkish is default. Locale switches from profile and settings; copy is bilingual.",
    },
  },
];

export function FAQ() {
  const { locale } = useKrona();
  const [open, setOpen] = useState(0);

  return (
    <section id="sss" className="mx-auto max-w-6xl px-4 py-20 md:px-6">
      <p className="k-label">SSS</p>
      <h2 className="font-display mt-3 text-4xl">{locale === "tr" ? "Kısa cevaplar." : "Short answers."}</h2>
      <div className="mt-10 divide-y divide-line border-y border-line">
        {faqs.map((item, index) => (
          <button
            key={item.q.tr}
            type="button"
            className="flex w-full flex-col items-start gap-3 py-5 text-left"
            onClick={() => setOpen(index === open ? -1 : index)}
            aria-expanded={open === index}
          >
            <span className="flex w-full items-center justify-between gap-4">
              <span className="font-display text-2xl leading-tight">{item.q[locale]}</span>
              <span className="font-mono text-xs text-faint">{open === index ? "—" : "+"}</span>
            </span>
            {open === index ? <p className="max-w-2xl text-sm leading-6 text-soft">{item.a[locale]}</p> : null}
          </button>
        ))}
      </div>
    </section>
  );
}
