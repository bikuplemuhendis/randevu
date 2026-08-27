"use client";

import { Kpi } from "@/components/admin/Kpi";
import { Card } from "@/components/ui/Card";
import { ScreenSkeleton } from "@/components/ui/Skeleton";
import { statusCopy } from "@/lib/copy";
import { formatTime, tx } from "@/lib/format";
import { useKrona } from "@/lib/store";
import Link from "next/link";

export default function AdminOverview() {
  const { locale, world, loading } = useKrona();
  if (loading) return <ScreenSkeleton />;

  const today = new Date().toISOString().slice(0, 10);
  const todays = world.appointments.filter((item) => item.startIso.slice(0, 10) === today && item.status !== "cancelled");
  const pending = world.appointments.filter((item) => item.status === "pending").length;
  const activeStaff = world.staff.filter((item) => item.active).length;

  return (
    <div className="flex flex-col gap-8 px-4 py-6 md:px-8">
      <header>
        <p className="k-label">{world.business.name}</p>
        <h1 className="font-display mt-2 text-4xl md:text-5xl">
          {locale === "tr" ? "Bugünün ritmi." : "Today’s rhythm."}
        </h1>
      </header>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi
          label={locale === "tr" ? "Bugün" : "Today"}
          value={String(todays.length)}
          hint={locale === "tr" ? "aktif kayıt" : "live bookings"}
        />
        <Kpi label={locale === "tr" ? "Onay bekleyen" : "Pending"} value={String(pending)} />
        <Kpi label={locale === "tr" ? "Sahadaki ekip" : "On floor"} value={String(activeStaff)} />
        <Kpi
          label={locale === "tr" ? "Müşteri defteri" : "Ledger"}
          value={String(world.customers.length)}
        />
      </div>
      <section>
        <div className="mb-3 flex items-end justify-between">
          <h2 className="font-display text-2xl">{locale === "tr" ? "Sıradaki" : "Up next"}</h2>
          <Link href="/admin/calendar" className="text-xs underline">
            {locale === "tr" ? "Takvim" : "Calendar"}
          </Link>
        </div>
        <div className="grid gap-3">
          {todays
            .sort((a, b) => +new Date(a.startIso) - +new Date(b.startIso))
            .map((item) => {
              const service = world.services.find((entry) => entry.id === item.serviceId);
              const staff = world.staff.find((entry) => entry.id === item.staffId);
              const customer = world.customers.find((entry) => entry.id === item.customerId);
              return (
                <Card key={item.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <div>
                    <p className="font-mono text-sm">{formatTime(item.startIso, locale)}</p>
                    <p className="font-medium">{customer?.name}</p>
                    <p className="text-sm text-soft">
                      {service ? tx(locale, service.name) : ""} · {staff?.name}
                    </p>
                  </div>
                  <p className="k-label">{tx(locale, statusCopy[item.status])}</p>
                </Card>
              );
            })}
        </div>
      </section>
    </div>
  );
}
