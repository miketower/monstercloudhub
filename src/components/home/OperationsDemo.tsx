"use client";

import { useState } from "react";
import { Boxes, Radio, ShoppingCart, Truck } from "lucide-react";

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

export function OperationsDemo() {
  const [selected, setSelected] = useState(0);
  const view = views[selected]!;

  return (
    <figure className="min-w-0 overflow-hidden rounded-2xl border border-signal/20 bg-panel/95 shadow-[0_24px_80px_-36px_#60a5fa80]">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-4 sm:px-5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Radio size={17} className="text-signal" aria-hidden="true" />
          Panel de operaciones
        </span>
        <span className="rounded-full border border-violet/35 bg-violet/10 px-2.5 py-1 text-xs font-medium text-violet">
          Demostración
        </span>
      </figcaption>

      <div className="p-4 sm:p-5">
        <div role="group" aria-label="Módulos del ERP" className="grid grid-cols-3 gap-1 rounded-xl border border-line bg-canvas/60 p-1">
          {views.map(({ label, icon: Icon }, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
              className="flex min-h-11 min-w-0 flex-col items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-xs font-medium text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-signal aria-pressed:bg-signal/10 aria-pressed:text-signal motion-safe:transition-colors sm:flex-row sm:gap-1.5"
            >
              <Icon size={15} className="shrink-0" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-line bg-canvas/60 p-4">
          <div role="status" aria-atomic="true" className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-muted">{view.metric}</p>
              <p className="mt-1 font-mono text-3xl font-semibold tabular-nums text-ink">{view.value}</p>
            </div>
            <p className="text-xs text-signal">{view.detail}</p>
          </div>
          <div aria-hidden="true" className="mt-4 grid h-24 grid-cols-12 items-end gap-1.5 border-b border-line bg-[repeating-linear-gradient(to_top,transparent_0_23px,#26314570_23px_24px)]">
            {view.activity.map((height, index) => (
              <span
                key={index}
                style={{ height: `${height}%` }}
                className="rounded-t-sm bg-linear-to-t from-violet/25 to-signal/90 motion-safe:transition-[height] motion-safe:duration-500 motion-safe:ease-out"
              />
            ))}
          </div>
        </div>

        <dl className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted">
          <div className="flex items-center gap-1.5">
            <dt>Sistema:</dt><dd className="text-ink">ERP Central</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt>Estado:</dt><dd className="text-emerald-300">En Producción</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt>Latencia:</dt><dd className="font-mono text-signal">&lt;50ms</dd>
          </div>
        </dl>
      </div>
    </figure>
  );
}
