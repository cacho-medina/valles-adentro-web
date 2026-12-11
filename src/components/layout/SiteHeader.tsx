"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Close, Menu, WhatsApp } from "@/components/icons";
import { ButtonLink } from "@/components/ui/Button";
import { navegacion, RUTA_INSCRIPCION } from "@/content/navegacion";
import { torneo } from "@/content/torneo";
import { urlWhatsapp } from "@/lib/inscripcion/whatsapp";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";

const linkNav =
  "text-[13px] font-semibold uppercase tracking-[.06em] text-cream/80 transition-colors hover:text-sand";

/** `sinInscribirme` oculta el botón Inscribirme, para usarlo en la propia página de inscripción. */
export function SiteHeader({ sinInscribirme = false }: { sinInscribirme?: boolean }) {
  const [abierto, setAbierto] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const principal = torneo.organizadores[0];

  // Bloquear scroll, cerrar con Escape y mover el foco al abrir/cerrar.
  useEffect(() => {
    if (!abierto) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", onKey);
    const botonActual = boton.current;
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      botonActual?.focus();
    };
  }, [abierto]);

  // Si se agranda la ventana a escritorio con el menú abierto, se cierra.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    const onChange = () => mq.matches && setAbierto(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const cerrar = () => setAbierto(false);

  return (
    <>
      <header className="border-cream/8 bg-ink/80 sticky top-0 z-60 border-b backdrop-blur-md">
        <nav
          aria-label="Principal"
          className="mx-auto flex max-w-[1360px] items-center justify-between gap-5 px-5 py-2.5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr]"
        >
          {/* Escritorio: links a la izquierda */}
          <ul className="hidden gap-6 lg:flex">
            {navegacion.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkNav}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Logo: izquierda en móvil, centro en escritorio */}
          <Link
            href="/#inicio"
            aria-label="Valle Adentro, ir al inicio"
            className="lg:justify-self-center"
          >
            <Logo eager className="h-11 sm:h-[52px]" />
          </Link>

          {/* Escritorio: teléfono + CTA */}
          <div className="hidden items-center justify-end gap-6 lg:flex">
            <a
              href={urlWhatsapp(principal.whatsapp)}
              className={cn(linkNav, "hidden items-center gap-2 normal-case xl:inline-flex")}
            >
              <WhatsApp className="size-4" />
              {principal.telefonoVisible}
            </a>
            {!sinInscribirme && (
              <ButtonLink href={RUTA_INSCRIPCION}>
                Inscribirme <ArrowRight className="size-4" />
              </ButtonLink>
            )}
          </div>

          {/* Móvil: hamburguesa */}
          <button
            ref={boton}
            type="button"
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            className="border-cream/25 text-cream hover:border-cream/60 inline-flex size-12 items-center justify-center rounded-full border transition-colors lg:hidden"
          >
            {abierto ? <Close className="size-6" /> : <Menu className="size-6" />}
          </button>
        </nav>
      </header>

      {/* Panel móvil: fuera del <header> porque su backdrop-filter recortaría un hijo fixed.
          Queda debajo del header (z-50) para que el logo y el botón de cerrar sigan visibles. */}
      <div
        id="menu-movil"
        ref={panel}
        data-open={abierto}
        inert={!abierto}
        className={cn(
          "bg-sky fixed inset-0 z-50 flex flex-col px-6 pt-24 pb-[max(2rem,env(safe-area-inset-bottom))] lg:hidden",
          "transition-[opacity,visibility] duration-300",
          abierto ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <ul className="flex flex-col gap-1">
          {navegacion.map((l, i) => (
            <li
              key={l.href}
              className="ease-out-soft transition-[opacity,translate] duration-500"
              style={{
                transitionDelay: abierto ? `${80 + i * 50}ms` : "0ms",
                opacity: abierto ? 1 : 0,
                translate: abierto ? "0 0" : "0 16px",
              }}
            >
              <Link
                href={l.href}
                onClick={cerrar}
                className="h-display text-bone hover:text-sand block py-2 text-[2.6rem] leading-none"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-col gap-5">
          {!sinInscribirme && (
            <ButtonLink href={RUTA_INSCRIPCION} size="lg" onClick={cerrar} className="w-full">
              Inscribirme <ArrowRight className="size-5" />
            </ButtonLink>
          )}
          <div className="flex flex-col gap-2">
            <span className="caps text-ink/70">Consultas por WhatsApp</span>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {torneo.organizadores.map((o) => (
                <a
                  key={o.whatsapp}
                  href={urlWhatsapp(o.whatsapp)}
                  className="text-ink inline-flex items-center gap-2 font-bold"
                >
                  <WhatsApp className="size-5" />
                  {o.nombre} · {o.telefonoVisible}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
