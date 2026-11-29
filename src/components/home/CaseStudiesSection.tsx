import { ArrowRight, ArrowUpRight, Barcode, Box, CircleCheck, MapPin, Shield, Timer, Truck } from "lucide-react";
import Link from "next/link";
import { PreviewWindow } from "./ServicePreviews";

function EppScreen() {
  return (
    <PreviewWindow title="Control de almacén">
      <div className="space-y-3 p-3 sm:p-4">
        <p className="flex items-center gap-2 text-lg font-black tracking-tight">
          <Shield size={26} className="text-orange-600" aria-hidden="true" />
          <span>EPP<span className="text-orange-700">ONLINE</span></span>
        </p>
        <div className="rounded-lg border border-orange-200 bg-orange-50 p-3 text-xs">
          <p className="font-bold text-orange-950">Orden de compra OC-0428</p>
          <p className="mt-1 text-orange-950">Almacén Monterrey · 120 piezas recibidas</p>
        </div>
        <table className="w-full table-fixed text-left text-xs">
          <caption className="sr-only">Existencias de equipo de protección</caption>
          <thead className="bg-slate-200">
            <tr><th scope="col" className="w-1/2 p-2">Producto</th><th scope="col" className="p-2">Piezas</th><th scope="col" className="p-2">Estado</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr><th scope="row" className="p-2 font-medium">Casco industrial</th><td className="p-2">240</td><td className="p-2 text-teal-800">En stock</td></tr>
            <tr><th scope="row" className="p-2 font-medium">Guantes anticorte</th><td className="p-2">18</td><td className="p-2 text-amber-900">Stock bajo</td></tr>
          </tbody>
        </table>
        <details className="rounded-lg border border-slate-200 bg-white p-2 text-xs">
          <summary className="cursor-pointer font-semibold text-teal-800 focus-visible:outline-2 focus-visible:outline-teal-700">Ver entrada de almacén</summary>
          <p className="mt-2 text-slate-600">Se sumaron 120 cascos al inventario al confirmar la recepción de la orden.</p>
        </details>
      </div>
    </PreviewWindow>
  );
}

function ForScreen() {
  const monthlySales = [
    { month: "Ene", amount: 1.1 }, { month: "Feb", amount: 1.35 }, { month: "Mar", amount: 1.6 },
    { month: "Abr", amount: 1.45 }, { month: "May", amount: 2.2 }, { month: "Jun", amount: 2.9 },
  ];

  return (
    <PreviewWindow title="Resumen comercial · Ene–Jun">
      <div className="space-y-3 p-3 sm:p-4">
        <p className="flex w-fit items-center gap-2 rounded-md bg-black px-3 py-1.5 text-xs font-semibold text-white">
          <ArrowRight size={18} strokeWidth={4} className="text-[#00f968]" aria-hidden="true" />
          <strong className="text-lg">FOR</strong> Human Capital
        </p>
        <dl className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2.5"><dt className="text-xs">Ventas cerradas</dt><dd className="text-xl font-extrabold text-emerald-950">$10.6 M</dd><dd className="text-xs">MXN</dd></div>
          <div className="rounded-lg border border-slate-200 bg-white p-2.5"><dt className="text-xs">Propuestas activas</dt><dd className="text-xl font-extrabold">28</dd></div>
        </dl>
        <div className="rounded-lg border border-slate-200 bg-white p-2.5">
          <p className="text-xs font-bold">Ventas por mes · millones de MXN</p>
          <div className="mt-2 grid grid-cols-6 gap-1.5">
            {monthlySales.map(({ month, amount }) => (
              <div key={month} className="min-w-0 text-center text-xs" aria-label={`${month}: ${amount} millones de MXN`}>
                <div aria-hidden="true" className="flex h-17 items-end">
                  <span style={{ height: `${(amount / 3) * 100}%` }} className="w-full rounded-t bg-linear-to-t from-emerald-700 to-emerald-400" />
                </div>
                <p aria-hidden="true" className="mt-1">{month}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PreviewWindow>
  );
}

function ExpressScreen() {
  return (
    <PreviewWindow title="App de reparto">
      <div className="bg-linear-to-br from-violet-100 to-orange-100 p-3 sm:p-4">
        <div className="mx-auto max-w-68 rounded-[1.6rem] border-4 border-slate-900 bg-white p-3 shadow-lg">
          <div aria-hidden="true" className="mx-auto h-1.5 w-10 rounded-full bg-slate-900" />
          <p className="mt-3 flex items-center gap-2 font-black italic text-orange-700"><Timer size={21} className="text-violet-700" aria-hidden="true" /> EXPRESS</p>
          <p className="text-xs font-bold text-violet-800">Paquetería Nacional</p>
          <p className="mt-3 text-sm font-bold">Ruta Monterrey Centro</p>
          <p className="text-xs text-slate-600">6 de 8 paradas completadas</p>
          <progress aria-label="Paradas completadas" value={6} max={8} className="mt-1 h-2 w-full accent-violet-700" />
          <div className="mt-2 rounded-lg border border-violet-200 bg-violet-50 p-2 text-xs">
            <p className="flex items-center gap-1.5 font-bold"><Box size={15} aria-hidden="true" /> Paquete EXP-1042</p>
            <p className="mt-1 flex items-center gap-1.5 text-emerald-900"><CircleCheck size={15} aria-hidden="true" /> Entregado · 12:48</p>
            <p className="mt-1 flex items-center gap-1.5 text-slate-600"><Barcode size={15} aria-hidden="true" /> Guía escaneada y comprobante adjunto</p>
          </div>
        </div>
      </div>
    </PreviewWindow>
  );
}

function GaseScreen() {
  return (
    <PreviewWindow title="Localización GPS · México">
      <div className="space-y-3 p-3 sm:p-4">
        <p className="flex items-center gap-2 text-lg font-black italic text-sky-900"><Truck size={23} className="text-sky-700" aria-hidden="true" /> GASE <span className="text-xs font-semibold not-italic">Transportes</span></p>
        <svg viewBox="0 0 400 170" role="img" aria-label="Mapa esquemático de México con una ruta de Monterrey a Querétaro y Ciudad de México" className="block w-full rounded-lg border border-sky-200 bg-sky-100">
          <path d="M42 15 69 17 94 43 107 61 133 63 149 72 166 51 187 47 207 60 225 79 237 99 265 118 286 121 305 111 322 83 359 83 350 112 334 130 299 144 275 151 246 146 221 138 187 134 157 119 127 98 111 76 95 63 76 37 64 32 75 64 94 91 82 98 61 68 49 40Z" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
          <path d="M202 72 185 94 200 109 211 127" fill="none" stroke="#0369a1" strokeWidth="3" strokeDasharray="5 3" />
          <g fill="#075985" stroke="#fff" strokeWidth="1.5">
            <circle cx="202" cy="72" r="5" /><circle cx="200" cy="109" r="5" /><circle cx="211" cy="127" r="5" />
          </g>
          <g fill="#0f172a" fontSize="12" fontWeight="700" paintOrder="stroke" stroke="#f8fafc" strokeWidth="3">
            <text x="211" y="69">Monterrey</text><text x="209" y="109">Querétaro</text><text x="220" y="128">CDMX</text>
          </g>
        </svg>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-sky-200 bg-white p-2.5 text-xs">
          <MapPin size={17} className="text-sky-700" aria-hidden="true" />
          <strong>Unidad G-108</strong><span>En ruta hacia Querétaro</span>
        </p>
      </div>
    </PreviewWindow>
  );
}

const projects = [
  { name: "EPP Online", type: "ERP", title: "Compras e inventario en una sola pantalla", description: "Un distribuidor de equipo de protección puede registrar la recepción de una orden y actualizar las existencias por sucursal. El equipo de compras ve qué productos necesitan reposición.", Screen: EppScreen },
  { name: "FOR Human Capital", type: "CRM", title: "Ventas y propuestas a la vista", description: "Un equipo de servicios de capital humano puede seguir propuestas y renovaciones por cliente. La dirección ve las ventas cerradas del semestre y cuánto negocio sigue pendiente.", Screen: ForScreen },
  { name: "Express Paquetería Nacional", type: "App móvil", title: "Entregas confirmadas desde el celular", description: "El repartidor consulta su ruta, escanea la guía y guarda el comprobante al entregar el paquete. El equipo de operaciones puede consultar el avance de cada parada.", Screen: ExpressScreen },
  { name: "GASE Transportes", type: "Software a medida", title: "Tráileres localizados en rutas de México", description: "El equipo de tráfico puede ubicar cada unidad en el mapa, consultar su ruta y confirmar hacia dónde se dirige sin llamar al conductor.", Screen: GaseScreen },
];

export function CaseStudiesSection() {
  return (
    <section id="casos" aria-labelledby="casos-titulo" className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24">
      <header className="mb-8 max-w-3xl border-t border-line pt-10">
        <h2 id="casos-titulo" className="text-3xl font-bold tracking-tight sm:text-5xl">Casos de Éxito</h2>
        <p className="mt-3 leading-relaxed text-muted">Cuatro ejemplos de cómo se vería el software en operación. Las pantallas, cifras y descripciones son ilustrativas.</p>
      </header>
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map(({ name, type, title, description, Screen }) => (
          <article key={name} className="flex min-w-0 flex-col gap-4 rounded-2xl border border-line bg-slate-900/40 p-4 sm:p-6">
            <div>
              <p className="text-xs font-semibold text-signal">{type} · {name}</p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
            </div>
            <Screen />
            <Link href="/#diagnostico" className="mt-auto inline-flex w-fit items-center gap-2 rounded-sm text-sm font-semibold text-signal hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal">
              Platicar sobre un proyecto similar <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
