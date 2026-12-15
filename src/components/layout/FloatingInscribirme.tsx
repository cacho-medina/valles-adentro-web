"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PadelBall } from "@/components/ui/PadelBall";
import { RUTA_INSCRIPCION } from "@/content/navegacion";
import { cn } from "@/lib/cn";

/**
 * Botón flotante con forma de pelota de pádel, abajo a la derecha.
 * Aparece después de pasar el hero y se esconde mientras haya otro botón de inscripción
 * a la vista (fuera del header), para no repetirlo ni tapar texto de más.
 */
export function FloatingInscribirme({ umbral = 520 }: { umbral?: number }) {
  const yo = useRef<HTMLAnchorElement>(null);
  const [pasoElHero, setPasoElHero] = useState(false);
  const [otroCtaALaVista, setOtroCtaALaVista] = useState(false);
  const visible = pasoElHero && !otroCtaALaVista;

  useEffect(() => {
    const onScroll = () => setPasoElHero(window.scrollY > umbral);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [umbral]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const ctas = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(`a[href^="${RUTA_INSCRIPCION}"]`),
    ).filter((a) => a !== yo.current && !a.closest("header, #menu-movil"));
    const aLaVista = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) aLaVista.add(e.target);
        else aLaVista.delete(e.target);
      }
      setOtroCtaALaVista(aLaVista.size > 0);
    });
    ctas.forEach((a) => io.observe(a));
    return () => io.disconnect();
  }, []);

  return (
    <Link
      ref={yo}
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
      {/* Etiqueta: solo en escritorio, se despliega al pasar el mouse.
          En celular no se muestra, para que la pelota sola no tape títulos ni texto. */}
      <span
        aria-hidden="true"
        className={cn(
          "brush bg-cream text-ink mr-[-10px] hidden py-1 pr-6 pl-4 text-lg shadow-lg pointer-fine:inline-block",
          "ease-out-soft transition-[opacity,translate] duration-300",
          "pointer-fine:translate-x-3 pointer-fine:opacity-0 pointer-fine:group-hover:translate-x-0 pointer-fine:group-hover:opacity-100",
          "pointer-fine:group-focus-visible:translate-x-0 pointer-fine:group-focus-visible:opacity-100",
        )}
      >
        ¡Inscribite!
      </span>

      <span className="relative grid size-14 place-items-center pointer-fine:size-[72px]">
        {/* Halo que late */}
        <span
          aria-hidden="true"
          className="bg-lime/40 absolute inset-0 animate-ping rounded-full [animation-duration:2.4s]"
        />
        <span className="absolute inset-0 rounded-full shadow-[0_14px_30px_-8px_rgba(0,0,0,.7),0_0_0_3px_rgba(20,11,16,.6)]" />
        {/* Gira en el lugar sin parar; al pasar el mouse solo aparece el cartel */}
        <span className="relative size-full transition-transform duration-200 group-active:scale-90">
          <PadelBall className="size-full animate-[spin_6s_linear_infinite] motion-reduce:animate-none" />
        </span>
      </span>
    </Link>
  );
}
