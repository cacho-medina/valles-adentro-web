import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "@/components/icons";
import { Logo } from "@/components/layout/Logo";
import { BrushLabel } from "@/components/ui/BrushLabel";
import { PadelBall } from "@/components/ui/PadelBall";
import { TornPaper } from "@/components/ui/TornPaper";
import { torneo } from "@/content/torneo";

export function Cabecera() {
  return (
    <>
      <header className="border-cream/8 bg-ink/80 sticky top-0 z-60 border-b backdrop-blur-md">
        <nav
          aria-label="Principal"
          className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-5 py-2.5 sm:px-10"
        >
          <Link href="/" aria-label="Valle Adentro, ir al inicio">
            <Logo eager className="h-11 sm:h-[52px]" />
          </Link>
          <Link
            href="/"
            className="border-cream/50 bg-ink/50 hover:border-cream inline-flex min-h-11 items-center gap-2 rounded-full border-[1.5px] px-4 text-sm font-bold transition-colors"
          >
            <ArrowLeft className="size-4" />
            Volver
          </Link>
        </nav>
      </header>

      <div className="relative overflow-hidden bg-[linear-gradient(180deg,#140B10_0%,#24111C_35%,#4A1A2C_62%,#8E2E2A_84%,#D2551E_100%)] px-5 pt-5 pb-16 sm:px-10 sm:pb-[70px]">
        {/* Collage decorativo */}
        <div
          aria-hidden="true"
          className="absolute top-2.5 -right-[30%] h-[300px] w-[110%] -rotate-10 opacity-60 sm:-right-[6%] sm:h-[420px] sm:w-[58%] sm:opacity-100"
        >
          <div className="absolute top-2.5 right-[24%] size-[130px] rounded-full bg-[radial-gradient(circle_at_38%_34%,#FFD27A,#F7931E_55%,#D2551E)] shadow-[0_0_120px_rgba(245,176,74,.55)] sm:size-[190px]" />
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

        <div className="relative z-[2] mx-auto mt-6 flex max-w-[1180px] flex-col gap-3.5 sm:mt-8">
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
