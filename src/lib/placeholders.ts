import type { DatosPago } from "@/content/types";

export const A_CONFIRMAR = "A confirmar";

const ETIQUETAS: Record<keyof DatosPago, string> = {
  precioPorFecha: "precio",
  alias: "alias",
  cbu: "CBU/CVU",
  titular: "titular",
  banco: "banco",
};

/** Lista de datos de pago que todavía faltan cargar. */
export function datosPagoFaltantes(pago: DatosPago): string[] {
  return (Object.keys(ETIQUETAS) as (keyof DatosPago)[])
    .filter((k) => pago[k] === null || pago[k] === "")
    .map((k) => ETIQUETAS[k]);
}

export function pagoCompleto(pago: DatosPago): boolean {
  return datosPagoFaltantes(pago).length === 0;
}

export function orConfirmar(valor: string | null | undefined): string {
  return valor && valor.trim() ? valor : A_CONFIRMAR;
}
