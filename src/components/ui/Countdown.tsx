"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

type Partes = { d: string; h: string; m: string; s: string };
const VACIO: Partes = { d: "--", h: "--", m: "--", s: "--" };

function calcular(objetivo: number, ahora: number): Partes {
  let diff = Math.max(0, objetivo - ahora);
  const pad = (n: number) => String(n).padStart(2, "0");
  const d = Math.floor(diff / 86_400_000);
  diff -= d * 86_400_000;
  const h = Math.floor(diff / 3_600_000);
  diff -= h * 3_600_000;
  const m = Math.floor(diff / 60_000);
  diff -= m * 60_000;
  return { d: pad(d), h: pad(h), m: pad(m), s: pad(Math.floor(diff / 1000)) };
}

function useCuenta(isoObjetivo: string): Partes {
  const [partes, setPartes] = useState<Partes>(VACIO);
  useEffect(() => {
    const objetivo = new Date(isoObjetivo).getTime();
    const tick = () => setPartes(calcular(objetivo, Date.now()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [isoObjetivo]);
  return partes;
}

const UNIDADES = [
  ["d", "D", "Días"],
  ["h", "H", "Horas"],
  ["m", "M", "Minutos"],
  ["s", "S", "Segundos"],
] as const;

/** Cuenta regresiva. `inline` para el hero, `grande` para el CTA final. */
export function Countdown({
  hasta,
  variante = "inline",
  className,
}: {
  hasta: string;
  variante?: "inline" | "grande";
  className?: string;
}) {
  const p = useCuenta(hasta);
  const etiqueta = `Faltan ${p.d} días, ${p.h} horas y ${p.m} minutos`;

  if (variante === "grande") {
    return (
      <div
        role="timer"
        aria-label={etiqueta}
        className={cn("grid grid-cols-4 gap-2 sm:gap-4", className)}
      >
        {UNIDADES.map(([k, , largo]) => (
          <div
            key={k}
            className="border-orange/25 bg-plum flex flex-col items-center gap-1 rounded-2xl border px-2 py-4 sm:py-6"
          >
            <span className="h-display text-sunset text-4xl tabular-nums sm:text-7xl">{p[k]}</span>
            <span className="caps text-dust text-[10px] sm:text-xs">{largo}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      role="timer"
      aria-label={etiqueta}
      className={cn("flex items-baseline gap-3 tabular-nums", className)}
    >
      <span className="caps text-dust">Faltan</span>
      <span className="h-display text-2xl" aria-hidden="true">
        {UNIDADES.map(([k, corto]) => (
          <span key={k} className={k === "s" ? "text-sand" : undefined}>
            {p[k]}
            <span className="text-sand mr-1.5 ml-0.5 text-xs">{corto}</span>
          </span>
        ))}
      </span>
    </div>
  );
}
