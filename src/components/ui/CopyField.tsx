"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "@/components/icons";
import { A_CONFIRMAR } from "@/lib/placeholders";
import { cn } from "@/lib/cn";

/** Fila de dato bancario con botón Copiar. Si el valor es null se muestra "A confirmar" y no se puede copiar. */
export function CopyField({
  label,
  value,
  copiable = true,
  tono = "oscuro",
  className,
}: {
  label: string;
  value: string | null;
  copiable?: boolean;
  /** "claro" para usar sobre fondo crema */
  tono?: "oscuro" | "claro";
  className?: string;
}) {
  const [copiado, setCopiado] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);

  const falta = !value;
  const copiar = async () => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      /* sin permisos de portapapeles: igual mostramos el valor */
    }
    setCopiado(true);
    clearTimeout(t.current);
    t.current = setTimeout(() => setCopiado(false), 1800);
  };

  return (
    <div
      className={cn(
        "border-cream/10 flex items-center justify-between gap-4 border-b py-3.5",
        className,
      )}
    >
      <div className="flex min-w-0 flex-col gap-1">
        <span className="caps text-dust text-[11px]">{label}</span>
        <span
          className={cn(
            "truncate text-lg font-bold",
            falta && (tono === "claro" ? "text-ink/45 italic" : "text-cream/50 italic"),
          )}
        >
          {value ?? A_CONFIRMAR}
        </span>
      </div>
      {copiable && (
        <button
          type="button"
          onClick={copiar}
          disabled={falta}
          aria-label={`Copiar ${label}`}
          className={cn(
            "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-xs font-extrabold tracking-[.08em] uppercase transition-colors",
            copiado ? "bg-teal text-ink" : "bg-ink text-cream hover:bg-wine",
            tono === "claro" && "disabled:bg-ink/20 disabled:text-ink",
            "disabled:cursor-not-allowed disabled:opacity-40",
          )}
        >
          {copiado ? <Check className="size-4" /> : <Copy className="size-4" />}
          <span aria-live="polite">{copiado ? "¡Copiado!" : "Copiar"}</span>
        </button>
      )}
    </div>
  );
}
