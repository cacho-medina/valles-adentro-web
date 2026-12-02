import Image from "next/image";
import { BrushLabel } from "@/components/ui/BrushLabel";
import { Button } from "@/components/ui/Button";
import { torneo } from "@/content/torneo";
import type { FechaId } from "@/content/types";
import { listaDias, rangoDias } from "@/lib/format";
import { cn } from "@/lib/cn";
import { EncabezadoPaso, Marca } from "./Opcion";

const ORDEN = torneo.fechas.map((f) => f.id);

export function PasoFechas({
  fechas,
  toggle,
  todas,
}: {
  fechas: FechaId[];
  toggle: (id: FechaId, orden: FechaId[]) => void;
  todas: (orden: FechaId[]) => void;
}) {
  const todasElegidas = fechas.length === ORDEN.length;
  return (
    <section aria-labelledby="paso-1" className="anim-step-in flex flex-col gap-7">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <EncabezadoPaso
          n={1}
          id="paso-1"
          titulo="¿En qué fechas"
          resaltado="juegan?"
          bajada="Pueden elegir una, dos o las tres."
        />
        <Button variant="outline" onClick={() => todas(ORDEN)}>
          {todasElegidas ? "Quitar todas" : `Elegir las ${ORDEN.length} fechas`}
        </Button>
      </div>
      <fieldset className="grid gap-4 md:grid-cols-3 md:gap-5">
        <legend className="sr-only">Fechas del circuito</legend>
        {torneo.fechas.map((f, i) => {
          const on = fechas.includes(f.id);
          return (
            <label
              key={f.id}
              className={cn(
                "group relative block h-[260px] cursor-pointer overflow-hidden rounded-[26px] border-[3px] transition-[border-color,box-shadow] duration-300 sm:h-[420px]",
                "has-[:focus-visible]:outline-teal has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3",
                on
                  ? "border-orange shadow-[0_24px_60px_-24px_rgba(240,138,36,.8)]"
                  : "border-cream/15 hover:border-cream/40",
              )}
            >
              <input
                type="checkbox"
                className="sr-only"
                checked={on}
                onChange={() => toggle(f.id, ORDEN)}
              />
              <Image
                src={f.foto.src}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                loading="eager"
                fetchPriority={i === 0 ? "high" : "auto"}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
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
              <span aria-hidden="true" className="absolute top-3.5 right-4">
                <Marca on={on} />
              </span>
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
