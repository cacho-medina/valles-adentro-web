import Image from "next/image";
import { ArrowRight } from "@/components/icons";
import { BrushLabel } from "@/components/ui/BrushLabel";
import { Reveal } from "@/components/ui/Reveal";
import { RUTA_INSCRIPCION } from "@/content/navegacion";
import { torneo } from "@/content/torneo";
import Link from "next/link";

export function Energia() {
  const foto = torneo.fotos.energia;
  return (
    <section className="bg-ink relative flex min-h-[640px] items-center justify-center overflow-hidden px-5 py-28 text-center sm:min-h-[820px] sm:px-10">
      <Image
        src={foto.src}
        alt={foto.alt}
        fill
        sizes="100vw"
        className="zoom-on-scroll object-cover"
        style={{ objectPosition: foto.posicion }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,#140B10_0%,rgba(74,26,44,.55)_35%,rgba(74,26,44,.55)_65%,#24111C_100%)]"
      />
      <Reveal className="relative flex max-w-[900px] flex-col items-center gap-6">
        <h2 className="h-display text-[clamp(3rem,8vw,4.75rem)] leading-[.95]">
          Viví la energía
          <br />
          del pádel
        </h2>
        <BrushLabel rotate={-2.5} className="-mt-2 text-3xl sm:text-[40px]">
          en el valle
        </BrushLabel>
        <p className="text-dust max-w-[560px] text-base leading-relaxed sm:text-[17px]">
          Rápido, táctico y para todos. Armá tu pareja, elegí tu categoría y sumate a la temporada
          de verano en {torneo.lugar.ciudad}.
        </p>
        <Link
          href={RUTA_INSCRIPCION}
          className="text-sand inline-flex items-center gap-2.5 border-b-2 border-current pb-1 text-[15px] font-extrabold tracking-[.1em] uppercase transition-[gap] hover:gap-4"
        >
          Inscribirme <ArrowRight className="size-4" />
        </Link>
      </Reveal>
    </section>
  );
}
