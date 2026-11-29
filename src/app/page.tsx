import { HeroSection } from "@/components/home/HeroSection";

const sections = [
  {
    id: "servicios",
    title: "Servicios",
    text: "Desarrollamos ERP, CRM, aplicaciones móviles, portales corporativos e integraciones. También damos soporte y modernizamos sistemas existentes.",
  },
  {
    id: "erp",
    title: "ERP a medida",
    text: "Integramos compras, inventario y finanzas en un ERP propio.",
  },
  {
    id: "crm",
    title: "CRM y automatización",
    text: "Diseñamos el CRM y sus automatizaciones alrededor de tu proceso comercial.",
  },
  {
    id: "apps-moviles",
    title: "Apps móviles",
    text: "Desarrollamos aplicaciones iOS y Android para clientes y equipos que trabajan en campo.",
  },
  {
    id: "software-a-medida",
    title: "Software a medida",
    text: "Construimos plataformas SaaS, portales corporativos e integraciones vía API.",
  },
  {
    id: "mantenimiento",
    title: "Mantenimiento y soporte",
    text: "Damos soporte continuo, modernizamos sistemas legacy y optimizamos la infraestructura cloud.",
  },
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
