import { Reveal } from "@/components/ui/Reveal";
import { PadelBall } from "@/components/ui/PadelBall";

const PILARES = [
  {
    titulo: "Deporte.",
    texto: "Caballeros y damas, de principiantes a 5ta. Cada pareja compite en su nivel.",
    borde: "border-cream",
    color: "text-bone",
  },
  {
    titulo: "Comunidad.",
    texto: "Un circuito hecho por y para la gente del valle.",
    borde: "border-orange",
    color: "text-sunset",
  },
  {
    titulo: "Encuentro.",
    texto: "Atardeceres calchaquíes entre partido y partido.",
    borde: "border-teal",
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
        <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
          {PILARES.map((p, i) => (
            <Reveal
              key={p.titulo}
              stagger={i as 0 | 1 | 2}
              className={`flex flex-col gap-3.5 border-t-[3px] pt-5 ${p.borde}`}
            >
              <span
                className={`h-display text-[clamp(2.6rem,4.15vw,4.75rem)] leading-[.9] ${p.color}`}
              >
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
