import { HeroSection } from "@/components/home/HeroSection";
import { ServicesSection } from "@/components/home/ServicesSection";

const sections = [
  {
    id: "stack",
    title: "Stack tecnológico",
    text: "Node.js, Python, React, Flutter, Docker, AWS y Google Cloud.",
  },
  {
    id: "proceso",
    title: "Proceso de desarrollo",
    text: "Discovery, arquitectura, sprints ágiles, QA y seguridad, despliegue y soporte.",
  },
  {
    id: "casos",
    title: "Casos",
    text: "Próximamente compartiremos proyectos y sus resultados.",
  },
  {
    id: "diagnostico",
    title: "Diagnóstico técnico",
    text: "El diagnóstico parte del proceso que quieres mejorar, las herramientas que ya utiliza tu equipo y el resultado que necesitas conseguir. La agenda estará disponible próximamente.",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {sections.map(({ id, title, text }) => (
          <section key={id} id={id} aria-labelledby={`${id}-titulo`} className="border-t border-line py-10">
            <h2 id={`${id}-titulo`} className="text-2xl font-semibold">{title}</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">{text}</p>
          </section>
        ))}
      </div>
    </>
  );
}
