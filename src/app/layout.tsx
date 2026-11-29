import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://monstercloudhub.com"),
  title: {
    default: "Monster Cloud Hub | Software empresarial a medida",
    template: "%s | Monster Cloud Hub",
  },
  description:
    "Desarrollamos ERP, CRM, aplicaciones móviles y soluciones cloud a medida para empresas que necesitan escalar su operación.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="es-MX" className="dark">
      <body className="min-h-screen bg-canvas font-sans text-base text-ink antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-signal focus:p-3 focus:text-canvas"
        >
          Saltar al contenido
        </a>
        <Navbar />
        <main id="contenido" tabIndex={-1}>{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
