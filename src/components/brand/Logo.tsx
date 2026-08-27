import { cn } from "@/lib/cn";
import Link from "next/link";

export function Logo({ compact = false, href = "/" }: { compact?: boolean; href?: string }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-3">
      <span className="relative grid h-9 w-9 place-items-center rounded-k-sm bg-ink text-canvas">
        <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden>
          <path
            d="M16 4.5c.4 3.2 1.8 5.4 4.2 6.6C17.8 12.3 16.4 14.5 16 17.7c-.4-3.2-1.8-5.4-4.2-6.6C14.2 9.9 15.6 7.7 16 4.5Z"
            fill="currentColor"
          />
          <path d="M8 22.5h16M10.5 25.5h11" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </span>
      <span className={cn("flex flex-col leading-none", compact && "hidden sm:flex")}>
        <span className="font-display text-[1.35rem] tracking-tight">Krona</span>
        <span className="k-label mt-1">randevu</span>
      </span>
    </Link>
  );
}
