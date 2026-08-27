"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatDuration, formatPrice, tx } from "@/lib/format";
import { useKrona } from "@/lib/store";
import { useState } from "react";

export default function ServicesAdminPage() {
  const { locale, world, toggleService, addService } = useKrona();
  const [name, setName] = useState("");

  return (
    <div className="flex flex-col gap-6 px-4 py-6 md:px-8">
      <header>
        <p className="k-label">{locale === "tr" ? "Hizmetler" : "Services"}</p>
        <h1 className="font-display mt-2 text-4xl">{locale === "tr" ? "Menü" : "The menu"}</h1>
      </header>
      <form
        className="k-card flex flex-col gap-3 p-4 sm:flex-row"
        onSubmit={(event) => {
          event.preventDefault();
          if (!name.trim()) return;
          addService({
            name: { tr: name.trim(), en: name.trim() },
            description: { tr: "Operatör notu ile eklendi.", en: "Added from the operator desk." },
            durationMin: 30,
            priceTry: 0,
            category: { tr: "Yeni", en: "New" },
            active: true,
            accent: "var(--k-accent)",
          });
          setName("");
        }}
      >
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={locale === "tr" ? "Hizmet adı" : "Service name"}
          className="min-h-12 flex-1 rounded-k border border-line bg-transparent px-4"
        />
        <Button type="submit">{locale === "tr" ? "Ekle" : "Add"}</Button>
      </form>
      {world.services.length === 0 ? (
        <EmptyState
          kicker={locale === "tr" ? "Menü" : "Menu"}
          title={locale === "tr" ? "Hizmet yok." : "No services."}
          body={locale === "tr" ? "Vitrine bir kalem ekleyin." : "Put a line in the vitrine."}
        />
      ) : (
        <div className="grid gap-3">
          {world.services.map((service) => (
            <Card key={service.id} className="flex flex-wrap items-start justify-between gap-4 p-5">
              <div>
                <p className="k-label">{tx(locale, service.category)}</p>
                <h2 className="font-display mt-1 text-2xl">{tx(locale, service.name)}</h2>
                <p className="mt-2 max-w-xl text-sm text-soft">{tx(locale, service.description)}</p>
                <p className="mt-3 text-xs text-faint">
                  {formatDuration(service.durationMin, locale)} · {service.priceTry ? formatPrice(service.priceTry, locale) : "—"}
                </p>
              </div>
              <Button variant="line" className="min-h-10 text-xs" onClick={() => toggleService(service.id)}>
                {service.active ? (locale === "tr" ? "Gizle" : "Hide") : locale === "tr" ? "Yayınla" : "Publish"}
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
