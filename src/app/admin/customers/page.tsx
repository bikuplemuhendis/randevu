"use client";

import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { useKrona } from "@/lib/store";
import { useMemo, useState } from "react";

export default function CustomersPage() {
  const { locale, world } = useKrona();
  const [query, setQuery] = useState("");
  const list = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return world.customers.filter(
      (item) =>
        !needle ||
        item.name.toLowerCase().includes(needle) ||
        item.phone.includes(needle) ||
        item.email.toLowerCase().includes(needle),
    );
  }, [query, world.customers]);

  return (
    <div className="flex flex-col gap-6 px-4 py-6 md:px-8">
      <header>
        <p className="k-label">{locale === "tr" ? "Müşteriler" : "Customers"}</p>
        <h1 className="font-display mt-2 text-4xl">{locale === "tr" ? "Defter-i kebir" : "The ledger"}</h1>
      </header>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={locale === "tr" ? "İsim, telefon, e-posta" : "Name, phone, email"}
        className="min-h-12 rounded-k border border-line bg-transparent px-4"
      />
      {list.length === 0 ? (
        <EmptyState
          kicker={locale === "tr" ? "Arama" : "Search"}
          title={locale === "tr" ? "Eşleşme yok." : "No match."}
          body={locale === "tr" ? "Başka bir isim deneyin — defter küçük tutulur." : "Try another name — the ledger stays small."}
        />
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {list.map((person) => (
            <Card key={person.id} className="p-5">
              <h2 className="text-lg font-medium">{person.name}</h2>
              <p className="text-sm text-soft">{person.phone}</p>
              <p className="text-sm text-soft">{person.email}</p>
              <p className="mt-3 text-sm leading-6 text-soft">{person.notes || "—"}</p>
              <p className="mt-3 text-xs text-faint">
                {person.visits} {locale === "tr" ? "ziyaret" : "visits"} · {person.tags.join(" · ")}
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
