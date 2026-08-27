"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { statusCopy } from "@/lib/copy";
import { formatDate, formatTime, tx } from "@/lib/format";
import { useKrona } from "@/lib/store";
import Link from "next/link";
import { useMemo, useState } from "react";

export default function AppointmentsPage() {
  const { locale, world, sessionCustomerId, cancelAppointment } = useKrona();
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const [now] = useState(() => Date.now());
  const mine = world.appointments.filter((item) => item.customerId === sessionCustomerId);
  const list = useMemo(() => {
    return mine
      .filter((item) => {
        const future = new Date(item.startIso).getTime() >= now && item.status !== "cancelled" && item.status !== "completed";
        return tab === "upcoming" ? future : !future;
      })
      .sort((a, b) => +new Date(a.startIso) - +new Date(b.startIso));
  }, [mine, now, tab]);

  return (
    <div className="flex flex-col gap-6 px-4 py-6">
      <header>
        <p className="k-label">{locale === "tr" ? "Defter" : "Ledger"}</p>
        <h1 className="font-display mt-2 text-4xl">{locale === "tr" ? "Randevularınız" : "Your bookings"}</h1>
      </header>
      <div className="inline-flex rounded-k bg-muted p-1">
        {(["upcoming", "past"] as const).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`min-h-10 rounded-k-sm px-4 text-sm ${tab === id ? "bg-surface shadow-[var(--k-shadow)]" : "text-soft"}`}
          >
            {id === "upcoming" ? (locale === "tr" ? "Yaklaşan" : "Upcoming") : locale === "tr" ? "Geçmiş" : "Past"}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <EmptyState
          kicker={tab === "upcoming" ? (locale === "tr" ? "Yaklaşan" : "Upcoming") : locale === "tr" ? "Geçmiş" : "Past"}
          title={locale === "tr" ? "Bu rafta kayıt yok." : "Nothing on this shelf."}
          body={
            tab === "upcoming"
              ? locale === "tr"
                ? "Yeni bir saat kilitlemek için katalogdan başlayın."
                : "Start from the catalog to lock a new hour."
              : locale === "tr"
                ? "Tamamlanan ve iptal edilenler burada durur."
                : "Completed and cancelled visits rest here."
          }
          action={
            <Link href="/book/services">
              <Button variant="line">{locale === "tr" ? "Randevu al" : "Book"}</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-3">
          {list.map((item) => {
            const service = world.services.find((entry) => entry.id === item.serviceId);
            const staff = world.staff.find((entry) => entry.id === item.staffId);
            return (
              <Card key={item.id} className="p-5">
                <p className="k-label">{tx(locale, statusCopy[item.status])}</p>
                <h2 className="font-display mt-2 text-2xl">{service ? tx(locale, service.name) : item.serviceId}</h2>
                <p className="mt-2 text-sm text-soft">
                  {staff?.name} · {formatDate(item.startIso, locale)} · {formatTime(item.startIso, locale)}
                </p>
                {item.status === "pending" || item.status === "confirmed" ? (
                  <Button variant="line" className="mt-4 min-h-10 text-sm" onClick={() => cancelAppointment(item.id)}>
                    {locale === "tr" ? "İptal et" : "Cancel"}
                  </Button>
                ) : null}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
