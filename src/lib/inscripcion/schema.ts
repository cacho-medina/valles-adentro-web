/**
 * Contrato de la inscripción.
 * Este esquema es el que se comparte con el panel de gestión.
 */
import { z } from "zod";
import { soloDigitos } from "@/lib/format";

export const FECHA_IDS = ["ene", "feb", "mar"] as const;
export const RAMAS = ["caballeros", "damas"] as const;

export const NIVELES_POR_RAMA = {
  caballeros: ["8va", "7ma", "6ta", "5ta"],
  damas: ["principiantes", "8va", "7ma", "6ta"],
} as const satisfies Record<(typeof RAMAS)[number], readonly string[]>;

export const jugadorSchema = z.object({
  nombre: z
    .string()
    .trim()
    .refine((v) => v.split(/\s+/).filter(Boolean).length >= 2, "Escribí nombre y apellido."),
  dni: z
    .string()
    .transform(soloDigitos)
    .refine((v) => /^\d{7,8}$/.test(v), "El DNI tiene 7 u 8 números."),
  whatsapp: z
    .string()
    .transform(soloDigitos)
    .refine(
      (v) => v.length >= 10 && v.length <= 13,
      "Ingresá el número con código de área (10 dígitos).",
    ),
  localidad: z.string().trim().max(80).optional().default(""),
});

export const inscripcionSchema = z
  .object({
    fechas: z.array(z.enum(FECHA_IDS)).min(1, "Elegí al menos una fecha."),
    rama: z.enum(RAMAS, { error: "Elegí Caballeros o Damas." }),
    nivel: z.string().min(1, "Elegí el nivel de la categoría."),
    jugadores: z.tuple([jugadorSchema, jugadorSchema]),
    comentarios: z.string().trim().max(500).optional().default(""),
  })
  .superRefine((data, ctx) => {
    const validos: readonly string[] = NIVELES_POR_RAMA[data.rama];
    if (!validos.includes(data.nivel)) {
      ctx.addIssue({
        code: "custom",
        path: ["nivel"],
        message: "Ese nivel no existe en la rama elegida.",
      });
    }
    if (new Set(data.fechas).size !== data.fechas.length) {
      ctx.addIssue({ code: "custom", path: ["fechas"], message: "Hay fechas repetidas." });
    }
    if (data.jugadores[0].dni && data.jugadores[0].dni === data.jugadores[1].dni) {
      ctx.addIssue({
        code: "custom",
        path: ["jugadores", 1, "dni"],
        message: "Los dos DNI son iguales.",
      });
    }
  });

export type Jugador = z.output<typeof jugadorSchema>;
export type JugadorInput = z.input<typeof jugadorSchema>;
export type Inscripcion = z.output<typeof inscripcionSchema>;
export type InscripcionInput = z.input<typeof inscripcionSchema>;
