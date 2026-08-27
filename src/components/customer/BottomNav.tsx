"use client";

import { cn } from "@/lib/cn";
import { customerNav } from "@/lib/copy";
import { tx } from "@/lib/format";
import { useKrona } from "@/lib/store";
import Link from "next/link";
import { usePathname } from "next/navigation";

const icons: Record<string, string> = {
  home: "M4 12 L16 3 L28 12 V26 H4 Z",
  appointments: "M6 8 H26 V26 H6 Z M6 13 H26 M12 8 V5 M20 8 V5",
  notifications: "M16 5 C11 5 8 9 8 14 V20 L5 24 H27 L24 20 V14 C24 9 21 5 16 5 Z M13 26 C14 28 18 28 19 26",
  profile: "M16 15 C19 15 21 13 21 10 C21 7 19 5 16 5 C13 5 11 7 11 10 C11 13 13 15 16 15 Z M7 27 C8 21 12 19 16 19 C20 19 24 21 25 27",
};

export function BottomNav() {
  const pathname = usePathname();
  const { locale, world } = useKrona();
  const unread = world.notifications.filter((item) => !item.read).length;

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-canvas/90 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden">
      <ul className="grid grid-cols-4">
        {customerNav.map((item) => {
          const active = pathname === item.href || (item.href !== "/book" && pathname.startsWith(item.href));
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                className={cn(
                  "relative flex min-h-14 flex-col items-center justify-center gap-1 text-[0.62rem] tracking-[0.12em] uppercase",
                  active ? "text-ink" : "text-faint",
                )}
              >
                <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d={icons[item.id]} />
                </svg>
                {tx(locale, item.label)}
                {item.id === "notifications" && unread > 0 ? (
                  <span className="absolute right-[22%] top-2 h-1.5 w-1.5 rounded-full bg-accent" />
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
