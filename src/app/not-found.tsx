import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-lg flex-col justify-center px-4">
      <p className="k-label">404</p>
      <h1 className="font-display mt-3 text-5xl">Bu saat yok.</h1>
      <p className="mt-4 text-sm leading-6 text-soft">
        Aradığınız yüzey Krona’nın takviminde durmuyor. Vitrine, müşteri uygulamasına veya operatör paneline dönün.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/">
          <Button>Vitrin</Button>
        </Link>
        <Link href="/book">
          <Button variant="line">Müşteri</Button>
        </Link>
      </div>
    </div>
  );
}
