import Image from "next/image";
import { BrushLabel } from "@/components/ui/BrushLabel";
import { Button } from "@/components/ui/Button";
import { torneo } from "@/content/torneo";
import type { FechaId } from "@/content/types";
import { listaDias, rangoDias } from "@/lib/format";
import { unirConY } from "@/lib/inscripcion/respuesta";
import { cn } from "@/lib/cn";
import { EncabezadoPaso, Marca } from "./Opcion";

const ORDEN = torneo.fechas.map((f) => f.id);

function bajada(abiertas: FechaId[]): string {
  if (abiertas.length === ORDEN.length) return "Pueden elegir una, dos o las tres.";
  const meses = unirConY(torneo.fechas.filter((f) => abiertas.includes(f.id)).map((f) => f.mes));
  if (abiertas.length === 0) return "Todavía no hay fechas abiertas para inscribirse.";
  return `Por ahora ${abiertas.length === 1 ? "está abierta" : "están abiertas"} ${meses}. Las fechas se abren de a una, cuando termina la anterior.`;
}

export function PasoFechas({
  fechas,
  abiertas,
  toggle,
  todas,
}: {
  fechas: FechaId[];
  /** Fechas con la inscripción abierta; las demás se ven como "próximamente". */
  abiertas: FechaId[];
  toggle: (id: FechaId, orden: FechaId[]) => void;
  todas: (orden: FechaId[]) => void;
}) {
  const orden = ORDEN.filter((id) => abiertas.includes(id));
  const todasElegidas = orden.length > 0 && fechas.length === orden.length;
  return (
    <section aria-labelledby="paso-1" className="anim-step-in flex flex-col gap-7">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <EncabezadoPaso
          n={1}
          id="paso-1"
          titulo="¿En qué fechas"
          resaltado="juegan?"
          bajada={bajada(abiertas)}
        />
        {orden.length > 1 ? (
          <Button variant="outline" onClick={() => todas(orden)}>
            {todasElegidas ? "Quitar todas" : `Elegir las ${orden.length} fechas`}
          </Button>
        ) : null}
      </div>
      <fieldset className="grid gap-4 md:grid-cols-3 md:gap-5">
        <legend className="sr-only">Fechas del circuito</legend>
        {torneo.fechas.map((f, i) => {
          const on = fechas.includes(f.id);
          const cerrada = !abiertas.includes(f.id);
          return (
            <label
              key={f.id}
              className={cn(
                "group relative block h-[260px] overflow-hidden rounded-[26px] border-[3px] transition-[border-color,box-shadow] duration-300 sm:h-[420px]",
                "has-[:focus-visible]:outline-teal has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3",
                cerrada
                  ? "border-cream/10 cursor-not-allowed"
                  : on
                    ? "border-orange cursor-pointer shadow-[0_24px_60px_-24px_rgba(240,138,36,.8)]"
                    : "border-cream/15 hover:border-cream/40 cursor-pointer",
              )}
            >
              <input
                type="checkbox"
                className="sr-only"
                checked={on}
                disabled={cerrada}
                aria-describedby={cerrada ? `proximamente-${f.id}` : undefined}
                onChange={() => toggle(f.id, orden)}
              />
              <Image
                src={f.foto.src}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                loading="eager"
                fetchPriority={i === 0 ? "high" : "auto"}
                className={cn(
                  "object-cover transition-transform duration-700",
                  cerrada ? "grayscale-[.7]" : "group-hover:scale-105",
                )}
                style={{ objectPosition: f.foto.posicion }}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 transition-[background] duration-400",
                  on
                    ? "bg-[linear-gradient(180deg,rgba(240,138,36,.25)_0%,rgba(36,17,28,.2)_35%,rgba(36,17,28,.95)_100%)]"
                    : "bg-[linear-gradient(180deg,rgba(20,11,16,.45)_0%,rgba(20,11,16,.2)_35%,rgba(20,11,16,.95)_100%)]",
                )}
              />
              <span className="caps bg-ink/65 absolute top-5 left-5 rounded-full px-3 py-2">
                Fecha {f.numero}
              </span>
              {cerrada ? (
                <span
                  id={`proximamente-${f.id}`}
                  className="caps bg-cream text-ink absolute top-5 right-5 rounded-full px-3 py-2"
                >
                  Próximamente
                </span>
              ) : (
                <span aria-hidden="true" className="absolute top-3.5 right-4">
                  <Marca on={on} />
                </span>
              )}
              <span className="absolute inset-x-5 bottom-5 flex flex-col items-start gap-2">
                <BrushLabel rotate={i % 2 ? 1.5 : -2} className="text-2xl sm:text-[28px]">
                  {f.mes}
                </BrushLabel>
                <span className="h-display text-sunset text-[clamp(3.4rem,7vw,4.75rem)] leading-[.85]">
                  {rangoDias(f.dias)}
                </span>
                <span className="text-dust text-sm">{listaDias(f.dias)}</span>
              </span>
            </label>
          );
        })}
      </fieldset>
    </section>
  );
}
