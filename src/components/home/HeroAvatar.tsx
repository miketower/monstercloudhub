import { Cloud, CodeXml, Database, Zap } from "lucide-react";
import Image from "next/image";

const accents = [
  { icon: Cloud, position: "top-[14%] left-0", color: "border-cyan-400/35 bg-cyan-950/90 text-cyan-200 shadow-cyan-500/25", delay: "float-accent" },
  { icon: CodeXml, position: "top-[28%] right-0", color: "border-violet-400/35 bg-violet-950/90 text-violet-200 shadow-violet-500/25", delay: "float-accent [animation-delay:180ms]" },
  { icon: Database, position: "bottom-[20%] left-[2%]", color: "border-blue-400/35 bg-blue-950/90 text-blue-200 shadow-blue-500/25", delay: "float-accent [animation-delay:320ms]" },
  { icon: Zap, position: "right-[3%] bottom-[11%]", color: "border-fuchsia-400/35 bg-fuchsia-950/90 text-fuchsia-200 shadow-fuchsia-500/25", delay: "float-accent [animation-delay:500ms]" },
];

export function HeroAvatar() {
  return (
    <figure className="hero-intro hero-demo avatar-motion relative isolate mx-auto w-full max-w-[440px] px-6 py-4 sm:px-9">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 rounded-[40%] bg-linear-to-tr from-cyan-500/30 to-violet-500/35 blur-3xl" />
      <div className="aspect-square overflow-hidden rounded-[2rem] border border-signal/30 bg-panel shadow-[0_24px_90px_-36px_#67e8f980]">
        <Image
          src="/mch-avatar.webp"
          alt="Avatar de Monster Cloud Hub con una taza y una camiseta de la marca"
          width={1080}
          height={1080}
          sizes="(min-width: 640px) 368px, calc(100vw - 88px)"
          preload
          className="size-full object-cover"
        />
      </div>
      {accents.map(({ icon: Icon, position, color, delay }) => (
        <span key={position} aria-hidden="true" className={`pointer-events-none absolute grid size-11 place-items-center rounded-2xl border shadow-xl sm:size-14 ${position} ${color} ${delay}`}>
          <Icon size={24} strokeWidth={2.25} />
        </span>
      ))}
      <figcaption className="mt-3 text-center motion-reduce:hidden">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-xs text-muted">
          <input type="checkbox" className="motion-pause size-3.5 accent-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal" />
          Pausar animación
        </label>
      </figcaption>
    </figure>
  );
}
