"use client";

import { Logo } from "@/components/brand/Logo";
import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { navCopy } from "@/lib/copy";
import { tx } from "@/lib/format";
import { useKrona } from "@/lib/store";
import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "#urun", key: "product" as const },
  { href: "#dikeyler", key: "verticals" as const },
  { href: "#temalar", key: "themes" as const },
  { href: "#fiyat", key: "pricing" as const },
];

export function MarketingNav() {
  const { locale } = useKrona();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-6">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm text-soft lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-ink">
              {tx(locale, navCopy[link.key])}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ThemeSwitcher compact />
          </div>
          <Link href="/book" className="hidden md:block">
            <Button className="min-h-10 px-4 text-sm">{tx(locale, navCopy.book)}</Button>
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-k border border-line lg:hidden"
            aria-expanded={open}
            aria-label="Menü"
            onClick={() => setOpen((value) => !value)}
          >
            <span className={cn("block h-px w-4 bg-ink transition", open && "translate-y-[3px] rotate-45")} />
            <span className={cn("mt-1 block h-px w-4 bg-ink transition", open && "-translate-y-[3px] -rotate-45")} />
          </button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-line bg-canvas px-4 py-5 lg:hidden">
          <div className="flex flex-col gap-4 text-lg">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {tx(locale, navCopy[link.key])}
              </a>
            ))}
            <ThemeSwitcher />
            <Link href="/book" onClick={() => setOpen(false)}>
              <Button className="w-full">{tx(locale, navCopy.book)}</Button>
            </Link>
            <Link href="/admin" onClick={() => setOpen(false)}>
              <Button variant="line" className="w-full">
                {tx(locale, navCopy.admin)}
              </Button>
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
