import Image from "next/image";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BrushLabel } from "@/components/ui/BrushLabel";
import { PadelBall } from "@/components/ui/PadelBall";
import { TornPaper } from "@/components/ui/TornPaper";
import { torneo } from "@/content/torneo";

export function Cabecera() {
  return (
    <>
      <SiteHeader sinInscribirme />

      <div className="bg-sky relative overflow-hidden px-5 pt-5 pb-16 sm:px-10 sm:pb-[70px]">
        {/* Collage decorativo */}
        <div
          aria-hidden="true"
          className="absolute top-2.5 -right-[30%] h-[300px] w-[110%] -rotate-10 opacity-60 sm:-right-[6%] sm:h-[420px] sm:w-[58%] sm:opacity-100"
        >
          <div className="absolute top-2.5 right-[24%] size-[130px] rounded-full bg-[radial-gradient(circle_at_42%_38%,#FFE0A0,#F7A13A_45%,#D2551E)] shadow-[0_0_120px_rgba(245,176,74,.55)] sm:size-[190px]" />
          <PadelBall className="absolute top-[90px] right-[20%] size-[26px] animate-[bounce_1.4s_ease-in-out_infinite] sm:top-[120px] sm:size-[34px]" />
          <TornPaper
            seed={41}
            className="anim-rise absolute inset-x-0 top-[100px] h-[70px] bg-[#2A1420] sm:top-[130px] sm:h-[90px]"
          />
          <TornPaper
            seed={43}
            profundidad={16}
            className="anim-rise absolute top-[140px] right-0 left-[12%] h-[130px] sm:top-[180px] sm:h-[170px]"
            style={{ animationDelay: ".15s" }}
          >
            <Image
              src={torneo.fotos.quebrada.src}
              alt=""
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              quality={60}
              loading="eager"
              className="object-cover"
              style={{ objectPosition: "50% 55%" }}
            />
          </TornPaper>
          <TornPaper
            seed={47}
            profundidad={10}
            className="anim-rise bg-orange absolute top-[255px] right-[40%] left-0 h-[52px] sm:top-[330px] sm:h-[70px]"
            style={{ animationDelay: ".3s" }}
          />
        </div>

        <div className="relative z-[2] mx-auto mt-6 flex max-w-[1360px] flex-col gap-3.5 sm:mt-8">
          <BrushLabel className="load-1 self-start text-lg sm:text-xl">
            {torneo.subtitulo}
          </BrushLabel>
          <h1 className="load-2 h-display text-[clamp(3.2rem,11vw,5.25rem)] leading-[.9]">
            <span className="text-bone">Inscribite</span>
            <br />
            <span className="text-sunset">en el valle</span>
          </h1>
        </div>
      </div>
    </>
  );
}
