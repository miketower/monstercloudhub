import type { Metadata } from "next";
import { ContactSection } from "@/components/home/ContactSection";
import { HeroSection } from "@/components/home/HeroSection";
import { OperationsDemo } from "@/components/home/OperationsDemo";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TechStackSection } from "@/components/home/TechStackSection";

const title = "Fábrica de Software a Medida, ERPs y Apps Móviles";
const description =
  "Monster Cloud Hub desarrolla ERPs y CRMs propietarios, aplicaciones móviles y arquitecturas cloud a medida para empresas que buscan escalar su operación.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${title} | Monster Cloud Hub`,
    description,
    url: "/",
    siteName: "Monster Cloud Hub",
    locale: "es_MX",
    type: "website",
    images: [{ url: "/logo_mch_com.png", width: 2083, height: 934, alt: "Monster Cloud Hub" }],
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <OperationsDemo />
      <ServicesSection />
      <TechStackSection />
      <ProcessSection />
      <section id="casos" aria-labelledby="casos-titulo" className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="border-t border-line pt-10">
          <h2 id="casos-titulo" className="text-2xl font-semibold">Casos de Éxito</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">Próximamente compartiremos proyectos y sus resultados.</p>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
