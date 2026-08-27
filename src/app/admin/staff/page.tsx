"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { tx } from "@/lib/format";
import { useKrona } from "@/lib/store";
import { useState } from "react";

export default function StaffAdminPage() {
  const { locale, world, toggleStaff, addStaff } = useKrona();
  const [name, setName] = useState("");

  return (
    <div className="flex flex-col gap-6 px-4 py-6 md:px-8">
      <header>
        <p className="k-label">{locale === "tr" ? "Ekip" : "Staff"}</p>
        <h1 className="font-display mt-2 text-4xl">{locale === "tr" ? "Saha" : "The floor"}</h1>
      </header>
      <form
        className="k-card flex flex-col gap-3 p-4 sm:flex-row"
        onSubmit={(event) => {
          event.preventDefault();
          if (!name.trim()) return;
          addStaff({
            name: name.trim(),
            title: { tr: "Yeni ekip", en: "New specialist" },
            bio: { tr: "Operatör tarafından eklendi.", en: "Added by the operator." },
            specialties: [],
            active: true,
            rating: 5,
            reviewCount: 0,
            nextFreeLabel: { tr: "Yeni", en: "New" },
            initials: name
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase(),
            tone: "var(--k-accent)",
          });
          setName("");
        }}
      >
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={locale === "tr" ? "İsim ekle" : "Add a name"}
          className="min-h-12 flex-1 rounded-k border border-line bg-transparent px-4"
        />
        <Button type="submit">{locale === "tr" ? "Ekle" : "Add"}</Button>
      </form>
      {world.staff.length === 0 ? (
        <EmptyState
          kicker={locale === "tr" ? "Ekip" : "Staff"}
          title={locale === "tr" ? "Sahada kimse yok." : "The floor is empty."}
          body={locale === "tr" ? "Bir isim ekleyerek vitrine usta koyun." : "Put a specialist in the vitrine by adding a name."}
        />
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {world.staff.map((person) => (
            <Card key={person.id} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-medium">{person.name}</h2>
                  <p className="text-sm text-soft">{tx(locale, person.title)}</p>
                  <p className="mt-2 text-sm leading-6 text-soft">{tx(locale, person.bio)}</p>
                </div>
                <Button variant="line" className="min-h-10 text-xs" onClick={() => toggleStaff(person.id)}>
                  {person.active ? (locale === "tr" ? "Molaya al" : "Set off") : locale === "tr" ? "Sahaya al" : "Set on"}
                </Button>
              </div>
              <p className="mt-4 text-xs text-faint">
                {person.active ? (locale === "tr" ? "Aktif" : "Active") : locale === "tr" ? "Dışarıda" : "Off"} · {person.rating}
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
