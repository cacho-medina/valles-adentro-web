"use client";

import { useEffect, useRef } from "react";
import { Close } from "@/components/icons";
import { BrushLabel } from "@/components/ui/BrushLabel";
import { Button } from "@/components/ui/Button";
import type { JugadorForm } from "./estado";

export function ModalConfirmacion({
  abierto,
  fechasTexto,
  categoria,
  jugadores,
  enviando,
  error,
  cerrar,
  confirmar,
}: {
  abierto: boolean;
  fechasTexto: string;
  categoria: string;
  jugadores: JugadorForm[];
  enviando: boolean;
  error: string;
  cerrar: () => void;
  confirmar: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (abierto && !d.open) d.showModal();
    if (!abierto && d.open) d.close();
  }, [abierto]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-titulo"
      onClose={cerrar}
      onClick={(e) => e.target === ref.current && cerrar()}
      className="modal border-orange/30 bg-plum text-cream m-auto max-h-[calc(100dvh-2rem)] w-[min(560px,calc(100%-2rem))] overflow-y-auto rounded-[28px] border p-0 shadow-[0_40px_100px_-30px_rgba(0,0,0,.9)]"
    >
      <div className="relative flex flex-col gap-5 p-6 sm:p-8">
        <button
          type="button"
          onClick={cerrar}
          aria-label="Cerrar"
          className="hover:bg-cream/10 absolute top-4 right-4 grid size-11 place-items-center rounded-full"
        >
          <Close className="size-5" />
        </button>
        <BrushLabel tone="orange" className="self-start text-lg">
          Último control
        </BrushLabel>
        <h3 id="modal-titulo" className="h-display text-[clamp(2rem,6vw,2.6rem)] leading-[.95]">
          ¿Confirmamos
          <br />
          los datos?
        </h3>
        <dl className="bg-ink flex flex-col gap-3 rounded-2xl p-4 sm:p-5">
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="caps text-dust">Fechas</dt>
            <dd className="font-bold">{fechasTexto}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="caps text-dust">Categoría</dt>
            <dd className="font-bold">{categoria}</dd>
          </div>
          {jugadores.map((j, i) => (
            <div key={i} className="border-cream/10 flex gap-3 border-t pt-3">
              <dt
                className={`h-display text-ink grid size-8 shrink-0 place-items-center rounded-full text-sm ${i ? "bg-teal" : "bg-orange"}`}
              >
                <span className="sr-only">Jugador/a </span>
                {i + 1}
              </dt>
              <dd className="flex min-w-0 flex-col">
                <strong className="truncate">{j.nombre}</strong>
                <span className="text-dust text-sm">
                  DNI {j.dni} · {j.whatsapp} · {j.localidad || "Sin localidad"}
                </span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-mute text-sm leading-relaxed">
          Al confirmar, declarás que los datos son correctos. La inscripción queda firme cuando la
          organización recibe el comprobante de pago.
        </p>
        {error && (
          <p role="alert" className="text-sm font-semibold text-[#FF9C6E]">
            {error}
          </p>
        )}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={cerrar}>
            Revisar
          </Button>
          <Button onClick={confirmar} disabled={enviando} size="lg">
            {enviando ? "Enviando…" : "Sí, confirmar inscripción"}
          </Button>
        </div>
      </div>
    </dialog>
  );
}
