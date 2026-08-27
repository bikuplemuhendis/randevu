"use client";

import { Logo } from "@/components/brand/Logo";
import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";
import { cn } from "@/lib/cn";
import { adminNav } from "@/lib/copy";
import { tx } from "@/lib/format";
import { useKrona } from "@/lib/store";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export function AdminSidebar() {
  const pathname = usePathname();
  const { locale, world } = useKrona();
  const [open, setOpen] = useState(false);

  const nav = (
    <nav className="flex flex-col gap-1">
      {adminNav.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.id}
            href={item.href}
            onClick={() => setOpen(false)}
            className={cn(
              "rounded-k px-3 py-2.5 text-sm",
              active ? "bg-muted text-ink" : "text-soft hover:text-ink",
            )}
          >
            {tx(locale, item.label)}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-line bg-canvas/80 p-4 lg:flex">
        <Logo href="/admin" />
        <p className="mt-4 text-xs text-faint">
          {world.business.name}
          <br />
          {world.business.neighborhood}
        </p>
        <div className="mt-8 flex-1">{nav}</div>
        <ThemeSwitcher compact />
        <Link href="/book" className="mt-3 text-xs underline">
          {locale === "tr" ? "Müşteri uygulaması" : "Customer app"}
        </Link>
      </aside>

      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-canvas/85 px-4 py-3 backdrop-blur-xl lg:hidden">
        <Logo compact href="/admin" />
        <button
          type="button"
          className="grid h-11 min-w-11 place-items-center rounded-k border border-line px-3 text-xs uppercase tracking-[0.14em]"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Kapat" : "Menü"}
        </button>
      </div>
      {open ? (
        <div className="border-b border-line bg-canvas px-4 py-4 lg:hidden">
          {nav}
          <div className="mt-4">
            <ThemeSwitcher />
          </div>
        </div>
      ) : null}
    </>
  );
}
