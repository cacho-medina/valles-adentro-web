import { DatosEstructurados } from "@/components/landing/DatosEstructurados";
import { Categorias } from "@/components/landing/Categorias";
import { CtaFinal } from "@/components/landing/CtaFinal";
import { Energia } from "@/components/landing/Energia";
import { Fechas } from "@/components/landing/Fechas";
import { Hero } from "@/components/landing/Hero";
import { Manifiesto } from "@/components/landing/Manifiesto";
import { Pagos } from "@/components/landing/Pagos";
import { Premios } from "@/components/landing/Premios";
import { Sedes } from "@/components/landing/Sedes";
import { Marquee } from "@/components/ui/Marquee";
import { torneo } from "@/content/torneo";

const CINTA = [
  "Inscripciones abiertas",
  torneo.fechas.map((f) => f.mes).join(" · "),
  `${torneo.lugar.ciudad}, ${torneo.lugar.provincia}`,
  `${torneo.fechas.length} torneos, 1 temporada`,
];

export default function Home() {
  return (
    <>
      <DatosEstructurados />
      <Hero />
      <Marquee items={CINTA} />
      <Manifiesto />
      <Energia />
      <Fechas />
      <Sedes />
      <Categorias />
      <Premios />
      <Pagos />
      <CtaFinal />
    </>
  );
}
