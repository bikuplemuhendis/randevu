"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatDate, formatDuration, formatPrice, tx } from "@/lib/format";
import { useKrona } from "@/lib/store";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ConfirmPage() {
  const router = useRouter();
  const { locale, world, draft, bookDraft } = useKrona();
  const service = world.services.find((item) => item.id === draft.serviceId);
  const staff = world.staff.find((item) => item.id === draft.staffId);

  if (!service || !staff || !draft.dateIso || !draft.slot) {
    return (
      <div className="p-4">
        <EmptyState
          kicker={locale === "tr" ? "Onay" : "Confirm"}
          title={locale === "tr" ? "Taslak eksik." : "The draft is incomplete."}
          body={locale === "tr" ? "Hizmet, ekip ve saat olmadan randevu kilitlenmez." : "A booking will not lock without service, specialist and time."}
          action={
            <Link href="/book/services">
              <Button>{locale === "tr" ? "Baştan seç" : "Start over"}</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 px-4 py-6">
      <header>
        <p className="k-label">{locale === "tr" ? "Son bakış" : "Last look"}</p>
        <h1 className="font-display mt-2 text-4xl">{locale === "tr" ? "Bu saati kilitleyelim mi?" : "Shall we lock this hour?"}</h1>
      </header>
      <Card className="p-6">
        <p className="k-label">{world.business.name}</p>
        <h2 className="font-display mt-3 text-3xl">{tx(locale, service.name)}</h2>
        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between gap-4 border-t border-line pt-3">
            <dt className="text-soft">{locale === "tr" ? "Ekip" : "Specialist"}</dt>
            <dd>{staff.name}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-line pt-3">
            <dt className="text-soft">{locale === "tr" ? "Gün" : "Day"}</dt>
            <dd>{formatDate(`${draft.dateIso}T00:00:00`, locale)}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-line pt-3">
            <dt className="text-soft">{locale === "tr" ? "Saat" : "Time"}</dt>
            <dd>{draft.slot}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-line pt-3">
            <dt className="text-soft">{locale === "tr" ? "Süre" : "Duration"}</dt>
            <dd>{formatDuration(service.durationMin, locale)}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-line pt-3">
            <dt className="text-soft">{locale === "tr" ? "Ücret" : "Fee"}</dt>
            <dd>{service.priceTry ? formatPrice(service.priceTry, locale) : "—"}</dd>
          </div>
        </dl>
      </Card>
      <Button
        className="w-full"
        onClick={() => {
          const created = bookDraft();
          if (created) router.push("/book/appointments");
        }}
      >
        {locale === "tr" ? "Randevuyu iste" : "Request booking"}
      </Button>
    </div>
  );
}
