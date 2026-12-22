import { Auspiciantes } from "@/components/landing/Auspiciantes";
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
import type { FechaId } from "@/content/types";
import { aplicarPanel, fechasAbiertas } from "@/content/torneo-vivo";
import { obtenerEstadoPanel } from "@/lib/panel/servidor";

const cinta = (abiertas: boolean, fechas: FechaId[]) => [
  !abiertas || fechas.length === 0
    ? "Inscripciones cerradas"
    : fechas.length === torneo.fechas.length
      ? "Inscripciones abiertas"
      : `Inscripción abierta: ${torneo.fechas
          .filter((f) => fechas.includes(f.id))
          .map((f) => f.mes)
          .join(" y ")}`,
  torneo.fechas.map((f) => f.mes).join(" · "),
  `${torneo.lugar.ciudad}, ${torneo.lugar.provincia}`,
  `${torneo.fechas.length} torneos, 1 temporada`,
];

export default async function Home() {
  // Precio, datos de pago y direcciones salen del panel; si no responde, de `torneo.ts`.
  const vivo = await obtenerEstadoPanel();
  const t = aplicarPanel(torneo, vivo);
  const abiertas = fechasAbiertas(torneo, vivo);
  return (
    <>
      <DatosEstructurados precio={t.pago.precioPorFecha} />
      <Hero />
      <Marquee items={cinta(vivo?.inscripcionesAbiertas ?? true, abiertas)} />
      <Manifiesto />
      <Energia />
      <Fechas abiertas={abiertas} />
      <Sedes sedes={t.sedes} />
      <Categorias />
      <Premios />
      <Auspiciantes />
      <Pagos precio={t.pago.precioPorFecha} />
      <CtaFinal />
    </>
  );
}
