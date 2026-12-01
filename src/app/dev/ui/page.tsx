import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowRight } from "@/components/icons";
import { BrushLabel } from "@/components/ui/BrushLabel";
import { Button, ButtonLink } from "@/components/ui/Button";
import { CopyField } from "@/components/ui/CopyField";
import { Countdown } from "@/components/ui/Countdown";
import { Marquee } from "@/components/ui/Marquee";
import { PadelBall } from "@/components/ui/PadelBall";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TornPaper } from "@/components/ui/TornPaper";
import { torneo } from "@/content/torneo";

export const metadata = { title: "UI", robots: { index: false } };

const COLORES = [
  "ink",
  "plum",
  "wine",
  "clay",
  "rust",
  "orange",
  "sand",
  "cream",
  "dust",
  "teal",
  "lime",
];

/** Catálogo de componentes. Solo disponible en desarrollo. */
export default function UIPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-16 px-5 py-16">
      <SectionHeading eyebrow="Sistema de UI" as="h1">
        Valle <span className="text-sunset">Adentro</span>
      </SectionHeading>

      <section className="flex flex-col gap-4">
        <span className="caps text-dust">Colores</span>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">
          {COLORES.map((c) => (
            <div key={c} className="flex flex-col gap-1">
              <div
                className="border-cream/10 h-14 rounded-xl border"
                style={{ background: `var(--color-${c})` }}
              />
              <span className="text-dust text-xs">{c}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-wrap items-center gap-4">
        <ButtonLink href="/inscripcion">
          Inscribirme <ArrowRight className="size-4" />
        </ButtonLink>
        <ButtonLink href="/inscripcion" size="lg">
          Inscribirme <ArrowRight className="size-5" />
        </ButtonLink>
        <Button variant="outline">Elegir las 3 fechas</Button>
        <Button disabled>Deshabilitado</Button>
      </section>

      <section className="flex flex-wrap items-center gap-6">
        <BrushLabel className="text-2xl">Enero</BrushLabel>
        <BrushLabel tone="orange" rotate={2} className="text-2xl">
          Verano 2027
        </BrushLabel>
        <BrushLabel tone="teal" className="text-2xl">
          Damas
        </BrushLabel>
        <span className="marker text-3xl">Tres meses.</span>
        <PadelBall className="size-16" title="Pelota de pádel" />
      </section>

      <Countdown hasta={torneo.inicio} />
      <Countdown hasta={torneo.inicio} variante="grande" />

      <div className="-mx-5">
        <Marquee items={["Inscripciones abiertas", "Santa María"]} />
      </div>

      <section className="relative h-64">
        <TornPaper seed={3} className="bg-plum absolute inset-x-0 top-6 h-20" />
        <TornPaper seed={11} className="absolute inset-x-10 top-16 h-36">
          <Image
            src={torneo.fotos.quebrada.src}
            alt=""
            fill
            sizes="800px"
            className="object-cover"
          />
        </TornPaper>
        <TornPaper
          seed={5}
          profundidad={8}
          className="bg-orange absolute bottom-0 left-0 h-12 w-1/2"
        />
      </section>

      <section className="bg-plum max-w-md rounded-3xl p-6">
        <CopyField label="Alias" value={torneo.pago.alias} />
        <CopyField label="CBU / CVU" value="0000003100012345678901" />
        <CopyField label="Titular" value={torneo.pago.titular} copiable={false} />
      </section>

      <div className="flex flex-col gap-6">
        {[0, 0.1, 0.2].map((d) => (
          <Reveal key={d} delay={d} className="bg-wine rounded-3xl p-10">
            Reveal al scrollear
          </Reveal>
        ))}
      </div>
    </main>
  );
}
