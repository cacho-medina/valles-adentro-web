import { useEffect, useRef } from "react";
import { Racket } from "@/components/icons";
import { torneo } from "@/content/torneo";
import type { FechaId, Rama } from "@/content/types";
import { claveCupo } from "@/lib/panel/estado";
import { cn } from "@/lib/cn";
import { EncabezadoPaso, Marca } from "./Opcion";

export function PasoCategoria({
  rama,
  nivel,
  fechas = [],
  llenos = [],
  elegirRama,
  elegirNivel,
}: {
  rama: Rama | null;
  nivel: string | null;
  /** Fechas elegidas en el paso 1, para avisar si alguna no tiene cupo. */
  fechas?: FechaId[];
  llenos?: string[];
  elegirRama: (r: Rama) => void;
  elegirNivel: (n: string) => void;
}) {
  const categoria = torneo.categorias.find((c) => c.rama === rama);
  const damas = rama === "damas";
  const niveles = useRef<HTMLDivElement>(null);
  const llevarANiveles = useRef(false);

  // Al elegir la rama, los niveles aparecen abajo: en celular quedaban fuera de pantalla.
  useEffect(() => {
    if (!llevarANiveles.current || !niveles.current) return;
    llevarANiveles.current = false;
    const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    niveles.current.scrollIntoView({ behavior: suave ? "smooth" : "auto", block: "nearest" });
  }, [rama]);
  return (
    <section aria-labelledby="paso-2" className="anim-step-in flex flex-col gap-7">
      <EncabezadoPaso n={2} id="paso-2" titulo="Elegí tu" resaltado="categoría" />

      <div role="group" aria-label="Rama" className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        {torneo.categorias.map((c) => {
          const on = rama === c.rama;
          const teal = c.rama === "damas";
          return (
            <button
              key={c.rama}
              type="button"
              aria-pressed={on}
              onClick={() => {
                llevarANiveles.current = true;
                elegirRama(c.rama);
              }}
              className={cn(
                "relative flex h-[180px] items-start justify-between overflow-hidden rounded-[28px] border-[3px] p-6 text-left transition-[border-color,box-shadow,background] duration-300 sm:h-[300px] sm:p-7",
                on
                  ? teal
                    ? "border-teal bg-[linear-gradient(160deg,rgba(43,179,192,.28)_0%,#24111C_70%)] shadow-[0_24px_60px_-24px_#2BB3C0]"
                    : "border-orange bg-[linear-gradient(160deg,rgba(240,138,36,.28)_0%,#24111C_70%)] shadow-[0_24px_60px_-24px_#F08A24]"
                  : "border-cream/15 bg-plum hover:border-cream/40",
              )}
            >
              <Racket
                aria-hidden="true"
                className={cn(
                  "ease-out-soft absolute -right-6 -bottom-8 size-44 transition-transform duration-700 sm:size-60",
                  teal ? "text-teal/30" : "text-orange/30",
                  on ? "rotate-12" : "-rotate-6",
                )}
              />
              <span className="relative flex max-w-[65%] flex-col gap-2.5">
                <span className={cn("caps", teal ? "text-teal" : "text-sand")}>Rama</span>
                <span className="h-display text-[clamp(2.3rem,5vw,2.9rem)] leading-[.95]">
                  {c.nombre}
                </span>
                <span className="text-dust text-sm">
                  {c.niveles.map((n) => n.etiqueta).join(" · ")}
                </span>
              </span>
              <span aria-hidden="true" className="relative">
                <Marca on={on} color={teal ? "teal" : "orange"} />
              </span>
            </button>
          );
        })}
      </div>

      {categoria && (
        <div
          key={categoria.rama}
          ref={niveles}
          className="anim-step-in flex scroll-mt-24 scroll-mb-40 flex-col gap-4"
        >
          <span className="h-display text-xl">
            Nivel <span className={damas ? "text-teal" : "text-orange"}>{categoria.nombre}</span>
          </span>
          <div
            role="group"
            aria-label={`Nivel ${categoria.nombre}`}
            className="grid gap-3 sm:grid-cols-2 md:grid-cols-4 md:gap-4"
          >
            {categoria.niveles.map((n) => {
              const on = nivel === n.id;
              const sinCupo = torneo.fechas
                .filter(
                  (f) =>
                    fechas.includes(f.id) && llenos.includes(claveCupo(f.id, categoria.rama, n.id)),
                )
                .map((f) => f.mes);
              return (
                <button
                  key={n.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => elegirNivel(n.id)}
                  className={cn(
                    "flex items-center justify-between gap-4 rounded-[22px] border-[3px] px-5 py-4 text-left transition-[border-color,background] duration-300 md:flex-col-reverse md:items-start md:p-5",
                    on
                      ? damas
                        ? "border-teal bg-teal/14"
                        : "border-orange bg-orange/14"
                      : "border-cream/15 bg-plum hover:border-cream/40",
                  )}
                >
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="h-display text-[clamp(1.6rem,2.4vw,2.25rem)] leading-none">
                      {n.etiqueta}
                    </span>
                    <span className="text-dust text-[13px]">{n.descripcion}</span>
                    {sinCupo.length > 0 && (
                      <span className="mt-1 text-[12px] font-bold text-[#FF9C6E]">
                        Cupo lleno en {sinCupo.join(", ")}: lista de espera
                      </span>
                    )}
                  </span>
                  <span aria-hidden="true" className="shrink-0 md:self-end">
                    <Marca on={on} color={damas ? "teal" : "orange"} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
