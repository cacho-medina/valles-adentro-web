import { useId, type ComponentType, type SVGProps } from "react";
import { Chat, Check, IdCard, Pin, User, WhatsApp } from "@/components/icons";
import { cn } from "@/lib/cn";
import { erroresJugador, jugadorValido, type Campo, type Estado } from "./estado";
import { EncabezadoPaso } from "./Opcion";

const COLORES = ["orange", "teal"] as const;

const CAMPOS: {
  campo: Campo;
  label: string;
  placeholder: string;
  icono: ComponentType<SVGProps<SVGSVGElement>>;
  input: { type: string; inputMode?: "numeric" | "tel" | "text"; autoComplete?: string };
}[] = [
  {
    campo: "nombre",
    label: "Nombre y apellido",
    placeholder: "Ej: Juan Pérez",
    icono: User,
    input: { type: "text", autoComplete: "name" },
  },
  {
    campo: "dni",
    label: "DNI",
    placeholder: "Sin puntos",
    icono: IdCard,
    input: { type: "text", inputMode: "numeric", autoComplete: "off" },
  },
  {
    campo: "whatsapp",
    label: "WhatsApp",
    placeholder: "381 000-0000",
    icono: WhatsApp,
    input: { type: "tel", inputMode: "tel", autoComplete: "tel" },
  },
  {
    campo: "localidad",
    label: "Localidad (opcional)",
    placeholder: "Ej: Santa María",
    icono: Pin,
    input: { type: "text", autoComplete: "address-level2" },
  },
];

const inputBase =
  "w-full rounded-2xl border-[1.5px] bg-ink py-3.5 pr-4 pl-12 text-base text-cream placeholder:text-cream/35 transition-colors outline-none focus:border-teal";

export function PasoPareja({
  estado,
  activar,
  cambiar,
  comentar,
}: {
  estado: Estado;
  activar: (i: 0 | 1) => void;
  cambiar: (i: 0 | 1, campo: Campo, valor: string) => void;
  comentar: (v: string) => void;
}) {
  const uid = useId();
  const a = estado.activo;
  const jugador = estado.jugadores[a];
  const errores = estado.intentado[a] ? erroresJugador(jugador) : {};
  const color = COLORES[a];

  return (
    <section aria-labelledby="paso-3" className="anim-step-in flex flex-col gap-7">
      <EncabezadoPaso
        n={3}
        id="paso-3"
        titulo="Datos de"
        resaltado="la pareja"
        bajada="Tocá cada jugador/a para cargar sus datos."
      />

      <div role="group" aria-label="Elegí el jugador" className="grid grid-cols-2 gap-3 sm:gap-5">
        {estado.jugadores.map((j, idx) => {
          const i = idx as 0 | 1;
          const activo = i === a;
          const ok = jugadorValido(j);
          const teal = i === 1;
          return (
            <button
              key={i}
              type="button"
              aria-pressed={activo}
              onClick={() => activar(i)}
              className={cn(
                "flex flex-col items-start gap-1.5 rounded-[22px] border-[3px] p-4 text-left transition-[border-color,background,box-shadow] duration-300 sm:p-6",
                activo
                  ? teal
                    ? "border-teal bg-[linear-gradient(160deg,rgba(43,179,192,.25)_0%,#24111C_70%)] shadow-[0_24px_60px_-24px_#2BB3C0]"
                    : "border-orange bg-[linear-gradient(160deg,rgba(240,138,36,.25)_0%,#24111C_70%)] shadow-[0_24px_60px_-24px_#F08A24]"
                  : "border-cream/15 bg-plum hover:border-cream/40",
              )}
            >
              <span className={cn("caps", teal ? "text-teal" : "text-sand")}>
                Jugador/a {i + 1}
              </span>
              <span className="h-display w-full truncate text-lg sm:text-2xl">
                {j.nombre.trim() || "Sin datos aún"}
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold",
                  ok ? "bg-lime/16 text-lime" : "bg-cream/10 text-dust",
                )}
              >
                {ok && <Check className="size-3.5" />}
                {ok ? "Completo" : activo ? "Completando" : "Pendiente"}
              </span>
            </button>
          );
        })}
      </div>

      <div
        key={a}
        className="anim-step-in border-cream/10 bg-plum flex flex-col gap-5 rounded-[26px] border p-5 sm:p-8"
      >
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "h-display grid size-10 place-items-center rounded-full text-lg",
              color === "teal" ? "bg-teal/16 text-teal" : "bg-orange/16 text-orange",
            )}
          >
            {a + 1}
          </span>
          <span className="h-display text-xl sm:text-2xl">Datos del jugador/a {a + 1}</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {CAMPOS.map(({ campo, label, placeholder, icono: Icono, input }) => {
            const id = `${uid}-${a}-${campo}`;
            const error = errores[campo];
            return (
              <div key={campo} className="flex flex-col gap-2">
                <label htmlFor={id} className="text-sm font-bold">
                  {label}
                </label>
                <div className="relative">
                  <Icono
                    aria-hidden="true"
                    className="text-dust pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2"
                  />
                  <input
                    id={id}
                    {...input}
                    placeholder={placeholder}
                    value={jugador[campo]}
                    onChange={(e) => cambiar(a, campo, e.target.value)}
                    aria-invalid={!!error}
                    aria-describedby={error ? `${id}-error` : undefined}
                    className={cn(inputBase, error ? "border-danger" : "border-cream/22")}
                  />
                </div>
                {error && (
                  <span id={`${id}-error`} className="text-sm font-semibold text-[#FF9C6E]">
                    {error}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={`${uid}-coment`} className="text-sm font-bold">
            Comentarios para la organización (opcional)
          </label>
          <div className="relative">
            <Chat
              aria-hidden="true"
              className="text-dust pointer-events-none absolute top-4 left-4 size-5"
            />
            <textarea
              id={`${uid}-coment`}
              rows={2}
              maxLength={500}
              placeholder="Disponibilidad horaria, consultas…"
              value={estado.comentarios}
              onChange={(e) => comentar(e.target.value)}
              className={cn(inputBase, "border-cream/22 resize-y")}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
