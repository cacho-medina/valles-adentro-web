/**
 * Datos del torneo que vienen del panel de gestión (`GET /api/public/torneo`).
 * Puro: se valida la respuesta y se pasa a la forma que usa el sitio.
 */
import { z } from "zod";
import type { DatosPago } from "@/content/types";

const texto = z.string().trim().min(1).nullable().catch(null);
const urlSegura = z
  .url({ protocol: /^https$/ })
  .nullable()
  .catch(null);

const respuestaTorneo = z.object({
  inscripcionesAbiertas: z.boolean(),
  pago: z.object({
    /** El panel guarda centavos. */
    precioPorFecha: z.number().int().positive().nullable(),
    alias: texto,
    cbu: texto,
    titular: texto,
    banco: texto,
  }),
  sedes: z.array(z.object({ id: z.string(), direccion: texto, mapsUrl: urlSegura })),
  /** Un panel viejo no manda `inscripcionAbierta`: entonces valen los datos fijos. */
  fechas: z
    .array(z.object({ id: z.string(), inscripcionAbierta: z.boolean().optional() }))
    .optional(),
  cupos: z.array(
    z.object({
      fechaId: z.string(),
      categoriaId: z.string(),
      disponibles: z.number().int().nullable(),
      lleno: z.boolean(),
    }),
  ),
});

export interface EstadoPanel {
  inscripcionesAbiertas: boolean;
  /** Precio en pesos, como el resto del sitio. */
  pago: DatosPago;
  sedes: Record<string, { direccion: string | null; mapsUrl: string | null }>;
  /** Claves `fecha:rama-nivel` sin lugar (las parejas nuevas quedan en lista de espera). */
  llenos: string[];
  /** Ids de las fechas con la inscripción abierta. null si el panel no lo informa. */
  fechasAbiertas: string[] | null;
}

export const claveCupo = (fechaId: string, rama: string, nivel: string) =>
  `${fechaId}:${rama}-${nivel}`;

/** null si la respuesta no tiene la forma esperada (el sitio sigue con sus datos fijos). */
export function leerEstadoPanel(json: unknown): EstadoPanel | null {
  const r = respuestaTorneo.safeParse(json);
  if (!r.success) return null;
  const { pago } = r.data;
  return {
    inscripcionesAbiertas: r.data.inscripcionesAbiertas,
    pago: {
      precioPorFecha: pago.precioPorFecha === null ? null : Math.round(pago.precioPorFecha / 100),
      alias: pago.alias,
      cbu: pago.cbu,
      titular: pago.titular,
      banco: pago.banco,
    },
    sedes: Object.fromEntries(
      r.data.sedes.map((s) => [s.id, { direccion: s.direccion, mapsUrl: s.mapsUrl }]),
    ),
    llenos: r.data.cupos.filter((c) => c.lleno).map((c) => `${c.fechaId}:${c.categoriaId}`),
    fechasAbiertas:
      r.data.fechas && r.data.fechas.every((f) => f.inscripcionAbierta !== undefined)
        ? r.data.fechas.filter((f) => f.inscripcionAbierta).map((f) => f.id)
        : null,
  };
}

/** Lo que responde el panel al crear una inscripción. */
export const respuestaInscripcion = z.discriminatedUnion("ok", [
  z.object({
    ok: z.literal(true),
    id: z.number(),
    estado: z.enum(["pendiente", "en_espera"]),
    fechasSinCupo: z.array(z.string()),
  }),
  z.object({
    ok: z.literal(false),
    error: z.string(),
    jugadores: z.array(z.number()).optional(),
    fechas: z.array(z.string()).optional(),
  }),
]);
