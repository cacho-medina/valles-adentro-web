"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { torneo } from "@/content/torneo";
import type { Sede } from "@/content/types";
import { orConfirmar } from "@/lib/placeholders";
import { cn } from "@/lib/cn";

export function Sedes({ sedes = torneo.sedes }: { sedes?: Sede[] }) {
  const [activa, setActiva] = useState(0);
  const sede = sedes[activa];

  return (
    <section id="sedes" className="bg-ink px-5 py-20 sm:px-10 sm:pt-28 sm:pb-32">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <span className="caps text-teal">Sedes</span>
            <h2 className="h-display text-[clamp(2.6rem,7vw,4rem)] leading-[.95]">
              Dos canchas,
              <br />
              <span className="text-sunset">un mismo valle</span>
            </h2>
          </div>
          <div
            role="group"
            aria-label="Elegí la sede"
            className="border-cream/40 flex gap-1.5 rounded-full border-[1.5px] p-1.5"
          >
            {sedes.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={i === activa}
                onClick={() => setActiva(i)}
                className={cn(
                  "min-h-11 rounded-full px-4 text-xs font-extrabold tracking-[.06em] uppercase transition-colors duration-300 sm:px-5 sm:text-[13px]",
                  i === activa ? "bg-orange text-ink" : "text-cream hover:text-sand",
                )}
              >
                {s.nombre}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="relative h-[520px] overflow-hidden rounded-[28px] bg-[#2A1420] sm:h-[640px]">
          {sedes.map((s, i) => (
            <Image
              key={s.id}
              src={s.foto.src}
              alt={i === activa ? s.foto.alt : ""}
              aria-hidden={i !== activa}
              fill
              sizes="(min-width: 1360px) 1360px, 100vw"
              className={cn(
                "ease-out-soft object-cover transition-[opacity,scale] duration-700",
                i === activa ? "scale-100 opacity-100" : "scale-105 opacity-0",
              )}
            />
          ))}
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,11,16,.6)_0%,rgba(20,11,16,0)_30%,rgba(74,26,44,0)_50%,rgba(20,11,16,.9)_100%)]"
          />
          <div className="bg-ink/60 absolute top-6 left-5 inline-flex items-center gap-2.5 rounded-full px-3.5 py-2 sm:left-8">
            <span className="caps">Sede {String(activa + 1).padStart(2, "0")}</span>
            <span aria-hidden="true" className="bg-orange size-3 rounded-full" />
          </div>
          <div
            className="absolute top-6 right-5 flex flex-col gap-1 text-right sm:right-8"
            aria-live="polite"
          >
            <span className="caps text-teal">Dirección</span>
            {sede.mapsUrl ? (
              <a
                href={sede.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="font-bold underline underline-offset-4"
              >
                {orConfirmar(sede.direccion)}
              </a>
            ) : (
              <span className={cn("font-bold", !sede.direccion && "text-cream/60 italic")}>
                {orConfirmar(sede.direccion)}
              </span>
            )}
          </div>
          <div className="absolute inset-x-5 bottom-6 flex flex-wrap items-end justify-between gap-5 sm:inset-x-8 sm:bottom-8">
            <span className="h-display text-sunset text-[clamp(3.5rem,11vw,7.5rem)] leading-[.85]">
              {sede.nombreCorto}
            </span>
            <div className="hidden gap-3 sm:flex">
              {sedes.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiva(i)}
                  aria-label={`Ver ${s.nombre}`}
                  className={cn(
                    "relative h-[92px] w-[150px] overflow-hidden rounded-[14px] border-[3px] transition-[translate,border-color] hover:-translate-y-1",
                    i === activa ? "border-orange" : "border-cream/30",
                  )}
                >
                  <Image src={s.foto.src} alt="" fill sizes="150px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
