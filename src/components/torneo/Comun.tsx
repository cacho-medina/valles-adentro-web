import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { RUTA_INSCRIPCION } from "@/content/navegacion";

/** Cabecera de las páginas del torneo en juego. */
export function CabeceraTorneo({
  eyebrow,
  titulo,
  children,
}: {
  eyebrow: string;
  titulo: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="flex flex-col gap-3">
      <span className="caps text-teal">{eyebrow}</span>
      <h1 className="h-display text-[clamp(2.6rem,7vw,4.5rem)] leading-[.92]">{titulo}</h1>
      {children ? <p className="text-mute max-w-[560px] leading-relaxed">{children}</p> : null}
    </header>
  );
}

/** Lo que se ve cuando todavía no hay nada publicado (o el panel no responde). */
export function SinDatos({ children }: { children: ReactNode }) {
  return (
    <div className="border-cream/10 bg-plum flex flex-col items-start gap-5 rounded-3xl border p-7 sm:p-10">
      <p className="text-dust max-w-[520px] text-lg leading-relaxed">{children}</p>
      <ButtonLink href={RUTA_INSCRIPCION}>Inscribirme</ButtonLink>
    </div>
  );
}

/** Chips para saltar a cada categoría dentro de la página. */
export function SaltoCategorias({ items }: { items: { id: string; texto: string }[] }) {
  if (items.length < 2) return null;
  return (
    <nav aria-label="Categorías" className="flex flex-wrap gap-2">
      {items.map((i) => (
        <a
          key={i.id}
          href={`#${i.id}`}
          className="border-cream/20 text-cream/85 hover:border-sand hover:text-sand rounded-full border px-3.5 py-1.5 text-[13px] font-semibold"
        >
          {i.texto}
        </a>
      ))}
    </nav>
  );
}
