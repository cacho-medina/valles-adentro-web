import type { Metadata } from "next";
import { Cabecera } from "@/components/inscripcion/Cabecera";
import { Wizard } from "@/components/inscripcion/Wizard";
import { torneo } from "@/content/torneo";
import { fechasAbiertas } from "@/content/torneo-vivo";
import { obtenerEstadoPanel } from "@/lib/panel/servidor";

const descripcion =
  "Inscribí a tu pareja en el circuito: elegí fechas y categoría, cargá los datos y mirá cómo pagar.";

// Al redefinir openGraph se pierde la imagen heredada: se vuelve a indicar.
const imagen = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Valle Adentro, Circuito de Pádel de Verano en Santa María, Catamarca.",
};

export const metadata: Metadata = {
  title: "Inscripción",
  description: descripcion,
  alternates: { canonical: "/inscripcion" },
  openGraph: {
    title: "Inscripción · Valle Adentro",
    description: descripcion,
    url: "/inscripcion",
    images: [imagen],
  },
  twitter: {
    card: "summary_large_image",
    title: "Inscripción · Valle Adentro",
    description: descripcion,
    images: [imagen],
  },
};

export default async function InscripcionPage() {
  // Datos de pago, inscripciones abiertas y cupos: del panel si responde.
  const vivo = await obtenerEstadoPanel();
  return (
    <main id="contenido" className="bg-ink min-h-dvh">
      <Cabecera />
      <Wizard
        pago={vivo?.pago ?? torneo.pago}
        abiertas={vivo?.inscripcionesAbiertas ?? true}
        llenos={vivo?.llenos ?? []}
        fechasAbiertas={fechasAbiertas(torneo, vivo)}
      />
    </main>
  );
}
