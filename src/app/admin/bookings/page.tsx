"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { statusCopy } from "@/lib/copy";
import { formatDate, formatTime, tx } from "@/lib/format";
import { useKrona } from "@/lib/store";
import type { AppointmentStatus } from "@/lib/types";
import { useMemo, useState } from "react";

const filters: Array<"all" | AppointmentStatus> = [
  "all",
  "pending",
  "confirmed",
  "completed",
  "cancelled",
  "no_show",
];

export default function BookingsPage() {
  const { locale, world, setAppointmentStatus } = useKrona();
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const list = useMemo(
    () =>
      world.appointments
        .filter((item) => (filter === "all" ? true : item.status === filter))
        .sort((a, b) => +new Date(a.startIso) - +new Date(b.startIso)),
    [filter, world.appointments],
  );

  return (
    <div className="flex flex-col gap-6 px-4 py-6 md:px-8">
      <header>
        <p className="k-label">{locale === "tr" ? "Kayıtlar" : "Bookings"}</p>
        <h1 className="font-display mt-2 text-4xl">{locale === "tr" ? "Defter" : "The book"}</h1>
      </header>
      <div className="hide-scrollbar flex gap-2 overflow-x-auto">
        {filters.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setFilter(id)}
            className={`rounded-k px-3 py-2 text-xs uppercase tracking-[0.12em] ${filter === id ? "bg-ink text-canvas" : "border border-line"}`}
          >
            {id === "all" ? (locale === "tr" ? "Tümü" : "All") : tx(locale, statusCopy[id])}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <EmptyState
          kicker={locale === "tr" ? "Filtre" : "Filter"}
          title={locale === "tr" ? "Bu durumda kayıt yok." : "Nothing in this state."}
          body={locale === "tr" ? "Başka bir duruma geçin veya müşteri uygulamasından yeni istek bekleyin." : "Switch status or wait for a request from the customer app."}
        />
      ) : (
        <div className="grid gap-3">
          {list.map((item) => {
            const service = world.services.find((entry) => entry.id === item.serviceId);
            const staff = world.staff.find((entry) => entry.id === item.staffId);
            const customer = world.customers.find((entry) => entry.id === item.customerId);
            return (
              <Card key={item.id} className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="k-label">{tx(locale, statusCopy[item.status])}</p>
                    <h2 className="mt-1 text-lg font-medium">{customer?.name}</h2>
                    <p className="text-sm text-soft">
                      {service ? tx(locale, service.name) : ""} · {staff?.name}
                    </p>
                    <p className="mt-2 text-sm">
                      {formatDate(item.startIso, locale)} · {formatTime(item.startIso, locale)}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(["confirmed", "completed", "cancelled", "no_show"] as const).map((status) => (
                      <Button
                        key={status}
                        variant="line"
                        className="min-h-10 px-3 text-xs"
                        onClick={() => setAppointmentStatus(item.id, status)}
                      >
                        {tx(locale, statusCopy[status])}
                      </Button>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
