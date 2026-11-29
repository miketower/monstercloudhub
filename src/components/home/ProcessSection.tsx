const steps = [
  {
    title: "Discovery Técnico & Alcance",
    description:
      "Levantamiento detallado de reglas de negocio, flujos operativos, arquitectura inicial y estimación cerrada.",
  },
  {
    title: "Prototipado & Arquitectura UX/UI",
    description:
      "Modelado de bases de datos, diagramas de flujo y wireframes interactivos validados antes de escribir la primera línea de código.",
  },
  {
    title: "Sprints Ágiles de Desarrollo",
    description:
      "Ciclos de desarrollo de 1 a 2 semanas con demos funcionales y tableros accesibles en tiempo real.",
  },
  {
    title: "QA Riguroso & Auditoría de Seguridad",
    id: "seguridad-slas",
    description:
      "Pruebas unitarias, de integración, de carga y validación de vulnerabilidades previas a la salida.",
  },
  {
    title: "Despliegue en Nube & Soporte",
    description:
      "Puesta en producción con pipelines CI/CD automatizados, capacitación a tu equipo y SLA de mantenimiento continuo.",
  },
];

export function ProcessSection() {
  return (
    <section id="proceso" aria-labelledby="proceso-titulo" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <header className="mb-8 max-w-3xl sm:mb-10">
        <p className="text-sm font-semibold text-signal">Metodología Ágil</p>
        <h2 id="proceso-titulo" className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-5xl">
          De la definición del alcance al despliegue en producción
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted sm:text-lg">
          Un proceso transparente con entregas incrementales cada semana y total visibilidad del avance.
        </p>
      </header>

      <ol role="list" className="relative grid gap-4 lg:grid-cols-5">
        {steps.map(({ title, description, id }, index) => (
          <li key={title} id={id} className="group relative flex min-w-0 gap-4 lg:flex-col">
            <span aria-hidden="true" className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-signal/40 bg-panel font-mono text-sm font-semibold text-signal group-hover:shadow-glow motion-safe:transition-shadow">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span aria-hidden="true" className="absolute top-5 -bottom-4 left-5 w-px bg-linear-to-b from-signal/70 to-violet/60 group-last:hidden lg:right-[-2.25rem] lg:bottom-auto lg:h-px lg:w-auto lg:bg-linear-to-r" />
            <div className="flex-1 rounded-2xl border border-slate-800 bg-slate-900/40 p-4 group-hover:border-signal/50 motion-safe:transition-colors sm:p-5">
              <h3 className="text-base font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
