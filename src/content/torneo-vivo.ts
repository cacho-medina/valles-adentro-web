import type { EstadoPanel } from "@/lib/panel/estado";
import type { Torneo } from "./types";

/**
 * Pone sobre los datos fijos del sitio lo que viene del panel (precio, datos bancarios
 * y direcciones de las sedes). Sin panel, queda todo como en `torneo.ts`.
 */
export function aplicarPanel(base: Torneo, vivo: EstadoPanel | null): Torneo {
  if (!vivo) return base;
  return {
    ...base,
    pago: vivo.pago,
    sedes: base.sedes.map((s) => {
      const v = vivo.sedes[s.id];
      return v ? { ...s, direccion: v.direccion, mapsUrl: v.mapsUrl } : s;
    }),
  };
}
