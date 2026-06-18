import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { Providers } from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "AURA BEAUTY OS™ — Plataforma Premium de Belleza y Estética",
  description:
    "La plataforma digital oficial de tu spa. Reserva inteligente, catálogo premium y atención por WhatsApp. Diseñada para negocios de belleza y estética.",
  keywords: [
    "spa", "belleza", "estética", "reservas", "tratamientos faciales",
    "masajes", "uñas", "pestañas", "depilación", "white label",
  ],
  authors: [{ name: "AURA BEAUTY OS" }],
  openGraph: {
    title: "AURA BEAUTY OS™",
    description: "Plataforma premium de belleza y estética",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased bg-background text-foreground`}
      >
        <Providers>
          {children}
        </Providers>
        <Toaster />
        <SonnerToaster position="top-center" richColors />
      </body>
    </html>
  );
}
