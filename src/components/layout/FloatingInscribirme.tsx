"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PadelBall } from "@/components/ui/PadelBall";
import { RUTA_INSCRIPCION } from "@/content/navegacion";
import { cn } from "@/lib/cn";

/**
 * Botón flotante con forma de pelota de pádel, abajo a la derecha.
 * Aparece después de pasar el hero (donde ya está el CTA principal).
 */
export function FloatingInscribirme({ umbral = 520 }: { umbral?: number }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > umbral);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [umbral]);

  return (
    <Link
      href={RUTA_INSCRIPCION}
      aria-label="Inscribirme al circuito"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={cn(
        "group fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-50",
        "ease-out-soft flex items-center transition-[opacity,translate,scale] duration-500",
        visible
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-6 scale-75 opacity-0",
      )}
    >
      {/* Etiqueta: siempre visible en móvil, se despliega al pasar el mouse en escritorio */}
      <span
        className={cn(
          "brush bg-cream text-ink mr-[-10px] py-1 pr-6 pl-4 text-lg shadow-lg",
          "ease-out-soft transition-[opacity,translate] duration-300",
          "pointer-fine:translate-x-3 pointer-fine:opacity-0 pointer-fine:group-hover:translate-x-0 pointer-fine:group-hover:opacity-100",
          "pointer-fine:group-focus-visible:translate-x-0 pointer-fine:group-focus-visible:opacity-100",
        )}
      >
        ¡Inscribite!
      </span>

      <span className="relative grid size-16 place-items-center sm:size-[72px]">
        {/* Halo que late */}
        <span
          aria-hidden="true"
          className="bg-lime/40 absolute inset-0 animate-ping rounded-full [animation-duration:2.4s]"
        />
        <span className="absolute inset-0 rounded-full shadow-[0_14px_30px_-8px_rgba(0,0,0,.7),0_0_0_3px_rgba(20,11,16,.6)]" />
        <PadelBall className="ease-out-soft relative size-full animate-[bounce_2.8s_ease-in-out_infinite] transition-transform duration-700 group-hover:rotate-[200deg] group-hover:[animation-play-state:paused] group-active:scale-90" />
      </span>
    </Link>
  );
}
