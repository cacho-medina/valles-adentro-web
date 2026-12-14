import type { CuadroPublico, PartidoPublico } from "@/lib/panel/en-juego";
import { formatearHorario, nombreCategoria } from "@/lib/panel/en-juego";
import { cn } from "@/lib/cn";

const ESTADO = {
  publicado: { texto: "Por jugar", clase: "bg-teal/15 text-teal" },
  en_juego: { texto: "En juego", clase: "bg-orange/15 text-orange" },
  finalizado: { texto: "Terminado", clase: "bg-lime/15 text-lime" },
} as const;

function Detalle({ p }: { p: PartidoPublico }) {
  if (p.resultado) return <span className="text-sand font-bold tabular-nums">{p.resultado}</span>;
  if (!p.horario && !p.cancha) return null;
  return (
    <span className="text-mute">
      {[p.horario ? formatearHorario(p.horario) : null, p.cancha].filter(Boolean).join(" · ")}
    </span>
  );
}

export function Cuadro({ c, ancla }: { c: CuadroPublico; ancla: string }) {
  const estado = ESTADO[c.estado];
  return (
    <article id={ancla} className="flex scroll-mt-24 flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="h-display text-[clamp(1.8rem,4vw,2.4rem)] leading-none">
          {nombreCategoria(c.rama, c.categoria)}
        </h3>
        <span className={cn("rounded-full px-3 py-1 text-xs font-bold uppercase", estado.clase)}>
          {estado.texto}
        </span>
      </div>

      {c.zonas.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {c.zonas.map((z) => (
            <section
              key={z.nombre}
              aria-label={`Zona ${z.nombre}`}
              className="border-cream/10 bg-plum rounded-2xl border p-4"
            >
              <h4 className="caps text-teal mb-3">Zona {z.nombre}</h4>
              <table className="w-full text-sm">
                <thead className="text-mute text-xs">
                  <tr>
                    <th className="pb-1 text-left font-semibold">Pareja</th>
                    <th className="pb-1 font-semibold" title="Partidos ganados">
                      PG
                    </th>
                    <th className="pb-1 font-semibold" title="Diferencia de sets">
                      Sets
                    </th>
                    <th className="pb-1 font-semibold" title="Diferencia de games">
                      Games
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {z.posiciones.map((f, i) => (
                    <tr key={f.pareja} className={cn(i < c.clasifican && "text-lime")}>
                      <td className="py-1 font-semibold">
                        {i + 1}. {f.pareja}
                      </td>
                      <td className="text-center tabular-nums">{f.ganados}</td>
                      <td className="text-center tabular-nums">{f.sets}</td>
                      <td className="text-center tabular-nums">{f.games}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {z.partidos.length ? (
                <ul className="border-cream/10 mt-3 flex flex-col gap-1.5 border-t pt-3 text-[13px]">
                  {z.partidos.map((p) => (
                    <li key={p.id} className="flex flex-wrap justify-between gap-x-3">
                      <span className="text-dust">
                        <span className={cn(p.ganador === 1 && "text-cream font-bold")}>
                          {p.pareja1}
                        </span>{" "}
                        vs{" "}
                        <span className={cn(p.ganador === 2 && "text-cream font-bold")}>
                          {p.pareja2}
                        </span>
                      </span>
                      <Detalle p={p} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      ) : null}

      {c.llave.length ? (
        <section aria-label="Llave" className="flex flex-col gap-3">
          <h4 className="caps text-teal">Llave</h4>
          <div className="-mx-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
            <div className="flex min-w-max gap-4">
              {c.llave.map((r) => (
                <div key={r.ronda} className="flex w-[230px] flex-col justify-around gap-3">
                  <span className="text-mute text-center text-xs font-bold uppercase">
                    {r.texto}
                  </span>
                  {r.partidos.map((p) => (
                    <div
                      key={p.id}
                      className={cn(
                        "border-cream/10 bg-plum rounded-xl border text-[13px]",
                        p.libre && "opacity-60",
                      )}
                    >
                      {[p.pareja1, p.pareja2].map((nombre, i) => (
                        <div
                          key={i}
                          className={cn(
                            "border-cream/10 px-3 py-2 first:border-b",
                            p.ganador === i + 1 ? "text-cream font-bold" : "text-dust",
                          )}
                        >
                          {nombre}
                        </div>
                      ))}
                      {p.resultado || p.horario ? (
                        <div className="border-cream/10 border-t px-3 py-1.5 text-right text-xs">
                          <Detalle p={p} />
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </article>
  );
}
