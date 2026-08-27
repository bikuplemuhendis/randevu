"use client";

import { KronaProvider } from "@/lib/store";
import { ToastHost } from "@/components/ui/Toast";
import type { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <KronaProvider>
      {children}
      <ToastHost />
    </KronaProvider>
  );
}
