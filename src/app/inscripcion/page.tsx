import type { Metadata } from "next";
import { Suspense } from "react";
import { Cabecera } from "@/components/inscripcion/Cabecera";
import { Wizard } from "@/components/inscripcion/Wizard";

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

export default function InscripcionPage() {
  return (
    <main id="contenido" className="bg-ink min-h-dvh">
      <Cabecera />
      <Suspense fallback={<div className="mx-auto h-[60vh] max-w-[1180px]" aria-busy="true" />}>
        <Wizard />
      </Suspense>
    </main>
  );
}
