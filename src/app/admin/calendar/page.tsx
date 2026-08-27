"use client";

import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { cn } from "@/lib/cn";
import { addDays, formatTime, startOfDay, toDateIso, tx } from "@/lib/format";
import { hoursForDate } from "@/lib/mock-data";
import { useKrona } from "@/lib/store";
import { useMemo, useState } from "react";

const HOURS = Array.from({ length: 14 }, (_, i) => i + 8);

export default function CalendarPage() {
  const { locale, world } = useKrona();
  const [mode, setMode] = useState<"day" | "week">("day");
  const [anchor, setAnchor] = useState(() => startOfDay(new Date()));

  const days = useMemo(() => {
    if (mode === "day") return [anchor];
    const mondayOffset = (anchor.getDay() + 6) % 7;
    const monday = addDays(anchor, -mondayOffset);
    return Array.from({ length: 7 }, (_, i) => addDays(monday, i));
  }, [anchor, mode]);

  const live = world.appointments.filter((item) => item.status !== "cancelled");

  return (
    <div className="flex flex-col gap-6 px-4 py-6 md:px-8">
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="k-label">{locale === "tr" ? "Takvim" : "Calendar"}</p>
          <h1 className="font-display mt-2 text-4xl">
            {anchor.toLocaleDateString(locale === "tr" ? "tr-TR" : "en-GB", {
              month: "long",
              year: "numeric",
            })}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="k-press rounded-k border border-line px-3 py-2 text-sm" onClick={() => setAnchor(addDays(anchor, mode === "day" ? -1 : -7))}>
            ←
          </button>
          <button type="button" className="k-press rounded-k border border-line px-3 py-2 text-sm" onClick={() => setAnchor(startOfDay(new Date()))}>
            {locale === "tr" ? "Bugün" : "Today"}
          </button>
          <button type="button" className="k-press rounded-k border border-line px-3 py-2 text-sm" onClick={() => setAnchor(addDays(anchor, mode === "day" ? 1 : 7))}>
            →
          </button>
          <button
            type="button"
            className={cn("rounded-k px-3 py-2 text-sm", mode === "day" ? "bg-ink text-canvas" : "border border-line")}
            onClick={() => setMode("day")}
          >
            {locale === "tr" ? "Gün" : "Day"}
          </button>
          <button
            type="button"
            className={cn("rounded-k px-3 py-2 text-sm", mode === "week" ? "bg-ink text-canvas" : "border border-line")}
            onClick={() => setMode("week")}
          >
            {locale === "tr" ? "Hafta" : "Week"}
          </button>
        </div>
      </header>

      <div className={cn("grid gap-3", mode === "week" ? "md:grid-cols-7" : "grid-cols-1")}>
        {days.map((day) => {
          const iso = toDateIso(day);
          const hours = hoursForDate(world.business.hours, day);
          const items = live.filter((item) => item.startIso.slice(0, 10) === iso);
          return (
            <Card key={iso} className="min-h-[420px] p-3">
              <p className="k-label">
                {day.toLocaleDateString(locale === "tr" ? "tr-TR" : "en-GB", { weekday: "short" })} {day.getDate()}
              </p>
              {!hours?.open ? (
                <p className="mt-6 text-sm text-faint">{locale === "tr" ? "Kapalı" : "Closed"}</p>
              ) : items.length === 0 ? (
                <p className="mt-6 text-sm text-faint">{locale === "tr" ? "Boş gün" : "Open day"}</p>
              ) : (
                <div className="relative mt-4 min-h-[360px]">
                  {HOURS.map((hour) => (
                    <div key={hour} className="flex h-7 items-start border-t border-line/60 text-[0.6rem] text-faint">
                      {String(hour).padStart(2, "0")}:00
                    </div>
                  ))}
                  {items.map((item) => {
                    const start = new Date(item.startIso);
                    const top = ((start.getHours() + start.getMinutes() / 60 - 8) / 14) * 100;
                    const height = (item.durationMin / 60 / 14) * 100;
                    const staff = world.staff.find((entry) => entry.id === item.staffId);
                    const customer = world.customers.find((entry) => entry.id === item.customerId);
                    const service = world.services.find((entry) => entry.id === item.serviceId);
                    return (
                      <div
                        key={item.id}
                        className="absolute inset-x-8 overflow-hidden rounded-k-sm px-2 py-1 text-[0.7rem] text-accent-fg"
                        style={{
                          top: `${Math.max(top, 0)}%`,
                          height: `${Math.max(height, 6)}%`,
                          background: staff?.tone ?? "var(--k-accent)",
                        }}
                      >
                        <p className="truncate font-medium">{customer?.name}</p>
                        <p className="truncate opacity-80">
                          {formatTime(item.startIso, locale)} · {service ? tx(locale, service.name) : ""}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          );
        })}
      </div>
      {live.length === 0 ? (
        <EmptyState
          kicker={locale === "tr" ? "Takvim" : "Calendar"}
          title={locale === "tr" ? "Hiç kayıt yok." : "No bookings yet."}
          body={locale === "tr" ? "Müşteri uygulamasından ilk saat kilitlendiğinde burada görünür." : "The first locked hour from the customer app appears here."}
        />
      ) : null}
    </div>
  );
}
