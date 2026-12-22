import Image from "next/image";
import Link from "next/link";
import { BrushLabel } from "@/components/ui/BrushLabel";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RUTA_INSCRIPCION } from "@/content/navegacion";
import { torneo } from "@/content/torneo";
import type { FechaId } from "@/content/types";
import { cn } from "@/lib/cn";
import { rangoDias } from "@/lib/format";

const ROT = [-2, 1.5, -1.5];

const CLASE_TARJETA =
  "group border-orange/25 ease-out-soft relative block h-[460px] overflow-hidden rounded-[28px] border sm:h-[600px]";

export function Fechas({
  abiertas = torneo.fechas.filter((f) => f.inscripcionAbierta).map((f) => f.id),
}: {
  /** Fechas con la inscripción abierta: las demás no llevan al formulario. */
  abiertas?: FechaId[];
}) {
  return (
    <section id="fechas" className="bg-plum px-5 py-20 sm:px-10 sm:pt-28 sm:pb-32">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-10 sm:gap-12">
        <Reveal className="flex flex-wrap items-end gap-x-7 gap-y-4">
          <SectionHeading eyebrow="Calendario">
            3 torneos, <span className="text-orange">1 temporada</span>
          </SectionHeading>
          <span
            aria-hidden="true"
            className="mb-3 hidden h-0.5 flex-1 bg-[linear-gradient(90deg,rgba(240,138,36,.6),rgba(240,138,36,0))] sm:block"
          />
          <BrushLabel tone="orange" rotate={2} className="text-xl sm:text-[22px]">
            {torneo.temporada}
          </BrushLabel>
        </Reveal>

        <ul className="grid gap-5 md:grid-cols-3">
          {torneo.fechas.map((f, i) => (
            <Reveal as="li" key={f.id} stagger={i as 0 | 1 | 2}>
              {abiertas.includes(f.id) ? (
                <Link
                  href={`${RUTA_INSCRIPCION}?fecha=${f.id}`}
                  className={cn(
                    CLASE_TARJETA,
                    "transition-transform duration-500 hover:-translate-y-2.5",
                  )}
                >
                  <Tarjeta f={f} i={i} etiqueta="Inscribirme ↗" />
                </Link>
              ) : (
                <div className={CLASE_TARJETA}>
                  <Tarjeta f={f} i={i} etiqueta="Próximamente" cerrada />
                </div>
              )}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Tarjeta({
  f,
  i,
  etiqueta,
  cerrada = false,
}: {
  f: (typeof torneo.fechas)[number];
  i: number;
  etiqueta: string;
  cerrada?: boolean;
}) {
  return (
    <>
      <Image
        src={f.foto.src}
        alt={f.foto.alt}
        fill
        sizes="(min-width: 768px) 33vw, 100vw"
        className={cn(
          "ease-out-soft object-cover transition-transform duration-[1.2s]",
          cerrada ? "opacity-60 grayscale-[.6]" : "group-hover:scale-[1.08]",
        )}
        style={{ objectPosition: f.foto.posicion }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(36,17,28,.3)_0%,rgba(36,17,28,0)_32%,rgba(36,17,28,.94)_100%)]"
      />
      <span className="absolute inset-x-6 top-6 flex items-center justify-between">
        <span className="caps bg-ink/65 rounded-full px-3 py-2">Fecha {f.numero}</span>
        <span
          className={cn(
            "caps",
            cerrada ? "bg-cream text-ink rounded-full px-3 py-2" : "text-sand hidden lg:inline",
          )}
        >
          {etiqueta}
        </span>
      </span>
      <span className="absolute inset-x-6 bottom-7 flex flex-col items-start gap-2.5">
        <BrushLabel rotate={ROT[i]} className="text-[28px] sm:text-3xl">
          {f.mes}
        </BrushLabel>
        <span className="h-display text-sunset text-[clamp(3.5rem,6.2vw,5.75rem)] leading-[.85]">
          {rangoDias(f.dias)}
        </span>
        <span className="text-dust text-sm">{f.nota}</span>
      </span>
    </>
  );
}
