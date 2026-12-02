import { Suspense } from "react";
import { Cabecera } from "@/components/inscripcion/Cabecera";
import { Wizard } from "@/components/inscripcion/Wizard";

export const metadata = {
  title: "Inscripción",
  description:
    "Inscribí a tu pareja en el circuito: elegí fechas y categoría, cargá los datos y mirá cómo pagar.",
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
