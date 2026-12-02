import { PadelBall } from "@/components/ui/PadelBall";
import { cn } from "@/lib/cn";
import type { Paso } from "./estado";

const TITULOS = ["Fecha", "Categoría", "Pareja", "Pago"] as const;

export function Stepper({ paso, irA }: { paso: Paso; irA: (p: Paso) => void }) {
  const pos = ["12.5%", "37.5%", "62.5%", "87.5%"][paso - 1];
  return (
    <div className="relative z-[3] mx-auto -mt-8 max-w-[1180px] px-4 sm:px-6">
      <div className="border-orange/30 bg-plum rounded-3xl border px-3 pt-4 pb-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,.8)] sm:px-6 sm:pt-5 sm:pb-6">
        <ol aria-label="Pasos de la inscripción" className="grid grid-cols-4 gap-1 sm:gap-2">
          {TITULOS.map((titulo, i) => {
            const n = (i + 1) as Paso;
            const actual = n === paso;
            const hecho = n < paso;
            const puede = hecho && paso < 4;
            return (
              <li
                key={titulo}
                aria-current={actual ? "step" : undefined}
                className="flex justify-center"
              >
                <button
                  type="button"
                  onClick={() => puede && irA(n)}
                  disabled={!puede}
                  className={cn(
                    "flex flex-col items-center gap-1.5 rounded-xl p-1.5 transition-opacity duration-300 sm:flex-row sm:gap-2.5",
                    actual || hecho ? "opacity-100" : "opacity-45",
                    puede ? "hover:text-sand cursor-pointer" : "cursor-default",
                  )}
                >
                  <span
                    className={cn(
                      "h-display grid size-8 shrink-0 place-items-center rounded-full text-sm transition-colors duration-300 sm:size-9 sm:text-[15px]",
                      actual
                        ? "bg-orange text-ink"
                        : hecho
                          ? "bg-cream text-ink"
                          : "bg-cream/12 text-cream",
                    )}
                  >
                    {n}
                  </span>
                  <span className="h-display text-[11px] sm:text-[15px]">{titulo}</span>
                  <span className="sr-only">
                    {hecho ? "(completo)" : actual ? "(paso actual)" : ""}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <div
          aria-hidden="true"
          className="bg-cream/10 relative mt-4 h-1.5 rounded-full sm:mt-[18px]"
        >
          <div
            className="ease-out-soft absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,#E0621A,#F08A24,#F5B04A)] transition-[width] duration-700"
            style={{ width: pos }}
          />
          <div
            className="ease-out-soft absolute top-1/2 -mt-[13px] -ml-[13px] transition-[left,rotate] duration-700"
            style={{ left: pos, rotate: `${paso * 360}deg` }}
          >
            <PadelBall className="size-[26px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
