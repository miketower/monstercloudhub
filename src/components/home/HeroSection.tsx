import { ArrowRight, ArrowUpRight, Cloud, CodeXml, Layers3, Radio, Workflow } from "lucide-react";
import Link from "next/link";

const trustItems = [
  { label: "100% Código Propietario", icon: CodeXml },
  { label: "Arquitectura Escalable en Nube", icon: Cloud },
  { label: "Metodología Ágil & Sprints Semanales", icon: Workflow },
];

const activity = [30, 42, 35, 44, 38, 55, 45, 63, 52, 58, 74, 65, 79, 71, 88, 77, 94, 85, 100, 91];
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-titulo" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_35%,#15375266,transparent_52%),radial-gradient(ellipse_at_25%_0%,#36215b40,transparent_48%)]" />
      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 sm:pt-24 lg:pt-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-signal/25 bg-signal/10 px-3 py-1.5 text-sm font-medium text-signal">
              <Layers3 size={16} className="shrink-0" aria-hidden="true" />
              Ingeniería de Software &amp; Arquitectura Cloud
            </p>
            <h1 id="hero-titulo" className="mt-6 max-w-3xl text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl xl:text-7xl">
              Desarrollamos el software que{" "}
              <span className="bg-linear-to-r from-signal via-electric to-violet bg-clip-text text-transparent forced-colors:bg-none forced-colors:text-[CanvasText]">
                escala la operación
              </span>{" "}
              de tu empresa
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Diseñamos ERPs y CRMs a la medida, aplicaciones móviles de alto rendimiento y plataformas cloud propietarias.
              Sin licencias restrictivas por usuario.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#diagnostico" className={`inline-flex items-center gap-2 rounded-lg bg-signal px-5 py-3 text-sm font-bold text-canvas shadow-glow hover:bg-ink ${focus}`}>
                Platícanos tu proyecto <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/#stack" className={`inline-flex items-center gap-2 rounded-lg border border-line bg-panel/60 px-5 py-3 text-sm font-semibold text-ink hover:border-signal/50 ${focus}`}>
                Ver capacidades y stack <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <figure className="min-w-0 overflow-hidden rounded-2xl border border-line bg-panel/90 shadow-[0_24px_80px_-36px_#60a5fa80]">
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-4">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                <Radio size={17} className="text-signal" aria-hidden="true" />
                Panel de operaciones
              </span>
              <span className="rounded-full border border-violet/35 bg-violet/10 px-2.5 py-1 text-xs font-medium text-violet">Demostración</span>
            </figcaption>
            <div className="p-4 sm:p-5">
              <dl className="grid gap-2 min-[420px]:grid-cols-3">
                <div className="rounded-lg border border-line bg-canvas/60 p-3">
                  <dt className="text-xs text-muted">Sistema</dt>
                  <dd className="mt-1 text-sm font-semibold">ERP Central</dd>
                </div>
                <div className="rounded-lg border border-line bg-canvas/60 p-3">
                  <dt className="text-xs text-muted">Estado</dt>
                  <dd className="mt-1 text-sm font-semibold text-emerald-300">En Producción</dd>
                </div>
                <div className="rounded-lg border border-line bg-canvas/60 p-3">
                  <dt className="text-xs text-muted">Latencia</dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-signal">&lt;50ms</dd>
                </div>
              </dl>
              <div aria-hidden="true" className="mt-4 rounded-xl border border-line bg-canvas/60 p-4">
                <p className="text-xs font-medium text-muted">Actividad del sistema</p>
                <div className="mt-4 flex h-28 items-end gap-1 border-b border-line bg-[repeating-linear-gradient(to_top,transparent_0_27px,#26314570_27px_28px)] sm:gap-2">
                  {activity.map((height) => (
                    <span key={height} style={{ height: `${height}%` }} className="flex-1 rounded-t-sm bg-linear-to-t from-indigo/30 to-signal/85" />
                  ))}
                </div>
              </div>
            </div>
          </figure>
        </div>

        <ul aria-label="Compromisos de ingeniería" className="mt-14 grid gap-4 border-t border-line py-6 text-sm font-medium text-muted md:grid-cols-3 lg:mt-20">
          {trustItems.map(({ label, icon: Icon }) => (
            <li key={label} className="flex items-center gap-2.5">
              <Icon size={18} aria-hidden="true" className="shrink-0 text-signal" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
