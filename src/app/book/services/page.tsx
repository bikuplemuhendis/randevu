"use client";

import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatDuration, formatPrice, tx } from "@/lib/format";
import { useKrona } from "@/lib/store";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";

function ServicesInner() {
  const params = useSearchParams();
  const { locale, world, setDraft } = useKrona();
  const staffId = params.get("staff");
  const staff = world.staff.find((item) => item.id === staffId);
  const active = world.services.filter((item) => item.active);
  const categories = useMemo(
    () => Array.from(new Set(active.map((item) => tx(locale, item.category)))),
    [active, locale],
  );

  if (!active.length) {
    return (
      <div className="p-4">
        <EmptyState
          kicker={locale === "tr" ? "Hizmetler" : "Services"}
          title={locale === "tr" ? "Aktif hizmet yok." : "No live services."}
          body={locale === "tr" ? "Operatör henüz vitrine bir hizmet koymadı." : "The operator has not put a service in the vitrine."}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 px-4 py-6">
      <header>
        <p className="k-label">{staff ? staff.name : locale === "tr" ? "Katalog" : "Catalog"}</p>
        <h1 className="font-display mt-2 text-4xl">
          {locale === "tr" ? "Ne yaptırmak istersiniz?" : "What would you like done?"}
        </h1>
      </header>
      {categories.map((category) => (
        <section key={category}>
          <h2 className="k-label mb-3">{category}</h2>
          <div className="grid gap-3">
            {active
              .filter((item) => tx(locale, item.category) === category)
              .map((service) => {
                const href = staffId
                  ? `/book/schedule?service=${service.id}&staff=${staffId}`
                  : `/book/staff?service=${service.id}`;
                return (
                  <Link
                    key={service.id}
                    href={href}
                    onClick={() => setDraft({ serviceId: service.id, staffId: staffId })}
                  >
                    <Card className="flex items-start justify-between gap-4 p-5">
                      <div>
                        <h3 className="font-display text-2xl leading-tight">{tx(locale, service.name)}</h3>
                        <p className="mt-2 max-w-md text-sm leading-6 text-soft">{tx(locale, service.description)}</p>
                        <p className="mt-3 text-xs text-faint">{formatDuration(service.durationMin, locale)}</p>
                      </div>
                      <p className="text-sm">
                        {service.priceTry ? formatPrice(service.priceTry, locale) : "—"}
                      </p>
                    </Card>
                  </Link>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense>
      <ServicesInner />
    </Suspense>
  );
}
