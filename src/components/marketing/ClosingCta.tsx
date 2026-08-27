"use client";

import { Button } from "@/components/ui/Button";
import { useKrona } from "@/lib/store";
import Link from "next/link";

export function ClosingCta() {
  const { locale } = useKrona();
  return (
    <section className="px-4 py-24 md:px-6">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-k-lg border border-line bg-ink px-6 py-16 text-canvas md:px-16">
        <p className="k-label" style={{ color: "color-mix(in srgb, var(--k-canvas) 70%, transparent)" }}>
          Krona
        </p>
        <h2 className="font-display mt-4 max-w-3xl text-4xl leading-[0.95] md:text-7xl">
          {locale === "tr" ? "Bir sonraki saati boş bırakmayın." : "Do not leave the next hour empty."}
        </h2>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/book">
            <Button className="w-full bg-canvas text-ink sm:w-auto">
              {locale === "tr" ? "Müşteri uygulaması" : "Customer app"}
            </Button>
          </Link>
          <Link href="/admin">
            <Button variant="line" className="w-full border-canvas/30 text-canvas sm:w-auto">
              {locale === "tr" ? "Operatör paneli" : "Operator desk"}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
