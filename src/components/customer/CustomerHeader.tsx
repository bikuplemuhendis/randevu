"use client";

import { Logo } from "@/components/brand/Logo";
import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";
import { customerNav } from "@/lib/copy";
import { tx } from "@/lib/format";
import { useKrona } from "@/lib/store";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function CustomerHeader() {
  const pathname = usePathname();
  const { locale, world } = useKrona();

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-canvas/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <Logo compact href="/book" />
        <nav className="hidden items-center gap-5 text-sm md:flex">
          {customerNav.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={pathname === item.href ? "text-ink" : "text-soft hover:text-ink"}
            >
              {tx(locale, item.label)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeSwitcher compact />
          <Link href="/admin" className="hidden text-xs text-soft underline sm:inline">
            {locale === "tr" ? "Operatör" : "Operator"}
          </Link>
        </div>
      </div>
      <div className="mx-auto hidden max-w-5xl px-4 pb-2 text-[0.7rem] text-faint md:block">
        {world.business.name} · {world.business.neighborhood}
      </div>
    </header>
  );
}
