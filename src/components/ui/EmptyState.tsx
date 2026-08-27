import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function EmptyState({
  kicker,
  title,
  body,
  action,
}: {
  kicker: string;
  title: string;
  body: string;
  action?: ReactNode;
}) {
  return (
    <div className="k-card flex flex-col items-start gap-3 px-6 py-10">
      <p className="k-label">{kicker}</p>
      <h2 className="font-display text-3xl leading-none">{title}</h2>
      <p className="max-w-md text-sm leading-6 text-soft">{body}</p>
      {action}
    </div>
  );
}
