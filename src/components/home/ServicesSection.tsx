import { ArrowRight, Cpu, Database, ShieldCheck, Smartphone, Users, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { CrmPreview, MobilePreview, PortalPreview, PreviewWindow, SupportPreview } from "./ServicePreviews";

type Service = {
  id: string;
  title: string;
  description: string;
  features: readonly string[];
  icon: LucideIcon;
};

const erp = {
  id: "erp",
  title: "Compras, inventario y finanzas (ERP)",
  description:
    "Organiza compras, existencias, facturas y envíos desde un solo sistema, diseñado alrededor de cómo trabaja tu equipo.",
  features: ["Cero pago por usuario", "Varias sucursales", "Tus datos son tuyos"],
  icon: Database,
} satisfies Service;

const services: readonly (Service & { layout: string; preview: () => React.JSX.Element })[] = [
  {
    id: "crm",
    preview: CrmPreview,
    layout: "lg:col-span-2",
    title: "Seguimiento de clientes y ventas (CRM)",
    description:
      "Lleva un registro de clientes, da seguimiento a oportunidades de venta y automatiza recordatorios sin un límite fijo de contactos.",
    features: ["Etapas de venta a tu medida", "Integración con WhatsApp y Correo", "Reportes de ventas"],
    icon: Users,
  },
  {
    id: "apps-moviles",
    preview: MobilePreview,
    layout: "lg:col-span-3",
    title: "Aplicaciones para iPhone y Android",
    description:
      "Creamos apps para tus clientes o para que tu equipo registre entregas, revisiones e inventario desde el celular.",
    features: ["iPhone y Android", "Funciona sin conexión", "Datos actualizados"],
    icon: Smartphone,
  },
  {
    id: "software-a-medida",
    preview: PortalPreview,
    layout: "md:col-span-2 lg:col-span-3",
    title: "Portales y sistemas web a medida",
    description:
      "Crea un portal para tus clientes o proveedores, recibe pagos en línea y conecta las herramientas que ya usas.",
    features: ["Pagos en línea", "Conexión con otros sistemas", "Muchos usuarios a la vez"],
    icon: Cpu,
  },
  {
    id: "mantenimiento",
    preview: SupportPreview,
    layout: "md:col-span-full lg:grid-cols-2",
    title: "Soporte y actualización de tus sistemas",
    description:
      "Corregimos fallas, mejoramos el rendimiento, revisamos la seguridad y actualizamos sistemas antiguos con tiempos de atención acordados.",
    features: ["Vigilancia 24/7", "Actualizaciones automatizadas", "Menores costos de operación"],
    icon: ShieldCheck,
  },
];

const operations = [
  { area: "Compras", total: 24, status: "En revisión", detail: "18 órdenes aprobadas y 6 pendientes." },
  { area: "Inventario", total: 128, status: "Al día", detail: "128 movimientos conciliados." },
  { area: "Logística", total: 36, status: "En tránsito", detail: "12 envíos en tránsito y 24 entregados." },
];

const cardClass =
  "group rounded-2xl border border-slate-800 bg-slate-900/40 p-5 backdrop-blur-sm transition-[border-color,box-shadow] hover:border-cyan-500/50 hover:shadow-[0_0_30px_-10px_rgba(6,182,212,0.15)] focus-within:border-cyan-500/50 motion-reduce:transition-none sm:p-7";
const focusClass = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal";

function ServiceContent({ service }: { service: Service }) {
  const { id, title, description, features, icon: Icon } = service;

  return (
    <div className="flex h-full min-w-0 flex-col items-start">
      <span className="grid size-12 place-items-center rounded-xl border border-signal/30 bg-linear-to-br from-signal/25 to-violet/15 text-signal shadow-glow motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:rotate-3 motion-safe:group-focus-within:-translate-y-1">
        <Icon size={21} aria-hidden="true" />
      </span>
      <h3 id={`${id}-titulo`} className="mt-4 text-xl font-semibold tracking-tight">{title}</h3>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">{description}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {features.map((feature) => (
          <li key={feature} className="rounded-md border border-slate-700 bg-canvas/40 px-2.5 py-1 text-xs leading-relaxed text-muted">
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-6">
        <Link
          href="/#diagnostico"
          className={`inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-signal hover:text-ink ${focusClass}`}
        >
          Platicar sobre esta solución<span className="sr-only"> de {title}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function ErpPreview() {
  return (
    <PreviewWindow title="Operación centralizada">
      <table className="w-full text-left text-xs">
        <caption className="sr-only">Registros y estado de las áreas de operación</caption>
        <thead className="text-slate-600">
          <tr>
            <th scope="col" className="px-3 py-3 sm:px-4">Área</th>
            <th scope="col" className="py-3 pr-3 text-right">Registros</th>
            <th scope="col" className="py-3 pr-3 sm:pr-4">Estado</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 border-t border-slate-200">
          {operations.map(({ area, total, status, detail }) => (
            <tr key={area}>
              <th scope="row" className="px-3 py-3 align-top font-medium sm:px-4">{area}</th>
              <td className="py-3 pr-3 text-right align-top font-mono text-slate-600">{total}</td>
              <td className="py-3 pr-3 align-top sm:pr-4">
                <details>
                  <summary className={`w-fit cursor-pointer rounded-sm text-teal-800 ${focusClass}`}>
                    {status}<span className="sr-only"> de {area}</span>
                  </summary>
                  <p className="mt-2 max-w-44 text-xs leading-relaxed text-slate-600">{detail}</p>
                </details>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </PreviewWindow>
  );
}

export function ServicesSection() {
  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <header className="mb-8 max-w-3xl sm:mb-10">
        <p className="text-sm font-semibold text-signal">Soluciones a medida</p>
        <h2 id="servicios-titulo" className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-5xl">
          Herramientas para el trabajo de todos los días
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted sm:text-lg">
          Deja de repartir el trabajo entre hojas de cálculo y sistemas que no se comunican. Creamos herramientas que se adaptan a tu equipo.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
        <article id={erp.id} aria-labelledby="erp-titulo" className={`${cardClass} grid gap-7 md:col-span-2 lg:col-span-4 xl:grid-cols-2 lg:gap-10`}>
          <ServiceContent service={erp} />
          <ErpPreview />
        </article>
        {services.map(({ preview: Preview, ...service }) => (
          <article
            key={service.id}
            id={service.id}
            aria-labelledby={`${service.id}-titulo`}
            className={`${cardClass} grid gap-5 ${service.layout}`}
          >
            <ServiceContent service={service} />
            <Preview />
          </article>
        ))}
      </div>
    </section>
  );
}
