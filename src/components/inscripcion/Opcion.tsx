import { Check } from "@/components/icons";
import { cn } from "@/lib/cn";

/** Marca circular de seleccionado / no seleccionado. */
export function Marca({ on, color = "orange" }: { on: boolean; color?: "orange" | "teal" }) {
  return on ? (
    <span
      className={cn(
        "anim-pop text-ink grid size-11 place-items-center rounded-full",
        color === "teal" ? "bg-teal" : "bg-orange",
      )}
    >
      <Check className="size-6" />
    </span>
  ) : (
    <span className="border-cream/70 block size-11 rounded-full border-[2.5px] border-dashed" />
  );
}

export function EncabezadoPaso({
  n,
  id,
  titulo,
  resaltado,
  bajada,
}: {
  n: number;
  id: string;
  titulo: string;
  resaltado: string;
  bajada?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="caps text-teal">Paso {n} de 4</span>
      <h2
        id={id}
        tabIndex={-1}
        className="h-display text-[clamp(2.2rem,6vw,2.9rem)] leading-[.95] outline-none"
      >
        {titulo} <span className="text-sunset">{resaltado}</span>
      </h2>
      {bajada && <span className="text-mute text-[15px]">{bajada}</span>}
    </div>
  );
}
