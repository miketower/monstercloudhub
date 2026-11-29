import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    name: "EPP Online",
    type: "ERP",
    title: "Compras e inventario en una sola pantalla",
    description: "Un distribuidor de equipo de protección puede consultar existencias, revisar órdenes de compra y detectar productos que necesitan reposición.",
    screenshot: "/casos/epp-erp.webp",
    alt: "Centro de inventario y compras de EPP Online con una tabla de existencias, alertas de reposición y gráficas.",
  },
  {
    name: "FOR Human Capital",
    type: "CRM",
    title: "Ventas y propuestas a la vista",
    description: "La dirección puede revisar las ventas del año, el avance general de las oportunidades comerciales y los resultados por cliente en un solo tablero.",
    screenshot: "/casos/for-crm.webp",
    alt: "Dashboard anual de FOR Human Capital con indicadores de ventas, resultados mensuales y oportunidades comerciales.",
  },
  {
    name: "Express Paquetería Nacional",
    type: "App móvil",
    title: "Consulta el avance de un envío desde el celular",
    description: "El cliente ingresa su número de guía para ver el estado del envío, la fecha estimada de entrega y el historial de movimientos del paquete.",
    screenshot: "/casos/express-logistica.webp",
    alt: "Pantalla móvil de Express con el número de guía, un envío en tránsito y la línea de tiempo de su recorrido.",
    portrait: true,
  },
  {
    name: "GASE Transportes",
    type: "Software a medida",
    title: "Tráileres localizados en rutas de México",
    description: "El equipo de tráfico puede ubicar sus unidades en un mapa de México, consultar su estado y detectar alertas desde el mismo panel.",
    screenshot: "/casos/gase-gps.webp",
    alt: "Panel GPS de GASE con un mapa de México, marcadores de ubicación, una lista de unidades y alertas de la flota.",
  },
];

export function CaseStudiesSection() {
  return (
    <section id="casos" aria-labelledby="casos-titulo" className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24">
      <header className="mb-8 max-w-3xl border-t border-line pt-10">
        <h2 id="casos-titulo" className="text-3xl font-bold tracking-tight sm:text-5xl">Casos de Éxito</h2>
        <p className="mt-3 leading-relaxed text-muted">Cuatro ejemplos de cómo se vería el software en operación. Las pantallas, cifras y descripciones son ilustrativas.</p>
      </header>
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map(({ name, type, title, description, screenshot, alt, portrait }) => (
          <article key={name} className="flex min-w-0 flex-col gap-4 rounded-2xl border border-line bg-slate-900/40 p-4 sm:p-6">
            <div>
              <p className="text-xs font-semibold text-signal">{type} · {name}</p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
            </div>
            <figure className="mt-auto overflow-hidden rounded-xl border border-line bg-canvas">
              <a
                href={screenshot}
                target="_blank"
                rel="noopener noreferrer"
                className="grid place-items-center bg-slate-950 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-signal"
                aria-label={`Ampliar captura de ${name} en una pestaña nueva`}
              >
                <Image
                  src={screenshot}
                  alt={alt}
                  width={portrait ? 941 : 1672}
                  height={portrait ? 1672 : 941}
                  sizes={portrait ? "225px" : "(min-width: 1024px) 570px, calc(100vw - 5rem)"}
                  className={portrait ? "h-auto max-h-96 w-auto max-w-full object-contain" : "h-auto w-full"}
                />
              </a>
            </figure>
            <Link href="/#diagnostico" className="inline-flex w-fit items-center gap-2 rounded-sm text-sm font-semibold text-signal hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal">
              Platicar sobre un proyecto similar <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
