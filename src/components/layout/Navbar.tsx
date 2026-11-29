"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import monsterIcon from "@/app/icon.svg";

const solutions = [
  { label: "ERP", href: "/#erp" },
  { label: "CRM", href: "/#crm" },
  { label: "Apps Móviles", href: "/#apps-moviles" },
  { label: "Software a Medida", href: "/#software-a-medida" },
];

const links = [
  { label: "Metodología", href: "/#proceso" },
  { label: "Stack", href: "/#stack" },
  { label: "Mantenimiento & Soporte", href: "/#mantenimiento" },
];

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal";
const navLink = `block rounded-md px-2 py-2.5 text-sm font-medium text-muted hover:text-ink ${focus}`;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const solutionsMenu = useRef<HTMLDetailsElement>(null);
  const solutionsToggle = useRef<HTMLElement>(null);

  function closeMenus() {
    setOpen(false);
    if (solutionsMenu.current) solutionsMenu.current.open = false;
  }

  return (
    <header
      className="sticky top-0 z-40 border-b border-slate-800/60 bg-canvas/80 backdrop-blur-md"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (solutionsMenu.current?.open) {
          solutionsMenu.current.open = false;
          solutionsToggle.current?.focus();
        } else if (open) {
          closeMenus();
          toggle.current?.focus();
        }
      }}
    >
      <nav aria-label="Navegación principal" onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenus();
      }} className="relative mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" onClick={closeMenus} className={`inline-flex shrink-0 items-center gap-3 rounded-md font-bold tracking-tight ${focus}`}>
          <Image src={monsterIcon} alt="" width={36} height={36} className="size-9 shrink-0" />
          <span className="leading-tight">
            <span className="block text-[#00b6d5]">Monster</span>
            <span className="text-muted">Cloud <span className="text-[#00b6d5]">Hub</span></span>
          </span>
        </Link>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="navegacion"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => open ? closeMenus() : setOpen(true)}
          className={`rounded-lg border border-line p-2.5 xl:hidden ${focus}`}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <div id="navegacion" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] flex-col gap-4 overflow-y-auto border-b border-line bg-panel p-5 xl:static xl:flex xl:max-h-none xl:flex-1 xl:flex-row xl:items-center xl:justify-between xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0`}>
          <ul className="flex flex-col gap-1 xl:mx-auto xl:flex-row xl:items-center xl:gap-2">
            <li>
              <details ref={solutionsMenu} className="group relative">
                <summary ref={solutionsToggle} className={`flex cursor-pointer list-none items-center gap-2 [&::-webkit-details-marker]:hidden ${navLink}`}>
                  Soluciones
                  <ChevronDown size={15} aria-hidden="true" className="group-open:rotate-180" />
                </summary>
                <ul className="ml-2 border-l border-line pl-2 xl:absolute xl:top-full xl:left-0 xl:ml-0 xl:w-52 xl:rounded-xl xl:border xl:bg-panel xl:p-2 xl:shadow-xl">
                  {solutions.map(({ label, href }) => (
                    <li key={href}><Link href={href} onClick={closeMenus} className={navLink}>{label}</Link></li>
                  ))}
                </ul>
              </details>
            </li>
            {links.map(({ label, href }) => (
              <li key={href}><Link href={href} onClick={closeMenus} className={navLink}>{label}</Link></li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <Link href="/#casos" onClick={closeMenus} className={navLink}>Casos de éxito</Link>
            <Link href="/#diagnostico" onClick={closeMenus} className={`inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-signal to-electric px-4 py-2.5 text-sm font-bold text-canvas shadow-glow hover:from-white hover:to-signal ${focus}`}>
              Agendar Diagnóstico
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
