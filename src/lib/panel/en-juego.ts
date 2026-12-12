/**
 * Cuadros y ranking que publica el panel (`/api/public/cuadros` y `/api/public/ranking`).
 * Puro: se valida la respuesta. Si no tiene la forma esperada, el sitio no muestra nada.
 */
import { z } from "zod";

const nombre = z.string().trim().min(1).max(120);
const fechaPublica = z.object({ id: z.string(), numero: z.string(), mes: z.string() });
const rama = z.enum(["caballeros", "damas"]);

const partido = z.object({
  id: z.number(),
  pareja1: nombre,
  pareja2: nombre,
  ganador: z.union([z.literal(1), z.literal(2)]).nullable(),
  resultado: z.string().max(60).nullable(),
  horario: z.iso.datetime({ offset: true }).nullable().catch(null),
  cancha: z.string().max(80).nullable(),
});

const cuadro = z.object({
  id: z.number(),
  fechaId: z.string(),
  categoriaId: z.string(),
  rama,
  categoria: z.string(),
  estado: z.enum(["publicado", "en_juego", "finalizado"]),
  formato: z.enum(["zonas_y_llave", "eliminacion"]),
  clasifican: z.number().int(),
  zonas: z.array(
    z.object({
      nombre: z.string(),
      posiciones: z.array(
        z.object({
          pareja: nombre,
          jugados: z.number(),
          ganados: z.number(),
          sets: z.number(),
          games: z.number(),
        }),
      ),
      partidos: z.array(partido),
    }),
  ),
  llave: z.array(
    z.object({
      ronda: z.string(),
      texto: z.string(),
      partidos: z.array(partido.extend({ libre: z.boolean() })),
    }),
  ),
});

const respuestaCuadros = z.object({ fechas: z.array(fechaPublica), cuadros: z.array(cuadro) });

const instancia = z.enum(["campeon", "finalista", "semis", "cuartos", "octavos", "zona"]);
const respuestaRanking = z.object({
  fechas: z.array(fechaPublica),
  categorias: z.array(
    z.object({
      categoriaId: z.string(),
      rama,
      categoria: z.string(),
      jugadores: z.array(
        z.object({
          posicion: z.number().int(),
          nombre,
          total: z.number(),
          porFecha: z.record(z.string(), z.object({ puntos: z.number(), instancia })),
        }),
      ),
    }),
  ),
});

export type CuadrosPublicos = z.infer<typeof respuestaCuadros>;
export type CuadroPublico = CuadrosPublicos["cuadros"][number];
export type PartidoPublico = z.infer<typeof partido>;
export type RankingPublico = z.infer<typeof respuestaRanking>;

export const leerCuadros = (json: unknown): CuadrosPublicos | null => {
  const r = respuestaCuadros.safeParse(json);
  return r.success ? r.data : null;
};

export const leerRanking = (json: unknown): RankingPublico | null => {
  const r = respuestaRanking.safeParse(json);
  return r.success ? r.data : null;
};

export const INSTANCIA_CORTA: Record<z.infer<typeof instancia>, string> = {
  campeon: "Campeón",
  finalista: "Final",
  semis: "Semi",
  cuartos: "Cuartos",
  octavos: "Octavos",
  zona: "Zona",
};

export const nombreCategoria = (r: "caballeros" | "damas", etiqueta: string) =>
  `${r === "caballeros" ? "Caballeros" : "Damas"} ${etiqueta}`;

const hora = new Intl.DateTimeFormat("es-AR", {
  timeZone: "America/Argentina/Catamarca",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});
export const formatearHorario = (iso: string) => hora.format(new Date(iso));
