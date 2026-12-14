import type { Metadata } from "next";
import { CabeceraTorneo, SaltoCategorias, SinDatos } from "@/components/torneo/Comun";
import { INSTANCIA_CORTA, nombreCategoria } from "@/lib/panel/en-juego";
import { obtenerRanking } from "@/lib/panel/servidor";
import { cn } from "@/lib/cn";

const descripcion = "Ranking del circuito por categoría: los puntos de cada jugador en cada fecha.";

export const metadata: Metadata = {
  title: "Ranking",
  description: descripcion,
  alternates: { canonical: "/ranking" },
  openGraph: { title: "Ranking · Valle Adentro", description: descripcion, url: "/ranking" },
};

export default async function RankingPage() {
  const datos = await obtenerRanking();
  const categorias = datos?.categorias ?? [];
  const fechas = datos?.fechas ?? [];

  return (
    <div className="mx-auto flex max-w-[1360px] flex-col gap-12 px-5 py-14 sm:px-10 sm:py-20">
      <CabeceraTorneo
        eyebrow="Circuito"
        titulo={
          <>
            Ranking del <span className="text-sunset">circuito</span>
          </>
        }
      >
        Cada jugador suma los puntos de la instancia a la que llegó su pareja en cada fecha.
      </CabeceraTorneo>

      {categorias.length === 0 ? (
        <SinDatos>
          El ranking arranca con la primera fecha: los puntos se cargan cuando se juega cada final.
        </SinDatos>
      ) : (
        <>
          <SaltoCategorias
            items={categorias.map((c) => ({
              id: c.categoriaId,
              texto: nombreCategoria(c.rama, c.categoria),
            }))}
          />
          {categorias.map((c) => (
            <section
              key={c.categoriaId}
              id={c.categoriaId}
              aria-labelledby={`t-${c.categoriaId}`}
              className="flex scroll-mt-24 flex-col gap-4"
            >
              <h2
                id={`t-${c.categoriaId}`}
                className="h-display text-[clamp(1.8rem,4vw,2.4rem)] leading-none"
              >
                {nombreCategoria(c.rama, c.categoria)}
              </h2>
              <div className="border-cream/10 bg-plum overflow-x-auto rounded-2xl border">
                <table className="w-full min-w-[480px] text-sm">
                  <thead className="text-mute text-xs uppercase">
                    <tr className="border-cream/10 border-b">
                      <th className="px-4 py-3 text-left font-semibold">#</th>
                      <th className="px-4 py-3 text-left font-semibold">Jugador</th>
                      {fechas.map((f) => (
                        <th key={f.id} className="px-3 py-3 font-semibold">
                          {f.mes}
                        </th>
                      ))}
                      <th className="px-4 py-3 font-semibold">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-cream/10 divide-y">
                    {c.jugadores.map((j) => (
                      <tr key={`${j.posicion}-${j.nombre}`}>
                        <td
                          className={cn(
                            "px-4 py-2.5 font-bold tabular-nums",
                            j.posicion <= 3 ? "text-sand" : "text-mute",
                          )}
                        >
                          {j.posicion}
                        </td>
                        <td className="px-4 py-2.5 font-semibold">{j.nombre}</td>
                        {fechas.map((f) => {
                          const p = j.porFecha[f.id];
                          return (
                            <td key={f.id} className="px-3 py-2.5 text-center tabular-nums">
                              {p ? (
                                <>
                                  {p.puntos}
                                  <span className="text-mute block text-[11px]">
                                    {INSTANCIA_CORTA[p.instancia]}
                                  </span>
                                </>
                              ) : (
                                <span className="text-cream/30">–</span>
                              )}
                            </td>
                          );
                        })}
                        <td className="text-orange px-4 py-2.5 text-center font-extrabold tabular-nums">
                          {j.total}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </>
      )}
    </div>
  );
}
