import { ArrowRight } from "@/components/icons";
import { BrushLabel } from "@/components/ui/BrushLabel";
import { ButtonLink } from "@/components/ui/Button";
import { Countdown } from "@/components/ui/Countdown";
import { RUTA_INSCRIPCION } from "@/content/navegacion";
import { torneo } from "@/content/torneo";
import { Grain, Mountains, SunPlayer } from "./HeroArt";

export function Hero() {
  return (
    <section
      id="inicio"
      className="bg-sky relative min-h-[1080px] overflow-hidden sm:min-h-[1000px] lg:min-h-[1010px]"
    >
      <Grain />

      {/* Sol con jugador */}
      <div
        aria-hidden="true"
        className="px-sun absolute right-[-24px] bottom-[170px] h-[260px] w-[232px] sm:top-[380px] sm:right-[4%] sm:bottom-auto sm:h-[400px] sm:w-[357px] lg:top-24 lg:right-[9%] lg:h-[470px] lg:w-[420px]"
      >
        <div className="anim-glow absolute -top-15 -left-25 size-[155%] rounded-full bg-[radial-gradient(circle,rgba(245,176,74,.55)_0%,rgba(240,138,36,.2)_40%,rgba(240,138,36,0)_66%)]" />
        <SunPlayer />
      </div>

      {/* Lista lateral (escritorio) */}
      <div className="caps text-dust absolute top-30 right-10 hidden flex-col gap-2.5 text-right text-[11px] xl:flex">
        <span>Deporte</span>
        <span>Comunidad</span>
        <span>Encuentro</span>
        <span className="text-teal">{torneo.lugar.ciudad}</span>
        <span aria-hidden="true" className="bg-orange mt-1.5 h-0.5 w-9 self-end" />
      </div>

      <Mountains />

      <p
        aria-hidden="true"
        className="marker text-cream absolute top-[470px] left-[47%] hidden -rotate-8 text-3xl leading-tight [text-shadow:0_4px_18px_rgba(20,11,16,.5)] xl:block"
      >
        Tres meses.
        <br />
        Tres encuentros.
      </p>

      <div className="px-text relative z-[2] mx-auto max-w-[1360px] px-5 pt-12 sm:px-10 sm:pt-20 lg:pt-[90px]">
        <div className="flex max-w-[660px] flex-col gap-5 sm:gap-6">
          <BrushLabel className="load-1 self-start text-lg sm:text-[22px]">
            {torneo.subtitulo}
          </BrushLabel>
          <h1 className="load-2 h-display flex flex-col items-start text-[clamp(3.9rem,16vw,8.6rem)] leading-[.86]">
            <span className="text-bone">Valle</span>
            <span className="text-sunset">Adentro</span>
          </h1>
          <span className="load-2 text-sand text-sm font-extrabold tracking-[.06em] uppercase sm:text-[15px]">
            {torneo.lema}
          </span>
          <p className="load-3 text-dust max-w-[470px] text-base leading-relaxed sm:text-[17px]">
            {torneo.descripcion}
          </p>
          <div className="load-3 flex flex-wrap items-center gap-6">
            <ButtonLink href={RUTA_INSCRIPCION} size="lg">
              Inscribirme <ArrowRight className="size-5" />
            </ButtonLink>
            <a
              href="#fechas"
              className="text-cream hover:text-sand border-b-2 border-current pb-1 text-sm font-bold tracking-[.08em] uppercase transition-colors"
            >
              Ver las fechas
            </a>
          </div>
          <Countdown hasta={torneo.inicio} className="load-3 mt-1" />
        </div>
      </div>
    </section>
  );
}
