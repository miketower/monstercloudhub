import { Activity, CircleCheck, CreditCard, FileText, PackageCheck, Users, WifiOff } from "lucide-react";
import type { ReactNode } from "react";

export function PreviewWindow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figure className="min-w-0 self-center overflow-hidden rounded-xl border border-slate-300 bg-slate-50 text-slate-800 shadow-lg shadow-black/20">
      <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-slate-300 bg-slate-200/80 px-3 py-2 text-xs">
        <span className="flex items-center gap-2 font-bold">
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-teal-600" />
          {title}
        </span>
        <span className="text-slate-600">Datos de ejemplo</span>
      </figcaption>
      {children}
    </figure>
  );
}

export function CrmPreview() {
  const stages = [
    { stage: "Contacto nuevo", customer: "Grupo Norte", task: "Enviar presentación", color: "bg-sky-600" },
    { stage: "Propuesta enviada", customer: "Comercial Sol", task: "Dar seguimiento", color: "bg-violet-600" },
    { stage: "Venta cerrada", customer: "Taller Central", task: "Confirmar arranque", color: "bg-teal-600" },
  ];

  return (
    <PreviewWindow title="Seguimiento de ventas">
      <ol className="grid gap-2 p-3">
        {stages.map(({ stage, customer, task, color }) => (
          <li key={stage} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2 rounded-lg border border-slate-200 bg-white p-2.5 text-xs">
            <span aria-hidden="true" className={`mt-1.5 size-2 rounded-full ${color}`} />
            <div>
              <p className="font-bold text-slate-900">{stage}</p>
              <p className="font-medium text-slate-700">{customer}</p>
              <p className="text-slate-600">{task}</p>
            </div>
          </li>
        ))}
      </ol>
    </PreviewWindow>
  );
}

export function MobilePreview() {
  return (
    <PreviewWindow title="App de entregas">
      <div className="bg-linear-to-br from-teal-100 to-sky-100 p-3">
        <div className="mx-auto max-w-64 rounded-[1.65rem] border-4 border-slate-800 bg-white p-3 shadow-md">
          <div aria-hidden="true" className="mx-auto h-1.5 w-12 rounded-full bg-slate-800" />
          <p className="mt-3 text-sm font-bold text-slate-900">Mi ruta de hoy</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-600">
            <WifiOff size={14} aria-hidden="true" /> Sin conexión
          </p>
          <div className="mt-3 flex items-start gap-2 rounded-lg border border-teal-200 bg-teal-50 p-2 text-xs text-teal-900">
            <PackageCheck size={18} aria-hidden="true" className="shrink-0" />
            <div>
              <p className="font-bold">Entrega #1042</p>
              <p>Guardada en el celular</p>
            </div>
          </div>
          <p className="mt-2 text-xs text-slate-600">Se enviará al recuperar la conexión.</p>
        </div>
      </div>
    </PreviewWindow>
  );
}

export function PortalPreview() {
  return (
    <PreviewWindow title="Portal de clientes">
      <div className="grid gap-3 p-3">
        <p className="flex items-center gap-2 rounded-lg bg-[#153147] px-3 py-2 text-xs font-semibold text-white">
          <Users size={16} aria-hidden="true" /> Mi cuenta
        </p>
        <div className="grid gap-2 grid-cols-1">
          <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs">
            <FileText size={18} className="text-sky-700" aria-hidden="true" />
            <p className="mt-1 font-bold">Pedido #284</p>
            <p className="text-slate-600">En preparación</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs">
            <CreditCard size={18} className="text-teal-700" aria-hidden="true" />
            <p className="mt-1 font-bold">Factura #519</p>
            <p className="text-teal-800">Pagada en línea</p>
          </div>
        </div>
      </div>
    </PreviewWindow>
  );
}

export function SupportPreview() {
  return (
    <PreviewWindow title="Panel de soporte">
      <div className="grid gap-2 p-3">
        <p className="flex items-center gap-2 rounded-lg border border-teal-200 bg-teal-50 p-2.5 text-xs font-bold text-teal-900">
          <Activity size={17} className="shrink-0" aria-hidden="true" /> Sistema funcionando
        </p>
        <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white text-xs">
          <li className="flex items-start gap-2 p-2.5">
            <CircleCheck size={16} className="shrink-0 text-teal-700" aria-hidden="true" />
            <span><strong>Acceso al portal</strong> · Falla resuelta</span>
          </li>
          <li className="flex items-start gap-2 p-2.5">
            <CircleCheck size={16} className="shrink-0 text-teal-700" aria-hidden="true" />
            <span><strong>Revisión de seguridad</strong> · Completada</span>
          </li>
        </ul>
      </div>
    </PreviewWindow>
  );
}
