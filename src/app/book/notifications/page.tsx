"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { ScreenSkeleton } from "@/components/ui/Skeleton";
import { tx } from "@/lib/format";
import { useKrona } from "@/lib/store";
import { useEffect, useState } from "react";

export default function NotificationsPage() {
  const { locale, world, markNotificationsRead, forceError, setForceError, loading } = useKrona();
  const [localLoad, setLocalLoad] = useState(true);

  useEffect(() => {
    const id = window.setTimeout(() => setLocalLoad(false), 400);
    return () => window.clearTimeout(id);
  }, []);

  if (loading || localLoad) return <ScreenSkeleton />;
  if (forceError) {
    return (
      <div className="p-4">
        <ErrorState
          title={locale === "tr" ? "Bildirimler ulaşılamadı." : "Alerts could not be reached."}
          body={locale === "tr" ? "Hat simülasyonu. Yeniden deneyin — bu bir UI durumu." : "A simulated fault. Retry — this is a UI state."}
          onRetry={() => setForceError(false)}
        />
      </div>
    );
  }

  if (!world.notifications.length) {
    return (
      <div className="p-4">
        <EmptyState
          kicker={locale === "tr" ? "Sessizlik" : "Quiet"}
          title={locale === "tr" ? "Kutu boş." : "The box is empty."}
          body={locale === "tr" ? "Hatırlatmalar ve onaylar burada birikir." : "Reminders and confirmations gather here."}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 px-4 py-6">
      <header className="flex items-end justify-between gap-3">
        <div>
          <p className="k-label">{locale === "tr" ? "Kutu" : "Inbox"}</p>
          <h1 className="font-display mt-2 text-4xl">{locale === "tr" ? "Bildirimler" : "Alerts"}</h1>
        </div>
        <Button variant="ghost" className="min-h-10 text-sm" onClick={markNotificationsRead}>
          {locale === "tr" ? "Okundu" : "Mark read"}
        </Button>
      </header>
      <div className="grid gap-3">
        {world.notifications.map((item) => (
          <Card key={item.id} className={item.read ? "p-5 opacity-70" : "p-5"}>
            <p className="k-label">{item.kind}</p>
            <h2 className="mt-2 text-lg font-medium">{tx(locale, item.title)}</h2>
            <p className="mt-2 text-sm leading-6 text-soft">{tx(locale, item.body)}</p>
            <p className="mt-3 text-xs text-faint">{tx(locale, item.timeLabel)}</p>
          </Card>
        ))}
      </div>
      <button type="button" className="text-left text-xs text-faint underline" onClick={() => setForceError(true)}>
        {locale === "tr" ? "Hata durumunu simüle et" : "Simulate error state"}
      </button>
    </div>
  );
}
