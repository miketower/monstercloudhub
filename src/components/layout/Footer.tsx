import { Cloud } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { legalDocuments } from "@/lib/legal";

const groups = [
  {
    title: "Soluciones",
    links: [
      ["ERPs a Medida", "/#erp"],
      ["CRMs Propios", "/#crm"],
      ["Apps Móviles", "/#apps-moviles"],
      ["Software a Medida", "/#software-a-medida"],
      ["Mantenimiento & Soporte", "/#mantenimiento"],
    ],
  },
  {
    title: "Ingeniería",
    links: [
      ["Metodología Ágil", "/#proceso"],
      ["Stack Tecnológico", "/#stack"],
      ["Arquitectura Cloud", "/#arquitectura-cloud"],
      ["Seguridad & SLAs", "/#seguridad-slas"],
    ],
  },
  {
    title: "Empresa",
    links: [
      ["Acerca de nosotros", "/#quienes-somos"],
      ["Casos de Éxito", "/#casos"],
      ["Contacto", "/#diagnostico"],
    ],
  },
] as const;

const footerLink = "rounded-sm text-muted hover:text-signal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal";

export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 py-12 lg:grid-cols-[1fr_2fr]">
          <div id="quienes-somos">
            <Link href="/" className={`inline-block ${footerLink}`}>
              <Image src="/logo_mch_com.png" alt="Monster Cloud Hub" width={2083} height={934} sizes="144px" className="h-auto w-36" />
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Fábrica de software empresarial y arquitecturas cloud a medida.
            </p>
          </div>
          <nav aria-label="Navegación del pie de página" className="grid gap-6 sm:grid-cols-3">
            {groups.map(({ title, links }) => (
              <div key={title}>
                <h2 className="text-sm font-semibold">{title}</h2>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {links.map(([label, href]) => (
                    <li key={href}><Link href={href} className={footerLink}>{label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 text-xs text-muted">
          <p>© 2026 Monster Cloud Hub. Todos los derechos reservados.</p>
          <nav aria-label="Información legal">
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {legalDocuments.map(({ slug, title }) => (
                <li key={slug}><Link href={`/legal/${slug}`} className={footerLink}>{title}</Link></li>
              ))}
            </ul>
          </nav>
          <p className="inline-flex items-center gap-2 rounded-lg border border-line px-2.5 py-1.5">
            <Cloud size={15} aria-hidden="true" className="shrink-0 text-signal" />
            Infraestructura desplegada bajo estándares cloud de alta disponibilidad.
          </p>
        </div>
      </div>
    </footer>
  );
}
