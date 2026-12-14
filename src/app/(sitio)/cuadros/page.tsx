import type { Metadata } from "next";
import { CabeceraTorneo, SaltoCategorias, SinDatos } from "@/components/torneo/Comun";
import { Cuadro } from "@/components/torneo/Cuadro";
import { nombreCategoria } from "@/lib/panel/en-juego";
import { obtenerCuadros } from "@/lib/panel/servidor";

const descripcion = "Zonas, posiciones, llaves y resultados de cada fecha del circuito.";

export const metadata: Metadata = {
  title: "Cuadros y resultados",
  description: descripcion,
  alternates: { canonical: "/cuadros" },
  openGraph: {
    title: "Cuadros y resultados · Valle Adentro",
    description: descripcion,
    url: "/cuadros",
  },
};

export default async function CuadrosPage() {
  const datos = await obtenerCuadros();
  const fechas = (datos?.fechas ?? [])
    .map((f) => ({ ...f, cuadros: datos!.cuadros.filter((c) => c.fechaId === f.id) }))
    .filter((f) => f.cuadros.length > 0)
    // La fecha más reciente primero.
    .reverse();

  return (
    <div className="mx-auto flex max-w-[1360px] flex-col gap-12 px-5 py-14 sm:px-10 sm:py-20">
      <CabeceraTorneo
        eyebrow="Torneo en juego"
        titulo={
          <>
            Cuadros y <span className="text-sunset">resultados</span>
          </>
        }
      >
        Zonas, posiciones y llaves de cada categoría. Se actualiza a medida que se cargan los
        partidos.
      </CabeceraTorneo>

      {fechas.length === 0 ? (
        <SinDatos>
          Los cuadros se publican antes de cada fecha, cuando cierran las inscripciones. Volvé a
          mirar en unos días.
        </SinDatos>
      ) : (
        fechas.map((f) => (
          <section key={f.id} aria-labelledby={`fecha-${f.id}`} className="flex flex-col gap-8">
            <div className="border-cream/10 flex flex-col gap-4 border-b pb-5">
              <h2 id={`fecha-${f.id}`} className="h-display text-[clamp(2rem,5vw,2.75rem)]">
                Fecha {f.numero} · <span className="text-sand">{f.mes}</span>
              </h2>
              <SaltoCategorias
                items={f.cuadros.map((c) => ({
                  id: `${f.id}-${c.categoriaId}`,
                  texto: nombreCategoria(c.rama, c.categoria),
                }))}
              />
            </div>
            {f.cuadros.map((c) => (
              <Cuadro key={c.id} c={c} ancla={`${f.id}-${c.categoriaId}`} />
            ))}
          </section>
        ))
      )}
    </div>
  );
}
