import type { Metadata } from "next";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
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
      <CaseStudiesSection />
      <ContactSection />
    </>
  );
}
