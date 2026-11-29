"use client";

import { useState } from "react";
import { ArrowUpRight, Boxes, FileSpreadsheet, FolderOpen, LayoutGrid, LockKeyhole, Mail, ShoppingCart, Truck } from "lucide-react";
import Image from "next/image";
import { whatsappUrl } from "@/lib/diagnostic";

const views = [
  {
    label: "Compras",
    icon: ShoppingCart,
    metric: "Órdenes procesadas",
    value: 24,
    detail: "18 aprobadas · 6 en revisión",
    activity: [28, 43, 39, 55, 48, 63, 58, 72, 66, 82, 78, 92],
  },
  {
    label: "Inventario",
    icon: Boxes,
    metric: "Movimientos conciliados",
    value: 128,
    detail: "3 almacenes sincronizados",
    activity: [55, 69, 87, 72, 54, 93, 75, 65, 83, 96, 71, 88],
  },
  {
    label: "Logística",
    icon: Truck,
    metric: "Envíos registrados",
    value: 36,
    detail: "24 entregados · 12 en tránsito",
    activity: [32, 28, 55, 47, 38, 64, 79, 66, 90, 68, 72, 85],
  },
] as const;

const before = [
  { label: "Excel", detail: "Varias versiones", icon: FileSpreadsheet, color: "bg-emerald-400/15 text-emerald-300" },
  { label: "Correos", detail: "Sin responder", icon: Mail, color: "bg-sky-400/15 text-sky-200" },
  { label: "Archivos", detail: "¿Cuál sirve?", icon: FolderOpen, color: "bg-amber-400/15 text-amber-200" },
];

export function OperationsDemo() {
  const [selected, setSelected] = useState(0);
  const view = views[selected]!;
  const points = view.activity.map((value, index) => `${index * 40},${120 - value}`).join(" ");

  return (
    <section id="demo-operativa" aria-labelledby="demo-operativa-titulo" className="relative isolate overflow-hidden border-y border-sky-950 bg-[#091629]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_70%,#0e52665c,transparent_64%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-9 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div>
          <h2 id="demo-operativa-titulo" className="text-4xl leading-[1.04] font-bold tracking-tight text-white sm:text-5xl xl:text-6xl">
            Tu operación,
            <span className="mt-1 block text-cyan-300">en tu propio software</span>
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-300">
            Convertimos hojas de Excel, correos y tareas manuales en una plataforma hecha para tu empresa, con reportes y seguimiento en un solo lugar.
          </p>
          <div className="mt-7 max-w-lg rounded-2xl border border-white/25 bg-white/5 p-2">
            <a href={whatsappUrl} className="flex min-h-13 flex-wrap items-center justify-center gap-2.5 rounded-xl bg-white px-3 py-3 text-center text-sm font-bold text-slate-950 hover:bg-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal">
              <Image src="/whatsapp.svg" alt="" width={20} height={20} className="brightness-0" />
              Cotiza tu software gratis
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <p className="mt-3 text-xs font-medium text-slate-300">El software es tuyo · Sin licencias por usuario</p>
        </div>

        <figure className="min-w-0 rounded-[1.4rem] border border-cyan-200/20 bg-[#0d2534]/90 p-3 shadow-[0_28px_80px_-30px_#0e749099] sm:p-4">
          <figcaption className="sr-only">Comparación de una operación manual con una plataforma a medida</figcaption>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs">
            <span className="font-extrabold tracking-wide text-teal-200 uppercase">Antes</span>
            <span className="text-slate-300">Tu operación manual</span>
          </div>
          <ul className="mt-2 grid gap-1.5 min-[420px]:grid-cols-3 sm:gap-2">
            {before.map(({ label, detail, icon: Icon, color }) => (
              <li key={label} className="flex min-w-0 items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-2">
                <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${color}`}><Icon size={16} aria-hidden="true" /></span>
                <div className="min-w-0 text-xs">
                  <p className="font-bold text-white">{label}</p>
                  <p className="text-slate-300">{detail}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs">
            <span className="font-extrabold tracking-wide text-teal-200 uppercase">Después</span>
            <span className="text-slate-300">Tu propio software</span>
            <span className="ml-auto text-slate-300">Datos de ejemplo</span>
          </div>

          <div className="relative mt-2 min-w-0 sm:pr-16">
            <div className="overflow-hidden rounded-xl border border-slate-300 bg-slate-50 text-slate-800 shadow-lg">
              <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-200/80 px-3 py-2 text-xs">
                <LayoutGrid size={15} className="shrink-0 text-teal-700" aria-hidden="true" />
                <span className="font-bold">Tu software</span>
                <span aria-hidden="true" className="ml-auto hidden items-center gap-1 rounded-md bg-white/80 px-2 py-0.5 text-slate-600 min-[400px]:inline-flex">
                  <LockKeyhole size={12} /> tusoftware.com
                </span>
              </div>
              <div role="group" aria-label="Módulos del ERP" className="grid grid-cols-3 gap-1 bg-[#153147] p-1.5">
                {views.map(({ label, icon: Icon }, index) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={selected === index}
                    onClick={() => setSelected(index)}
                    className="flex min-h-9 min-w-0 flex-col items-center justify-center gap-1 rounded-md px-1 py-1.5 text-xs font-medium text-slate-100 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-teal-200 aria-pressed:bg-teal-200 aria-pressed:text-slate-950 motion-safe:transition-colors xl:flex-row"
                  >
                    <Icon size={15} className="shrink-0" aria-hidden="true" />{label}
                  </button>
                ))}
              </div>
              <div className="p-3">
                <p className="font-bold tracking-tight text-slate-900">Tu equipo, conectado</p>
                <div role="status" aria-atomic="true" className="mt-2 rounded-lg border border-teal-200 bg-teal-50 p-2.5">
                  <p className="text-xs font-semibold text-teal-900">{view.metric}</p>
                  <p className="text-3xl font-extrabold tabular-nums text-teal-950">{view.value}</p>
                  <p className="text-xs text-teal-900">{view.detail}</p>
                </div>
                <div aria-hidden="true" className="mt-2 rounded-lg border border-slate-200 bg-white p-2.5">
                  <p className="text-xs font-bold text-slate-700">Actividad reciente</p>
                  <svg viewBox="0 0 440 120" className="mt-1 h-20 w-full overflow-visible sm:h-24" preserveAspectRatio="none">
                    <polygon points={`0,120 ${points} 440,120`} fill="#ccfbf1" />
                    <polyline points={points} fill="none" stroke="#0f766e" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            </div>

            <div aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 hidden w-28 rounded-[1.5rem] border-[5px] border-slate-300 bg-[#effcf9] p-2 text-teal-950 shadow-xl ring-1 ring-teal-900/20 sm:block">
              <div className="mx-auto mb-2 h-1.5 w-9 rounded-full bg-slate-800" />
              <p className="text-xs font-bold">Reportes</p>
              <p className="mt-1 text-xl font-extrabold tabular-nums">{view.value}</p>
              <div className="mt-3 flex h-16 items-end gap-1 border-b border-teal-200">
                {view.activity.slice(-6).map((height, index) => (
                  <span key={index} style={{ height: `${height}%` }} className="flex-1 rounded-t-sm bg-linear-to-t from-teal-700 to-teal-400 motion-safe:transition-[height] motion-safe:duration-500" />
                ))}
              </div>
              <div className="mx-auto mt-3 h-1 w-8 rounded-full bg-slate-500" />
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
