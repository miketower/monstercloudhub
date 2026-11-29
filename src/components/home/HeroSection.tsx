import { ArrowRight, ArrowUpRight, Cloud, CodeXml, Layers3, Workflow } from "lucide-react";
import Link from "next/link";
import { HeroAvatar } from "./HeroAvatar";
import { OperationsDemo } from "./OperationsDemo";

const trustItems = [
  { label: "El software es tuyo", icon: CodeXml },
  { label: "Puede crecer con tu negocio", icon: Cloud },
  { label: "Puedes ver avances cada semana", icon: Workflow },
];

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-titulo" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_35%,#15375266,transparent_52%),radial-gradient(ellipse_at_25%_0%,#36215b40,transparent_48%)]" />
      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 sm:pt-24 lg:pt-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="hero-intro">
            <p className="inline-flex items-center gap-2 rounded-full border border-signal/25 bg-signal/10 px-3 py-1.5 text-sm font-medium text-signal">
              <Layers3 size={16} className="shrink-0" aria-hidden="true" />
              Software hecho para tu empresa
            </p>
            <h1 id="hero-titulo" className="mt-6 max-w-3xl text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl xl:text-7xl">
              Creamos software que{" "}
              <span className="bg-linear-to-r from-signal via-electric to-violet bg-clip-text text-transparent forced-colors:bg-none forced-colors:text-[CanvasText]">
                hace más fácil el trabajo
              </span>{" "}
              en tu empresa
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Reúne tus compras, inventario y ventas en un solo lugar. Creamos sistemas, plataformas web y apps a la medida, sin cobrar licencias por cada persona que los usa.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#diagnostico" className={`inline-flex items-center gap-2 rounded-lg bg-signal px-5 py-3 text-sm font-bold text-canvas shadow-glow hover:bg-ink motion-safe:transition-colors ${focus}`}>
                Platícanos tu proyecto <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/#servicios" className={`inline-flex items-center gap-2 rounded-lg border border-line bg-panel/60 px-5 py-3 text-sm font-semibold text-ink hover:border-signal/50 motion-safe:transition-colors ${focus}`}>
                Ver qué podemos crear <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <HeroAvatar />
        </div>

        <ul aria-label="Compromisos de ingeniería" className="mt-14 grid gap-4 border-t border-line py-6 text-sm font-medium text-muted md:grid-cols-3 lg:mt-20">
          {trustItems.map(({ label, icon: Icon }) => (
            <li key={label} className="flex items-center gap-2.5">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-signal/25 bg-linear-to-br from-signal/20 to-indigo/15 text-signal">
                <Icon size={18} aria-hidden="true" />
              </span>
              {label}
            </li>
          ))}
        </ul>

        <div className="mx-auto max-w-3xl pt-4 sm:pt-8">
          <OperationsDemo />
        </div>
      </div>
    </section>
  );
}
