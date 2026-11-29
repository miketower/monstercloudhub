"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { contactEmail, roles, solutions, whatsappUrl } from "@/lib/diagnostic";

type Status = { kind: "idle" | "pending" | "error" | "success"; message: string };

const control = "mt-2 w-full rounded-lg border border-line bg-canvas px-3 py-2.5 text-ink focus-visible:outline-2 focus-visible:outline-signal";
const link = "rounded-sm text-signal underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal";

export function ContactSection() {
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });
  const sending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    if (!data.has("solutions")) {
      setStatus({ kind: "error", message: "Selecciona al menos un tipo de solución." });
      form.querySelector<HTMLInputElement>('[name="solutions"]')?.focus();
      return;
    }

    const body = new URLSearchParams();
    for (const [key, value] of data) {
      if (typeof value === "string") body.append(key, value);
    }

    sending.current = true;
    setStatus({ kind: "pending", message: "Enviando solicitud…" });
    try {
      const response = await fetch("/api/diagnostico", { method: "POST", body });
      const result = (await response.json()) as { message: string };
      setStatus({ kind: response.ok ? "success" : "error", message: result.message });
      if (response.ok) form.reset();
    } catch {
      setStatus({ kind: "error", message: "No pudimos enviar tu solicitud. Intenta nuevamente o contáctanos por correo o WhatsApp." });
    } finally {
      sending.current = false;
    }
  }

  return (
    <section id="diagnostico" aria-labelledby="diagnostico-titulo" className="border-y border-line bg-panel/40">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <header className="mb-8 max-w-3xl">
          <p className="text-sm font-semibold text-signal">Iniciemos la Conversación</p>
          <h2 id="diagnostico-titulo" className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            Platícanos tu desafío operativo o tu próximo proyecto de software
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted sm:text-lg">
            Analizamos tus requerimientos y te entregamos un diagnóstico inicial con propuesta de arquitectura y estimación de tiempos.
          </p>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <form method="post" action="/api/diagnostico" onSubmit={submit} className="rounded-2xl border border-slate-800 bg-panel p-5 sm:p-7">
            <fieldset disabled={status.kind === "pending"} className="grid min-w-0 gap-5 sm:grid-cols-2">
              <legend className="sr-only">Datos para el diagnóstico técnico</legend>
              <label className="text-sm font-medium">
                Nombre y Apellido
                <input name="name" autoComplete="name" required maxLength={120} className={control} />
              </label>
              <label className="text-sm font-medium">
                Correo electrónico corporativo
                <input name="email" type="email" autoComplete="email" required maxLength={254} className={control} />
              </label>
              <label className="text-sm font-medium">
                Empresa
                <input name="company" autoComplete="organization" required maxLength={160} className={control} />
              </label>
              <label className="text-sm font-medium">
                Cargo / Rol
                <select name="role" defaultValue="" required className={control}>
                  <option value="" disabled>Selecciona tu cargo</option>
                  {roles.map((role) => <option key={role}>{role}</option>)}
                </select>
              </label>
              <fieldset className="min-w-0 sm:col-span-2">
                <legend className="text-sm font-medium">Tipo de solución requerida</legend>
                <p className="mt-1 text-xs text-muted">Selecciona una o más opciones.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {solutions.map((solution) => (
                    <label key={solution} className="relative">
                      <input type="checkbox" name="solutions" value={solution} className="peer sr-only" />
                      <span className="inline-block cursor-pointer rounded-full border border-line bg-canvas/60 px-3 py-2 text-sm text-muted peer-checked:border-signal peer-checked:bg-signal/10 peer-checked:text-signal peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal">
                        {solution}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="text-sm font-medium sm:col-span-2">
                Detalle del reto o alcance estimado
                <textarea name="details" rows={5} required minLength={20} maxLength={3000} className={control} />
              </label>
              <div className="sm:col-span-2">
                <p className="mb-4 text-sm text-muted">Consulta el <a href="/legal/privacidad" className={link}>Aviso de Privacidad</a> antes de enviar.</p>
                <button type="submit" className="inline-flex items-center gap-2 rounded-lg bg-signal px-5 py-3 text-sm font-bold text-canvas hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal disabled:opacity-60">
                  {status.kind === "pending" ? "Enviando solicitud…" : "Solicitar Diagnóstico Técnico"}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </div>
            </fieldset>
            <p role="status" className={`text-sm ${status.message ? "mt-4" : "sr-only"} ${status.kind === "error" ? "text-rose-300" : "text-signal"}`}>
              {status.message}
            </p>
          </form>

          <aside className="rounded-2xl border border-slate-800 bg-panel p-5 sm:p-7">
            <h3 className="text-xl font-semibold">Acceso Directo con Ingeniería</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-center gap-3"><MessageCircle size={18} aria-hidden="true" className="shrink-0 text-signal" /><a href={whatsappUrl} className={link}>WhatsApp +52 811 060 1127</a></li>
              <li className="flex items-center gap-3"><Mail size={18} aria-hidden="true" className="shrink-0 text-signal" /><a href={`mailto:${contactEmail}`} className={`break-all ${link}`}>{contactEmail}</a></li>
            </ul>
            <div className="mt-6 flex gap-3 rounded-xl border border-signal/20 bg-signal/5 p-4">
              <ShieldCheck size={20} aria-hidden="true" className="shrink-0 text-signal" />
              <p className="text-sm leading-relaxed text-muted">Firmamos acuerdo de confidencialidad (NDA) antes de revisar tus procesos si tu empresa lo requiere.</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
