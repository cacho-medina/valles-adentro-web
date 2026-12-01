import { ArrowRight } from "@/components/icons";
import { BrushLabel } from "@/components/ui/BrushLabel";
import { ButtonLink } from "@/components/ui/Button";
import { Countdown } from "@/components/ui/Countdown";
import { Marquee } from "@/components/ui/Marquee";
import { RUTA_INSCRIPCION } from "@/content/navegacion";
import { torneo } from "@/content/torneo";

// Landing provisoria: las secciones reales llegan en la Fase 3.
export default function Home() {
  return (
    <>
      <section id="inicio" className="bg-sky relative min-h-[90svh] overflow-hidden">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-6 px-5 pt-16 pb-40 sm:px-10 sm:pt-24">
          <BrushLabel className="load-1 self-start text-xl">{torneo.subtitulo}</BrushLabel>
          <h1 className="load-2 h-display flex flex-col text-[clamp(4.25rem,15vw,8.6rem)] leading-[.86]">
            <span className="text-bone">Valle</span>
            <span className="text-sunset">Adentro</span>
          </h1>
          <p className="load-3 text-dust max-w-md text-[17px] leading-relaxed">
            {torneo.descripcion}
          </p>
          <div className="load-3 flex flex-wrap items-center gap-6">
            <ButtonLink href={RUTA_INSCRIPCION} size="lg">
              Inscribirme <ArrowRight className="size-5" />
            </ButtonLink>
          </div>
          <Countdown hasta={torneo.inicio} className="load-3" />
        </div>
      </section>
      <Marquee
        items={[
          "Inscripciones abiertas",
          "Enero · Febrero · Marzo",
          "Santa María, Catamarca",
          "3 torneos, 1 temporada",
        ]}
      />
      {["circuito", "fechas", "sedes", "categorias", "pagos"].map((id) => (
        <section
          key={id}
          id={id}
          className="border-cream/10 grid min-h-[70svh] place-items-center border-b"
        >
          <span className="caps text-dust">Sección {id} · Fase 3</span>
        </section>
      ))}
    </>
  );
}
