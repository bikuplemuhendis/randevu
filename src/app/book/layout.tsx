import { BottomNav } from "@/components/customer/BottomNav";
import { CustomerHeader } from "@/components/customer/CustomerHeader";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Müşteri",
};

export default function CustomerLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-canvas pb-20 md:pb-8">
      <CustomerHeader />
      <main className="mx-auto w-full max-w-5xl">{children}</main>
      <BottomNav />
    </div>
  );
}
