import { Fragment } from "react";
import { PadelBall } from "./PadelBall";
import { cn } from "@/lib/cn";

/** Cinta animada con pelotas de pádel como separador. */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const fila = (clave: string) => (
    <div className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={clave === "b"}>
      {items.map((t) => (
        <Fragment key={clave + t}>
          <span>{t}</span>
          <PadelBall className="size-7 animate-[spin_6s_linear_infinite]" />
        </Fragment>
      ))}
    </div>
  );
  return (
    <div className={cn("bg-orange text-ink relative z-[3] overflow-hidden py-4", className)}>
      <p className="sr-only">{items.join(" · ")}</p>
      <div
        aria-hidden="true"
        className="h-display flex w-max animate-[marquee_30s_linear_infinite] items-center text-xl whitespace-nowrap sm:text-2xl"
      >
        {fila("a")}
        {fila("b")}
      </div>
    </div>
  );
}
