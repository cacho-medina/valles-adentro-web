import Link from "next/link";

export const metadata = { title: "Inscripción" };

// Provisoria: el wizard de inscripción llega en la Fase 4.
export default function InscripcionPage() {
  return (
    <main className="bg-sky grid min-h-dvh place-items-center px-6 text-center">
      <div className="flex flex-col items-center gap-6">
        <h1 className="h-display text-5xl">
          Inscribite <span className="text-sunset">en el valle</span>
        </h1>
        <p className="text-dust">El formulario está en construcción.</p>
        <Link href="/" className="text-sand font-bold underline underline-offset-4">
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}
