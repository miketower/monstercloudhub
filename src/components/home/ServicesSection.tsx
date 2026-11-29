import { ArrowRight, Cpu, Database, ShieldCheck, Smartphone, Users, type LucideIcon } from "lucide-react";
import Link from "next/link";

type Service = {
  id: string;
  title: string;
  description: string;
  features: readonly string[];
  icon: LucideIcon;
};

const erp = {
  id: "erp",
  title: "ERPs a la Medida & Gestión Operativa",
  description:
    "Centraliza compras, inventarios, finanzas, facturación y logística en una única plataforma adaptada al flujo exacto de tu negocio.",
  features: ["Cero pago por usuario", "Multi-sucursal", "Control total de tu base de datos"],
  icon: Database,
} satisfies Service;

const services: readonly (Service & { layout: string })[] = [
  {
    id: "crm",
    layout: "lg:col-span-2",
    title: "CRMs Propietarios",
    description:
      "Gestión de prospectos, seguimiento de ventas y automatización de procesos comerciales sin restricciones de campos ni límites de contactos.",
    features: ["Pipelines a medida", "Integración con WhatsApp y Correo", "Métricas comerciales"],
    icon: Users,
  },
  {
    id: "apps-moviles",
    layout: "lg:col-span-3",
    title: "Apps Nativas & Multiplataforma",
    description:
      "Aplicaciones móviles de alto rendimiento para usuarios finales o para digitalizar la operación de equipos en campo (almacén, logística, supervisión).",
    features: ["React Native / Flutter", "Modo Offline", "Sincronización en tiempo real"],
    icon: Smartphone,
  },
  {
    id: "software-a-medida",
    layout: "md:col-span-2 lg:col-span-3",
    title: "Plataformas Web & SaaS a Medida",
    description:
      "Portales de clientes y proveedores, pasarelas de pago, paneles administrativos complejos y APIs escalables.",
    features: ["Arquitectura Microservicios", "APIs REST / GraphQL", "Alta concurrencia"],
    icon: Cpu,
  },
  {
    id: "mantenimiento",
    layout: "md:col-span-full",
    title: "Mantenimiento Continuo y Modernización de Software Legacy",
    description:
      "Soporte correctivo y preventivo, optimización de consultas, auditorías de seguridad y migración de sistemas antiguos a arquitecturas cloud modernas bajo SLAs garantizados.",
    features: ["Monitoreo 24/7", "DevOps & CI/CD", "Optimización de costos cloud"],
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
          Consultar alcance<span className="sr-only"> de {title}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function ErpPreview() {
  return (
    <div className="min-w-0 self-center rounded-xl border border-line bg-canvas/70">
      <table className="w-full text-left text-xs sm:text-sm">
        <caption className="caption-top border-b border-line px-3 py-4 text-left sm:px-4">
          <span className="block font-semibold text-ink">Operación centralizada</span>
          <span className="mt-1 block text-xs text-muted">Datos de demostración</span>
        </caption>
        <thead className="text-xs text-muted">
          <tr>
            <th scope="col" className="px-3 py-3 sm:px-4">Área</th>
            <th scope="col" className="py-3 pr-3 text-right">Registros</th>
            <th scope="col" className="py-3 pr-3 sm:pr-4">Estado</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line border-t border-line">
          {operations.map(({ area, total, status, detail }) => (
            <tr key={area}>
              <th scope="row" className="px-3 py-3 align-top font-medium sm:px-4">{area}</th>
              <td className="py-3 pr-3 text-right align-top font-mono text-muted">{total}</td>
              <td className="py-3 pr-3 align-top sm:pr-4">
                <details>
                  <summary className={`w-fit cursor-pointer rounded-sm text-signal ${focusClass}`}>
                    {status}<span className="sr-only"> de {area}</span>
                  </summary>
                  <p className="mt-2 max-w-44 text-xs leading-relaxed text-muted">{detail}</p>
                </details>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <header className="mb-8 max-w-3xl sm:mb-10">
        <p className="text-sm font-semibold text-signal">Capacidades de Ingeniería</p>
        <h2 id="servicios-titulo" className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-5xl">
          Sistemas robustos construidos para tu operación real
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted sm:text-lg">
          Diseñamos plataformas propietarias que eliminan cuellos de botella operativos,
          hojas de cálculo dispersas y costos exorbitantes de licencias por usuario.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
        <article id={erp.id} aria-labelledby="erp-titulo" className={`${cardClass} grid gap-7 md:col-span-2 lg:col-span-4 lg:grid-cols-2 lg:gap-10`}>
          <ServiceContent service={erp} />
          <ErpPreview />
        </article>
        {services.map((service) => (
          <article
            key={service.id}
            id={service.id}
            aria-labelledby={`${service.id}-titulo`}
            className={`${cardClass} ${service.layout}`}
          >
            <ServiceContent service={service} />
          </article>
        ))}
      </div>
    </section>
  );
}
