"use client";

import { Button } from "@/components/ui/Button";
import { ErrorState } from "@/components/ui/ErrorState";
import Link from "next/link";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-lg flex-col justify-center px-4">
      <ErrorState title="Krona bir an durdu." body={error.message || "Beklenmeyen bir yüzey hatası."} onRetry={reset} />
      <Link href="/" className="mt-4">
        <Button variant="ghost" className="w-full">
          Vitrine dön
        </Button>
      </Link>
    </div>
  );
}
