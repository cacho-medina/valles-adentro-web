import Image from "next/image";
import { ArrowRight } from "@/components/icons";
import { BrushLabel } from "@/components/ui/BrushLabel";
import { ButtonLink } from "@/components/ui/Button";
import { Countdown } from "@/components/ui/Countdown";
import { PadelBall } from "@/components/ui/PadelBall";
import { Reveal } from "@/components/ui/Reveal";
import { RUTA_INSCRIPCION } from "@/content/navegacion";
import { torneo } from "@/content/torneo";
import { listaDias } from "@/lib/format";
import { urlWhatsapp } from "@/lib/inscripcion/whatsapp";

export function CtaFinal() {
  const primera = torneo.fechas[0];
  const diaInicio = listaDias(primera.dias.slice(0, 1));
  return (
    <section
      id="cuenta"
      className="bg-ink relative overflow-hidden px-5 py-28 text-center sm:px-10 sm:pt-36 sm:pb-40"
    >
      <Image
        src={torneo.fotos.cta.src}
        alt=""
        fill
        sizes="100vw"
        className="zoom-on-scroll object-cover"
        style={{ objectPosition: torneo.fotos.cta.posicion }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,#140B10_0%,rgba(74,26,44,.82)_30%,rgba(142,46,42,.78)_62%,#140B10_100%)]"
      />
      <div
        aria-hidden="true"
        className="anim-glow absolute top-1/2 left-1/2 -mt-[450px] -ml-[450px] size-[900px] rounded-full bg-[radial-gradient(circle,rgba(240,138,36,.28)_0%,rgba(240,138,36,0)_60%)]"
      />
      <PadelBall className="absolute top-[22%] left-[8%] size-10 animate-[bounce_1.4s_ease-in-out_infinite] sm:left-[12%] sm:size-14" />
      <PadelBall className="absolute top-[64%] right-[10%] size-8 animate-[bounce_1.4s_.5s_ease-in-out_infinite] sm:right-[14%] sm:size-10" />

      <Reveal className="relative mx-auto flex max-w-[980px] flex-col items-center gap-6 sm:gap-7">
        <BrushLabel className="text-xl sm:text-[26px]">La temporada arranca en</BrushLabel>
        <Countdown hasta={torneo.inicio} variante="grande" className="w-full max-w-[800px]" />
        <h2 className="h-display mt-2 text-[clamp(2.6rem,7vw,4rem)] leading-[.95]">
          No te quedes <span className="text-sunset">afuera</span>
          <br />
          <span className="text-sunset">del valle</span>
        </h2>
        <p className="text-dust max-w-[560px] text-base leading-relaxed sm:text-[17px]">
          Primera fecha: {diaInicio} en {torneo.lugar.ciudad}. Armá tu pareja, elegí tu categoría y
          asegurá tu lugar en el circuito.
        </p>
        <div className="mt-1.5 flex flex-wrap items-center justify-center gap-6">
          <ButtonLink
            href={RUTA_INSCRIPCION}
            size="lg"
            className="min-h-16 px-9 text-[17px] shadow-[0_20px_50px_-18px_rgba(240,138,36,.9)]"
          >
            Inscribirme ahora <ArrowRight className="size-5" />
          </ButtonLink>
          <a
            href={urlWhatsapp(torneo.organizadores[0].whatsapp)}
            className="text-cream hover:text-sand border-b-2 border-current pb-1 text-sm font-bold tracking-[.08em] uppercase"
          >
            Consultas por WhatsApp
          </a>
        </div>
      </Reveal>
    </section>
  );
}
