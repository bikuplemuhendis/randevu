"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { tx } from "@/lib/format";
import { useKrona } from "@/lib/store";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function StaffPicker() {
  const params = useSearchParams();
  const { locale, world, setDraft, draft } = useKrona();
  const serviceId = params.get("service") ?? draft.serviceId;
  const service = world.services.find((item) => item.id === serviceId);
  const team = world.staff.filter((item) => item.active);

  if (!team.length) {
    return (
      <EmptyState
        kicker={locale === "tr" ? "Ekip" : "Team"}
        title={locale === "tr" ? "Şu an uygun usta yok." : "No specialist is available."}
        body={locale === "tr" ? "Hepsi molada veya vitrin dışında." : "Everyone is off-floor or off-vitrine."}
      />
    );
  }

  return (
    <div className="flex flex-col gap-6 px-4 py-6">
      <header>
        <p className="k-label">{service ? tx(locale, service.name) : locale === "tr" ? "Ekip" : "Team"}</p>
        <h1 className="font-display mt-2 text-4xl">
          {locale === "tr" ? "Kiminle olmak istersiniz?" : "Who should hold the hour?"}
        </h1>
      </header>
      <div className="grid gap-3">
        {team.map((person) => (
          <Card key={person.id} className="p-5">
            <div className="flex items-start gap-4">
              <span
                className="grid h-12 w-12 shrink-0 place-items-center rounded-k-sm text-sm text-accent-fg"
                style={{ background: person.tone }}
              >
                {person.initials}
              </span>
              <div className="flex-1">
                <h2 className="text-lg font-medium">{person.name}</h2>
                <p className="text-sm text-soft">{tx(locale, person.title)}</p>
                <p className="mt-2 text-sm leading-6 text-soft">{tx(locale, person.bio)}</p>
                <p className="mt-3 text-xs text-faint">
                  {person.rating.toFixed(1)} · {person.reviewCount} · {tx(locale, person.nextFreeLabel)}
                </p>
              </div>
            </div>
            <Link
              href={
                serviceId
                  ? `/book/schedule?service=${serviceId}&staff=${person.id}`
                  : `/book/services?staff=${person.id}`
              }
              className="mt-4 block"
              onClick={() => setDraft({ serviceId: serviceId, staffId: person.id })}
            >
              <Button className="w-full" variant="line">
                {locale === "tr" ? "Saat seç" : "Pick a time"}
              </Button>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default function StaffPage() {
  return (
    <Suspense>
      <StaffPicker />
    </Suspense>
  );
}
