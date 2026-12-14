/**
 * Conexión con el panel de gestión. Solo para el servidor: usa la clave de la API.
 *
 * Variables: `PANEL_URL` (sin barra final) y `PANEL_API_KEY` (la misma que en el panel).
 * Sin `PANEL_URL`, el sitio funciona como antes: datos fijos de `torneo.ts`
 * y la inscripción se confirma por WhatsApp.
 */
import { cacheLife, cacheTag } from "next/cache";
import type { Inscripcion } from "@/lib/inscripcion/schema";
import { leerCuadros, leerRanking, type CuadrosPublicos, type RankingPublico } from "./en-juego";
import { leerEstadoPanel, respuestaInscripcion, type EstadoPanel } from "./estado";

export const TAG_PANEL = "panel-torneo";

const urlPanel = () => process.env.PANEL_URL?.replace(/\/+$/, "") || null;

export const panelConfigurado = () => Boolean(urlPanel() && process.env.PANEL_API_KEY);

/** Precio, datos bancarios, direcciones y cupos. null si el panel no responde. */
export async function obtenerEstadoPanel(): Promise<EstadoPanel | null> {
  "use cache";
  cacheTag(TAG_PANEL);
  cacheLife("minutes");
  const base = urlPanel();
  if (!base) return null;
  try {
    const res = await fetch(`${base}/api/public/torneo`, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) return null;
    return leerEstadoPanel(await res.json());
  } catch {
    return null;
  }
}

async function pedir<T>(ruta: string, leer: (json: unknown) => T | null): Promise<T | null> {
  const base = urlPanel();
  if (!base) return null;
  try {
    const res = await fetch(`${base}${ruta}`, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) return null;
    return leer(await res.json());
  } catch {
    return null;
  }
}

/** Cuadros publicados con zonas, posiciones y llave. null si el panel no responde. */
export async function obtenerCuadros(): Promise<CuadrosPublicos | null> {
  "use cache";
  cacheTag(TAG_PANEL);
  cacheLife("minutes");
  return pedir("/api/public/cuadros", leerCuadros);
}

/** Ranking del circuito por categoría. null si el panel no responde. */
export async function obtenerRanking(): Promise<RankingPublico | null> {
  "use cache";
  cacheTag(TAG_PANEL);
  cacheLife("minutes");
  return pedir("/api/public/ranking", leerRanking);
}

export type ResultadoEnvio =
  | { tipo: "guardada"; id: number; estado: "pendiente" | "en_espera"; fechasSinCupo: string[] }
  | { tipo: "rechazada"; status: number; error: string; jugadores?: number[]; fechas?: string[] }
  | { tipo: "sin_panel" };

/** Manda la inscripción al panel. `sin_panel` si no está configurado o no respondió. */
export async function enviarAlPanel(datos: Inscripcion): Promise<ResultadoEnvio> {
  const base = urlPanel();
  const clave = process.env.PANEL_API_KEY;
  if (!base || !clave) return { tipo: "sin_panel" };
  try {
    const res = await fetch(`${base}/api/public/inscripciones`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": clave },
      body: JSON.stringify(datos),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    const cuerpo = respuestaInscripcion.safeParse(await res.json().catch(() => null));
    if (!cuerpo.success || res.status >= 500 || res.status === 401) {
      console.error(`[panel] respuesta inesperada al inscribir: ${res.status}`);
      return { tipo: "sin_panel" };
    }
    if (cuerpo.data.ok) {
      const { id, estado, fechasSinCupo } = cuerpo.data;
      return { tipo: "guardada", id, estado, fechasSinCupo };
    }
    const { error, jugadores, fechas } = cuerpo.data;
    return { tipo: "rechazada", status: res.status, error, jugadores, fechas };
  } catch (error) {
    console.error("[panel] no respondió al inscribir:", (error as Error).name);
    return { tipo: "sin_panel" };
  }
}
