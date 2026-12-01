import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Generador determinístico (mismo resultado en servidor y cliente). */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function bordeRasgado(seed: number, profundidad: number): string {
  const r = rng(seed);
  const top: string[] = [];
  const bottom: string[] = [];
  for (let x = 0; x <= 100; x += 1.6 + r() * 1.2) {
    top.push(`${Math.min(100, x).toFixed(1)}% ${(r() * profundidad).toFixed(0)}px`);
  }
  top.push(`100% ${(r() * profundidad).toFixed(0)}px`);
  for (let x = 100; x >= 0; x -= 1.6 + r() * 1.2) {
    bottom.push(`${Math.max(0, x).toFixed(1)}% calc(100% - ${(r() * profundidad).toFixed(0)}px)`);
  }
  bottom.push(`0% calc(100% - ${(r() * profundidad).toFixed(0)}px)`);
  return `polygon(${[...top, ...bottom].join(", ")})`;
}

/** Tira de papel rasgado (color sólido o con contenido, p. ej. una foto). */
export function TornPaper({
  seed = 7,
  profundidad = 14,
  className,
  style,
  children,
}: {
  seed?: number;
  profundidad?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn("overflow-hidden", className)}
      style={{ ...style, clipPath: bordeRasgado(seed, profundidad) }}
    >
      {children}
    </div>
  );
}
