"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight } from "@/components/icons";
import { BrushLabel } from "@/components/ui/BrushLabel";
import { Reveal } from "@/components/ui/Reveal";
import { TornPaper } from "@/components/ui/TornPaper";
import type { Rama } from "@/content/types";
import { torneo } from "@/content/torneo";
import { cn } from "@/lib/cn";

type Activa = { rama: Rama; nivel: string; foto: number } | null;

const abreviar = (s: string) => (s.length > 7 ? `${s.slice(0, 5)}.` : s);

/**
 * Tamaño del nombre de la categoría sobre la foto: el de siempre, salvo que el
 * nombre sea largo (por ejemplo "Principiantes") y no entre en el ancho del
 * cuadro; ahí se achica para que se lea entero.
 */
const tamanoNivel = (texto: string) =>
  `min(clamp(2.5rem, 3.4vw, 3.5rem), ${(100 / (texto.length * 0.7)).toFixed(2)}cqi)`;

export function Categorias() {
  const [activa, setActiva] = useState<Activa>(null);
  const def = torneo.fotos.categoriasDefault;

  // Todas las fotos apiladas; se muestra la activa con un fundido.
  const fotos = [
    { key: "def", foto: def },
    ...torneo.categorias.flatMap((c) =>
      c.fotos.map((foto, i) => ({ key: `${c.rama}-${i}`, foto })),
    ),
  ];
  const claveActiva = activa ? `${activa.rama}-${activa.foto}` : "def";
  const ramaActiva = activa && torneo.categorias.find((c) => c.rama === activa.rama);

  const elegir = (rama: Rama, nivel: string, idx: number) => {
    const total = torneo.categorias.find((c) => c.rama === rama)?.fotos.length ?? 1;
    setActiva({ rama, nivel, foto: idx % total });
  };

  return (
    <section
      id="categorias"
      className="bg-[linear-gradient(180deg,#4A1A2C_0%,#2A1420_100%)] px-5 py-20 sm:px-10 sm:pt-28 sm:pb-32"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-12 sm:gap-14">
        <Reveal className="flex flex-col items-center gap-3.5 text-center">
          <span className="caps text-teal">Categorías</span>
          <h2 className="h-display text-[clamp(2.6rem,7vw,4rem)] leading-[.95]">
            Elegí tu <span className="text-sunset">nivel</span>
          </h2>
          <p className="text-mute max-w-[520px] leading-relaxed">
            Caballeros y damas, de principiantes a 5ta. Pasá por cada categoría y conocé a quienes
            la juegan.
          </p>
        </Reveal>

        <div className="grid items-start gap-12 md:grid-cols-2 xl:grid-cols-3">
          {/* Foto que cambia según la categoría */}
          <Reveal className="sticky top-[84px] z-10 md:col-span-2 xl:top-24 xl:col-span-1">
            <TornPaper
              seed={29}
              profundidad={11}
              className="relative h-[220px] sm:h-[300px] xl:h-[470px]"
            >
              {fotos.map(({ key, foto }) => (
                <Image
                  key={key}
                  src={foto.src}
                  alt={key === claveActiva ? foto.alt : ""}
                  fill
                  sizes="(min-width: 1280px) 33vw, 100vw"
                  className={cn(
                    "ease-out-soft object-cover transition-[opacity,scale] duration-700",
                    key === claveActiva ? "scale-100 opacity-100" : "scale-[1.08] opacity-0",
                  )}
                />
              ))}
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,11,16,0)_45%,rgba(20,11,16,.88)_100%)]"
              />
              <div
                className="@container absolute inset-x-6 bottom-6 flex flex-col items-start gap-2"
                aria-live="polite"
              >
                <BrushLabel
                  tone={activa?.rama === "damas" ? "teal" : "cream"}
                  className="text-xl transition-colors"
                >
                  {ramaActiva ? ramaActiva.nombre : "Pasá por una categoría"}
                </BrushLabel>
                <span
                  className="h-display text-sunset leading-[.9] whitespace-nowrap"
                  style={{ fontSize: tamanoNivel(activa ? activa.nivel : "8 categorías") }}
                >
                  {activa ? activa.nivel : "8 categorías"}
                </span>
              </div>
            </TornPaper>
          </Reveal>

          {torneo.categorias.map((c, ci) => (
            <Reveal key={c.rama} stagger={(ci + 1) as 1 | 2} className="flex flex-col">
              <div className="mb-1 flex h-14 items-center justify-between">
                <BrushLabel
                  tone={c.rama === "damas" ? "orange" : "cream"}
                  rotate={ci ? 1.5 : -2}
                  className="text-[26px]"
                >
                  {c.nombre}
                </BrushLabel>
                <span className="caps text-mute">{c.niveles.length} niveles</span>
              </div>
              <ul className="border-cream/20 border-b">
                {c.niveles.map((n, ni) => {
                  const on = activa?.rama === c.rama && activa.nivel === n.etiqueta;
                  return (
                    <li key={n.id} className="border-cream/20 border-t">
                      <button
                        type="button"
                        onMouseEnter={() => elegir(c.rama, n.etiqueta, ni)}
                        onFocus={() => elegir(c.rama, n.etiqueta, ni)}
                        onClick={() => elegir(c.rama, n.etiqueta, ni)}
                        aria-pressed={on}
                        className={cn(
                          "group ease-out-soft flex w-full items-center justify-between gap-4 py-4 text-left transition-[padding,color] duration-300 sm:py-[18px]",
                          "hover:text-orange hover:pl-[18px] focus-visible:pl-[18px]",
                          on && "text-orange pl-[18px]",
                        )}
                      >
                        <span className="h-display text-[clamp(2.5rem,6vw,3.25rem)] leading-[.95]">
                          {abreviar(n.etiqueta)}
                        </span>
                        <span
                          className={cn(
                            "caps flex items-center gap-2 text-right transition-[opacity,translate] duration-300",
                            "pointer-fine:-translate-x-2.5 pointer-fine:opacity-0 pointer-fine:group-hover:translate-x-0 pointer-fine:group-hover:opacity-100",
                            on && "pointer-fine:translate-x-0 pointer-fine:opacity-100",
                          )}
                        >
                          {n.descripcion}
                          <ArrowRight className="hidden size-4 sm:block" />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
