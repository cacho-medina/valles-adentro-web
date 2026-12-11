import Link from "next/link";
import { ArrowLeft } from "@/components/icons";
import { Grain, Mountains, SunPlayer } from "@/components/landing/HeroArt";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BrushLabel } from "@/components/ui/BrushLabel";
import { torneo } from "@/content/torneo";

/** Cabecera de /inscripcion: el mismo hero del inicio (sol con jugador, montañas y cardones), más bajo y sin CTAs. */
export function Cabecera() {
  return (
    <>
      <SiteHeader sinInscribirme />

      <section className="bg-sky relative min-h-[640px] overflow-hidden sm:min-h-[760px] lg:min-h-[760px]">
        <Grain />

        {/* Sol con jugador */}
        <div
          aria-hidden="true"
          className="px-sun absolute right-[-24px] bottom-[110px] h-[220px] w-[196px] sm:right-[4%] sm:bottom-[170px] sm:h-[270px] sm:w-[241px] lg:top-12 lg:bottom-auto lg:h-[400px] lg:w-[357px] xl:right-[8%]"
        >
          <div className="anim-glow absolute -top-15 -left-25 size-[155%] rounded-full bg-[radial-gradient(circle,rgba(245,176,74,.55)_0%,rgba(240,138,36,.2)_40%,rgba(240,138,36,0)_66%)]" />
          <SunPlayer />
        </div>

        <Mountains compacto />

        <div className="relative z-[2] mx-auto max-w-[1360px] px-5 pt-12 sm:px-10 sm:pt-20 lg:pt-[90px]">
          <div className="flex max-w-[960px] flex-col gap-5 sm:gap-6">
            <Link
              href="/"
              className="load-1 border-cream/50 bg-ink/40 hover:border-cream text-cream inline-flex min-h-11 items-center gap-2 self-start rounded-full border-[1.5px] px-4 text-sm font-bold transition-colors"
            >
              <ArrowLeft className="size-4" />
              Volver al inicio
            </Link>
            <BrushLabel className="load-1 self-start text-lg sm:text-[22px]">
              {torneo.subtitulo}
            </BrushLabel>
            <h1 className="load-2 h-display flex flex-col items-start text-[clamp(3.4rem,14vw,7.4rem)] leading-[.86]">
              <span className="text-bone">Inscribite</span>
              <span className="text-sunset">en el valle</span>
            </h1>
            <p className="load-3 text-dust max-w-[470px] text-base leading-relaxed sm:text-[17px]">
              Elegí fechas y categoría, cargá los datos de la pareja y mirá cómo pagar.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
