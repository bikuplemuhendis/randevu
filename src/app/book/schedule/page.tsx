"use client";

import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { cn } from "@/lib/cn";
import { formatDate, formatDuration, tx } from "@/lib/format";
import { buildSlots, hoursForDate, upcomingDays } from "@/lib/mock-data";
import { useKrona } from "@/lib/store";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";

function ScheduleInner() {
  const params = useSearchParams();
  const router = useRouter();
  const { locale, world, draft, setDraft } = useKrona();
  const serviceId = params.get("service") ?? draft.serviceId;
  const staffId = params.get("staff") ?? draft.staffId;
  const service = world.services.find((item) => item.id === serviceId);
  const staff = world.staff.find((item) => item.id === staffId);
  const days = upcomingDays(14);
  const selectedDate = draft.dateIso ?? days[0];

  const slots = useMemo(() => {
    const date = new Date(`${selectedDate}T00:00:00`);
    const hours = hoursForDate(world.business.hours, date);
    if (!hours?.open || !hours.close || !service) return [];
    const all = buildSlots(hours.open, hours.close, service.durationMin);
    const taken = world.appointments.filter(
      (item) =>
        item.staffId === staffId &&
        item.status !== "cancelled" &&
        item.startIso.slice(0, 10) === selectedDate,
    );
    return all.filter((slot) => {
      const [h, m] = slot.split(":").map(Number);
      const start = h * 60 + m;
      return !taken.some((item) => {
        const existing = new Date(item.startIso);
        const existingStart = existing.getHours() * 60 + existing.getMinutes();
        const existingEnd = existingStart + item.durationMin;
        return start < existingEnd && start + service.durationMin > existingStart;
      });
    });
  }, [selectedDate, service, staffId, world.appointments, world.business.hours]);

  if (!service || !staff) {
    return (
      <div className="p-4">
        <EmptyState
          kicker={locale === "tr" ? "Takvim" : "Schedule"}
          title={locale === "tr" ? "Önce hizmet ve ekip seçin." : "Pick a service and specialist first."}
          body={locale === "tr" ? "Saatler, seçilen süreye ve ustanın doluluğuna göre açılır." : "Slots open against duration and the specialist’s load."}
          action={
            <Link href="/book/services">
              <Button>{locale === "tr" ? "Kataloga dön" : "Back to catalog"}</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 px-4 py-6">
      <header>
        <p className="k-label">
          {tx(locale, service.name)} · {staff.name}
        </p>
        <h1 className="font-display mt-2 text-4xl">{locale === "tr" ? "Gün ve saat." : "Day and hour."}</h1>
        <p className="mt-2 text-sm text-soft">{formatDuration(service.durationMin, locale)}</p>
      </header>

      <div className="hide-scrollbar flex gap-2 overflow-x-auto pb-1">
        {days.map((iso) => {
          const date = new Date(`${iso}T00:00:00`);
          const hours = hoursForDate(world.business.hours, date);
          const closed = !hours?.open;
          return (
            <button
              key={iso}
              type="button"
              disabled={closed}
              onClick={() => setDraft({ dateIso: iso, slot: null })}
              className={cn(
                "k-press min-w-[4.4rem] rounded-k border border-line px-3 py-3 text-left",
                selectedDate === iso && "bg-ink text-canvas",
                closed && "opacity-30",
              )}
            >
              <p className="text-[0.65rem] uppercase tracking-[0.14em]">
                {date.toLocaleDateString(locale === "tr" ? "tr-TR" : "en-GB", { weekday: "short" })}
              </p>
              <p className="font-display text-2xl leading-none">{date.getDate()}</p>
            </button>
          );
        })}
      </div>

      {slots.length === 0 ? (
        <EmptyState
          kicker={formatDate(selectedDate, locale, { weekday: "long", day: "numeric", month: "long" })}
          title={locale === "tr" ? "Bu gün dolu veya kapalı." : "This day is full or closed."}
          body={locale === "tr" ? "Başka bir gün deneyin — Krona boşluğu korur, sıkıştırmaz." : "Try another day — Krona keeps the gap, it does not squeeze."}
        />
      ) : (
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {slots.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => setDraft({ serviceId, staffId, dateIso: selectedDate, slot })}
              className={cn(
                "k-press min-h-12 rounded-k border border-line text-sm",
                draft.slot === slot ? "bg-accent text-accent-fg" : "bg-surface",
              )}
            >
              {slot}
            </button>
          ))}
        </div>
      )}

      <Button
        disabled={!draft.slot}
        onClick={() => router.push("/book/confirm")}
        className="w-full"
      >
        {locale === "tr" ? "Özeti gör" : "Review"}
      </Button>
    </div>
  );
}

export default function SchedulePage() {
  return (
    <Suspense>
      <ScheduleInner />
    </Suspense>
  );
}
