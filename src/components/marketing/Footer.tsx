"use client";

import { Logo } from "@/components/brand/Logo";
import { useKrona } from "@/lib/store";
import Link from "next/link";

export function Footer() {
  const { locale, setLocale } = useKrona();
  return (
    <footer className="border-t border-line px-4 py-12 md:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-6 text-soft">
            {locale === "tr"
              ? "Krona, zamanı taçlandıran bir arayüz. İstanbul’da tasarlandı; her dikey kendi cildini giyer."
              : "Krona is an interface that crowns time. Designed in Istanbul; each vertical wears its own skin."}
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm">
          <Link href="/book">App</Link>
          <Link href="/admin">Admin</Link>
          <Link href="/studio">Studio</Link>
          <button type="button" onClick={() => setLocale(locale === "tr" ? "en" : "tr")} className="underline">
            {locale === "tr" ? "English" : "Türkçe"}
          </button>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-xs text-faint">© {new Date().getFullYear()} Krona</p>
    </footer>
  );
}
