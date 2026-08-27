import type { ReactNode } from "react";

export function Kpi({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="k-card p-5">
      <p className="k-label">{label}</p>
      <p className="font-display mt-3 text-4xl leading-none">{value}</p>
      {hint ? <p className="mt-3 text-xs text-faint">{hint}</p> : null}
    </div>
  );
}
