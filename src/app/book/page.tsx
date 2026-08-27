"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ScreenSkeleton } from "@/components/ui/Skeleton";
import { formatDate, formatDuration, formatPrice, formatTime, greeting, tx } from "@/lib/format";
import { useKrona } from "@/lib/store";
import Link from "next/link";

export default function CustomerHome() {
  const { locale, world, sessionCustomerId, loading } = useKrona();
  const me = world.customers.find((item) => item.id === sessionCustomerId);
  const upcoming = world.appointments
    .filter((item) => item.customerId === sessionCustomerId && item.status !== "cancelled" && new Date(item.startIso) >= new Date())
    .sort((a, b) => +new Date(a.startIso) - +new Date(b.startIso));
  const next = upcoming[0];
  const nextService = next ? world.services.find((item) => item.id === next.serviceId) : null;
  const nextStaff = next ? world.staff.find((item) => item.id === next.staffId) : null;

  if (loading) return <ScreenSkeleton />;

  return (
    <div className="flex flex-col gap-8 px-4 py-6">
      <section>
        <p className="k-label">{world.business.name}</p>
        <h1 className="font-display mt-2 text-4xl leading-none md:text-5xl">
          {greeting(locale, me?.name.split(" ")[0] ?? "Ayşe")}
        </h1>
        <p className="mt-3 max-w-lg text-sm leading-6 text-soft">
          {tx(locale, world.business.tagline)} · {world.business.neighborhood}
        </p>
      </section>

      {next && nextService && nextStaff ? (
        <Link href="/book/appointments" className="block">
          <Card className="relative overflow-hidden p-6">
            <p className="k-label">{locale === "tr" ? "Sıradaki" : "Next"}</p>
            <h2 className="font-display mt-3 text-3xl leading-none">{tx(locale, nextService.name)}</h2>
            <p className="mt-3 text-sm text-soft">
              {nextStaff.name} · {formatDate(next.startIso, locale)} · {formatTime(next.startIso, locale)}
            </p>
            <p className="mt-6 text-xs text-faint">{formatDuration(next.durationMin, locale)}</p>
          </Card>
        </Link>
      ) : (
        <Card>
          <p className="k-label">{locale === "tr" ? "Takvim açık" : "Calendar open"}</p>
          <h2 className="font-display mt-2 text-3xl">{locale === "tr" ? "Henüz sıradaki randevu yok." : "Nothing on deck yet."}</h2>
        </Card>
      )}

      <Link href="/book/services">
        <Button className="w-full">{locale === "tr" ? "Yeni randevu" : "New booking"}</Button>
      </Link>

      <section>
        <div className="mb-3 flex items-end justify-between">
          <h2 className="font-display text-2xl">{locale === "tr" ? "Hizmetler" : "Services"}</h2>
          <Link href="/book/services" className="text-xs underline">
            {locale === "tr" ? "Tümü" : "All"}
          </Link>
        </div>
        <div className="hide-scrollbar flex gap-3 overflow-x-auto pb-2">
          {world.services
            .filter((item) => item.active)
            .map((service) => (
              <Link key={service.id} href={`/book/staff?service=${service.id}`} className="min-w-[220px]">
                <Card className="h-full p-4">
                  <p className="k-label">{tx(locale, service.category)}</p>
                  <h3 className="mt-3 font-display text-2xl leading-tight">{tx(locale, service.name)}</h3>
                  <p className="mt-4 text-sm text-soft">
                    {formatDuration(service.durationMin, locale)} · {service.priceTry ? formatPrice(service.priceTry, locale) : locale === "tr" ? "Ücretsiz" : "Complimentary"}
                  </p>
                </Card>
              </Link>
            ))}
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-end justify-between">
          <h2 className="font-display text-2xl">{locale === "tr" ? "Ekip" : "Team"}</h2>
          <Link href="/book/staff" className="text-xs underline">
            {locale === "tr" ? "Seç" : "Choose"}
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {world.staff
            .filter((item) => item.active)
            .map((person) => (
              <Link key={person.id} href={`/book/services?staff=${person.id}`}>
                <Card className="p-4">
                  <span
                    className="grid h-10 w-10 place-items-center rounded-k-sm text-xs text-accent-fg"
                    style={{ background: person.tone }}
                  >
                    {person.initials}
                  </span>
                  <h3 className="mt-3 text-sm font-medium">{person.name}</h3>
                  <p className="text-xs text-soft">{tx(locale, person.title)}</p>
                </Card>
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
