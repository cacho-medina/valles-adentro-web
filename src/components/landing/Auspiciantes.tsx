import type { CSSProperties } from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { auspiciantes } from "@/content/auspiciantes";
import type { Auspiciante } from "@/content/types";
import { cn } from "@/lib/cn";
import { rellenarCinta } from "@/lib/carrusel";

function Logo({ a, oculto }: { a: Auspiciante; oculto: boolean }) {
  const contenido = a.logo ? (
    <Image
      src={a.logo}
      alt={oculto ? "" : a.nombre}
      className="max-h-16 w-auto max-w-[140px] object-contain"
      sizes="140px"
    />
  ) : (
    <span
      className={cn(
        "h-display text-center text-lg leading-tight",
        a.placeholder ? "text-ink/45" : "text-ink",
      )}
    >
      {a.nombre}
    </span>
  );
  const clase = cn(
    "flex h-20 w-44 shrink-0 items-center justify-center rounded-2xl px-4 shadow-[0_14px_30px_-18px_rgba(0,0,0,.8)] transition-transform duration-300 ease-out-soft",
    a.fondo === "oscuro" ? "bg-ink ring-cream/15 ring-1" : "bg-cream",
  );
  return a.url ? (
    <a
      href={a.url}
      target="_blank"
      rel="noopener noreferrer sponsored"
      tabIndex={oculto ? -1 : undefined}
      className={cn(clase, "hover:-translate-y-1 focus-visible:-translate-y-1")}
    >
      {contenido}
    </a>
  ) : (
    <div className={clase}>{contenido}</div>
  );
}

/** Banner de auspiciantes: cinta infinita que se frena al pasar el mouse. */
export function Auspiciantes() {
  if (auspiciantes.length === 0) return null;
  const mitad = rellenarCinta(auspiciantes);
  const cinta = [...mitad, ...mitad];
  const duracion = `${mitad.length * 4}s`;
  return (
    <section
      id="auspiciantes"
      aria-labelledby="auspiciantes-titulo"
      className="bg-plum relative overflow-hidden py-16 sm:py-20"
    >
      <Reveal className="mx-auto mb-10 max-w-[1360px] px-5 text-center sm:px-10">
        <SectionHeading eyebrow="Auspiciantes" id="auspiciantes-titulo" className="items-center">
          Nos acompañan
        </SectionHeading>
      </Reveal>
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] motion-reduce:overflow-x-auto">
          <ul
            className="flex w-max animate-[marquee_var(--duracion)_linear_infinite] gap-4 py-2 pr-4 group-focus-within:[animation-play-state:paused] sm:gap-6 sm:pr-6 pointer-fine:group-hover:[animation-play-state:paused]"
            style={{ "--duracion": duracion } as CSSProperties}
          >
            {cinta.map((a, i) => (
              <li key={i} className="list-none" aria-hidden={i >= auspiciantes.length || undefined}>
                <Logo a={a} oculto={i >= auspiciantes.length} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
