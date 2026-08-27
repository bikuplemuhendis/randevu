import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Figtree, Fraunces, Geist_Mono, Outfit } from "next/font/google";
import type { ReactNode } from "react";
import { Providers } from "./providers";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin", "latin-ext"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Krona — randevuyu zanaat seviyesinde tut",
    template: "%s · Krona",
  },
  description:
    "Klinik ve atölyeler için temalı randevu arayüzü. Diş hekimliği ve berber dikeylerinde ayrı görsel diller, tek ürün.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f3eee6",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="tr"
      data-theme="klinik"
      className={`${outfit.variable} ${fraunces.variable} ${cormorant.variable} ${figtree.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-canvas text-ink">
        <div className="k-grain" aria-hidden />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var q=new URLSearchParams(location.search).get("theme")||localStorage.getItem("krona-theme");var t=q==="atelier"||q==="barber"||q==="barbershop"?"atelier":"klinik";document.documentElement.setAttribute("data-theme",t);document.documentElement.style.colorScheme=t==="atelier"?"dark":"light";}catch(e){}`,
          }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
