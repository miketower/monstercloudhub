import { ArrowUpRight, Braces, Database, PanelsTopLeft, Smartphone } from "lucide-react";

const layers = [
  {
    title: "Frontend & Interfaces",
    icon: PanelsTopLeft,
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vue"],
  },
  {
    title: "Backend & Microservicios",
    icon: Braces,
    technologies: ["Node.js", "NestJS", "Python (FastAPI/Django)", "Go"],
  },
  {
    title: "Móvil",
    icon: Smartphone,
    technologies: ["Flutter", "React Native", "iOS (Swift)", "Android (Kotlin)"],
  },
  {
    title: "Bases de Datos & Cloud",
    id: "arquitectura-cloud",
    icon: Database,
    technologies: ["PostgreSQL", "Redis", "MongoDB", "AWS", "Google Cloud", "Docker", "Kubernetes"],
  },
];

export function TechStackSection() {
  return (
    <section id="stack" aria-labelledby="stack-titulo" className="border-y border-line bg-panel/40">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <header className="mb-8 max-w-3xl sm:mb-10">
          <p className="text-sm font-semibold text-signal">Arquitectura &amp; Tecnologías</p>
          <h2 id="stack-titulo" className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            Ingeniería moderna sobre estándares probados de la industria
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted sm:text-lg">
            Seleccionamos la tecnología adecuada para garantizar alta disponibilidad, velocidad y cero deuda técnica innecesaria.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {layers.map(({ title, id, icon: Icon, technologies }) => (
            <div key={title} id={id} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
              <span className="grid size-12 place-items-center rounded-xl border border-violet/30 bg-linear-to-br from-violet/25 to-electric/15 text-violet shadow-[0_0_20px_-8px_#a78bfa80]">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold tracking-tight">{title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {technologies.map((technology) => (
                  <li key={technology} className="rounded-md border border-line bg-canvas/60 px-2.5 py-1 text-sm leading-relaxed text-muted">
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-6 flex items-start gap-2.5 text-sm font-medium text-muted">
          <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-signal" />
          Arquitecturas preparadas para crecer sin reescribir código.
        </p>
      </div>
    </section>
  );
}
