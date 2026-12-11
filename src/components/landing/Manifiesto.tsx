import { Reveal } from "@/components/ui/Reveal";
import { PadelBall } from "@/components/ui/PadelBall";

const PILARES = [
  {
    titulo: "Deporte.",
    texto: "Caballeros y damas, de principiantes a 5ta. Cada pareja compite en su nivel.",
    borde: "border-t-cream",
    color: "text-bone",
  },
  {
    titulo: "Comunidad.",
    texto: "Un circuito hecho por y para la gente del valle.",
    borde: "border-t-orange",
    color: "text-sunset",
  },
  {
    titulo: "Encuentro.",
    texto: "Atardeceres calchaquíes entre partido y partido.",
    borde: "border-t-teal",
    color: "text-teal",
  },
] as const;

export function Manifiesto() {
  return (
    <section id="circuito" className="bg-ink relative px-5 py-20 sm:px-10 sm:py-32">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-14 sm:gap-[70px]">
        <Reveal className="flex flex-wrap items-end justify-between gap-8">
          <p className="max-w-[820px] text-2xl leading-snug font-bold sm:text-4xl sm:leading-tight">
            Valle Adentro es el circuito de pádel de verano de Santa María:{" "}
            <span className="text-orange">tres fechas que forman una sola temporada</span>, para
            jugar y encontrarnos.
          </p>
          <PadelBall className="hidden size-20 animate-[spin_12s_linear_infinite] sm:block" />
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
          {PILARES.map((p, i) => (
            <Reveal
              key={p.titulo}
              stagger={i as 0 | 1 | 2}
              className={`bg-plum/70 flex flex-col items-center gap-3.5 rounded-[28px] border border-t-[3px] border-cream/10 px-6 py-10 text-center [container-type:inline-size] sm:px-8 sm:py-12 ${p.borde}`}
            >
              {/* Tamaño atado al ancho de la card: la palabra más larga nunca se recorta */}
              <span className={`h-display text-[clamp(1.5rem,10cqi,4rem)] leading-[.9] ${p.color}`}>
                {p.titulo}
              </span>
              <span className="text-mute max-w-[300px] text-[15px] leading-relaxed">{p.texto}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
