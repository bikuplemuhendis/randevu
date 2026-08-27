"use client";

import { useKrona } from "@/lib/store";
import { useEffect } from "react";

export function ToastHost() {
  const { toast, clearToast } = useKrona();

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(clearToast, 3200);
    return () => window.clearTimeout(id);
  }, [toast, clearToast]);

  if (!toast) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div className="k-card pointer-events-auto max-w-md px-4 py-3 text-sm shadow-[var(--k-shadow-lg)]">
        {toast.message}
      </div>
    </div>
  );
}
