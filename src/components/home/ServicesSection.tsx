import { ArrowRight, ClipboardList, Cpu, Database, FileSpreadsheet, FolderOpen, Mail, ShieldCheck, Smartphone, Users, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import { CrmPreview, MobilePreview, PortalPreview, PreviewWindow, SupportPreview } from "./ServicePreviews";

type Service = {
  id: string;
  title: string;
  description: string;
  features: readonly string[];
  icon: LucideIcon;
  benefit: string;
  before: {
    title: string;
    items: readonly string[];
    icon: LucideIcon;
    sheet?: boolean;
  };
  preview: ComponentType;
};

const erp = {
  id: "erp",
  benefit: "Tus compras, existencias y envíos, en un solo lugar",
  before: {
    title: "Hojas separadas por equipo",
    items: ["compras_sucursal_norte.xlsx", "inventario_versión_3.xlsx", "envíos_por_confirmar.xlsx"],
    icon: FileSpreadsheet,
    sheet: true,
  },
  preview: ErpPreview,
  title: "Compras, inventario y finanzas (ERP)",
  description:
    "Organiza compras, existencias, facturas y envíos desde un solo sistema, diseñado alrededor de cómo trabaja tu equipo.",
  features: ["Cero pago por usuario", "Varias sucursales", "Tus datos son tuyos"],
  icon: Database,
} satisfies Service;

const services: readonly Service[] = [
  erp,
  {
    id: "crm",
    benefit: "Da seguimiento a cada cliente en el momento justo",
    before: {
      title: "Conversaciones repartidas",
      items: ["WhatsApp · Comercial Sol", "Correo · Propuesta enviada", "Agenda · Llamada pendiente"],
      icon: Mail,
    },
    preview: CrmPreview,
    title: "Seguimiento de clientes y ventas (CRM)",
    description:
      "Lleva un registro de clientes, da seguimiento a oportunidades de venta y automatiza recordatorios sin un límite fijo de contactos.",
    features: ["Etapas de venta a tu medida", "Integración con WhatsApp y Correo", "Reportes de ventas"],
    icon: Users,
  },
  {
    id: "apps-moviles",
    benefit: "Registra entregas aunque no tengas señal",
    before: {
      title: "Entregas anotadas a mano",
      items: ["Ruta del martes · Lista en papel", "Entrega #1042 · Foto en el celular", "Comprobante · Pendiente de subir"],
      icon: ClipboardList,
    },
    preview: MobilePreview,
    title: "Aplicaciones para iPhone y Android",
    description:
      "Creamos apps para tus clientes o para que tu equipo registre entregas, revisiones e inventario desde el celular.",
    features: ["iPhone y Android", "Funciona sin conexión", "Datos actualizados"],
    icon: Smartphone,
  },
  {
    id: "software-a-medida",
    benefit: "Tus clientes consultan pedidos y pagan en línea",
    before: {
      title: "Consultas por separado",
      items: ["Correo · ¿Dónde está mi pedido?", "Adjunto · Factura #519.pdf", "Mensaje · Comprobante de pago"],
      icon: FolderOpen,
    },
    preview: PortalPreview,
    title: "Portales y sistemas web a medida",
    description:
      "Crea un portal para tus clientes o proveedores, recibe pagos en línea y conecta las herramientas que ya usas.",
    features: ["Pagos en línea", "Conexión con otros sistemas", "Muchos usuarios a la vez"],
    icon: Cpu,
  },
  {
    id: "mantenimiento",
    benefit: "Ve qué falló y qué ya quedó resuelto",
    before: {
      title: "Avisos dispersos cuando algo falla",
      items: ["Mensaje · No abre el portal", "Correo · ¿Ya quedó resuelto?", "Nota · Revisar la seguridad"],
      icon: Mail,
    },
    preview: SupportPreview,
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

function Comparison({ before, children }: { before: Service["before"]; children: ReactNode }) {
  const { title, items, icon: Icon, sheet } = before;
  return (
    <div className="grid items-stretch gap-2 rounded-2xl border border-slate-200 bg-[#eaf2f6] p-2.5 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
      <div className="min-w-0 rounded-xl border border-slate-300 bg-[#f4f8fa] p-2.5 text-slate-800">
        <p className="border-b border-slate-300 pb-2 text-xs font-extrabold tracking-wide text-slate-700 uppercase">Antes</p>
        <p className="mt-2 text-xs font-semibold">{title}</p>
        <ul className="mt-2 grid gap-2">
          {items.map((item) => (
            <li key={item} className="flex min-w-0 items-start gap-2 rounded-lg border border-slate-200 bg-white p-2 text-xs leading-snug wrap-anywhere shadow-sm">
              <Icon size={16} aria-hidden="true" className="shrink-0 text-slate-500" />
              {item}
            </li>
          ))}
        </ul>
        {sheet && (
          <table className="mt-3 w-full border-collapse bg-white text-left text-xs">
            <caption className="bg-emerald-800 px-2 py-1.5 text-left font-semibold text-white">Inventario · Norte</caption>
            <thead className="bg-emerald-50">
              <tr>
                <th scope="col" className="border border-emerald-100 p-1.5">Producto</th>
                <th scope="col" className="border border-emerald-100 p-1.5">Unidades</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row" className="border border-emerald-100 p-1.5 font-normal">Caja M</th><td className="border border-emerald-100 p-1.5">36</td></tr>
              <tr><th scope="row" className="border border-emerald-100 p-1.5 font-normal">Caja L</th><td className="border border-emerald-100 p-1.5">Por revisar</td></tr>
            </tbody>
          </table>
        )}
      </div>
      <span aria-hidden="true" className="mx-auto grid size-7 rotate-90 self-center place-items-center rounded-full border border-teal-300 bg-teal-50 text-teal-800 sm:rotate-0">
        <ArrowRight size={16} />
      </span>
      <div className="min-w-0 rounded-xl border border-teal-500/50 bg-[#123344] p-2.5">
        <p className="mb-2 border-b border-teal-200/30 pb-2 text-xs font-extrabold tracking-wide text-teal-200 uppercase">Después</p>
        {children}
      </div>
    </div>
  );
}

function ServiceCard({ service }: { service: Service }) {
  const { id, title, description, features, benefit, before, preview: Preview, icon: Icon } = service;
  return (
    <article id={id} aria-labelledby={`${id}-titulo`} className={`${cardClass} flex min-w-0 flex-col gap-5`}>
      <header>
        <p className="flex items-center gap-2 text-xs font-semibold text-signal">
          <Icon size={19} aria-hidden="true" className="shrink-0" />
          {title}
        </p>
        <h3 id={`${id}-titulo`} className="mt-2 text-2xl font-bold tracking-tight text-balance text-ink sm:text-3xl">
          {benefit}
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{description}</p>
      </header>
      <Comparison before={before}><Preview /></Comparison>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
        <ul className="flex flex-wrap gap-1.5">
          {features.map((feature) => (
            <li key={feature} className="rounded-md border border-slate-700 px-2 py-1 text-xs text-muted">{feature}</li>
          ))}
        </ul>
        <Link href="/#diagnostico" className={`inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-signal hover:text-ink ${focusClass}`}>
          Platicar sobre esta solución<span className="sr-only"> de {title}</span>
          <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
        </Link>
      </div>
    </article>
  );
}

function ErpPreview() {
  return (
    <PreviewWindow title="Operación centralizada">
      <table className="w-full table-fixed text-left text-xs wrap-anywhere">
        <caption className="sr-only">Registros y estado de las áreas de operación</caption>
        <thead className="text-slate-600">
          <tr>
            <th scope="col" className="px-2 py-3">Área</th>
            <th scope="col" className="py-3 pr-2 text-right">Total</th>
            <th scope="col" className="py-3 pr-2">Estado</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 border-t border-slate-200">
          {operations.map(({ area, total, status, detail }) => (
            <tr key={area}>
              <th scope="row" className="px-2 py-3 align-top font-medium">{area}</th>
              <td className="py-3 pr-2 text-right align-top font-mono text-slate-600">{total}</td>
              <td className="py-3 pr-2 align-top sm:pr-4">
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

      <div className="grid gap-4 xl:grid-cols-2 xl:gap-5 xl:[&>article:last-child]:col-span-2">
        {services.map((service) => <ServiceCard key={service.id} service={service} />)}
      </div>
    </section>
  );
}
