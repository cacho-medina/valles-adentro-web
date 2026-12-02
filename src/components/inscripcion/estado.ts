import type { FechaId, Rama } from "@/content/types";
import { jugadorSchema } from "@/lib/inscripcion/schema";

export type Paso = 1 | 2 | 3 | 4;
export type Campo = "nombre" | "dni" | "whatsapp" | "localidad";
export type JugadorForm = Record<Campo, string>;
export type Errores = Partial<Record<Campo, string>>;

export interface Estado {
  paso: Paso;
  fechas: FechaId[];
  rama: Rama | null;
  nivel: string | null;
  jugadores: [JugadorForm, JugadorForm];
  activo: 0 | 1;
  /** Se marcan los errores de un jugador recién después de intentar avanzar. */
  intentado: [boolean, boolean];
  comentarios: string;
  modal: boolean;
  aviso: string;
}

const vacio = (): JugadorForm => ({ nombre: "", dni: "", whatsapp: "", localidad: "" });

export function estadoInicial(fechas: FechaId[] = []): Estado {
  return {
    paso: 1,
    fechas,
    rama: null,
    nivel: null,
    jugadores: [vacio(), vacio()],
    activo: 0,
    intentado: [false, false],
    comentarios: "",
    modal: false,
    aviso: "",
  };
}

export function erroresJugador(j: JugadorForm): Errores {
  const r = jugadorSchema.safeParse(j);
  if (r.success) return {};
  const e: Errores = {};
  for (const issue of r.error.issues) {
    const campo = issue.path[0] as Campo;
    if (!e[campo]) e[campo] = issue.message;
  }
  return e;
}

export const jugadorValido = (j: JugadorForm) => Object.keys(erroresJugador(j)).length === 0;

export type Accion =
  | { tipo: "toggleFecha"; id: FechaId; orden: FechaId[] }
  | { tipo: "todasFechas"; orden: FechaId[] }
  | { tipo: "rama"; rama: Rama }
  | { tipo: "nivel"; nivel: string }
  | { tipo: "campo"; i: 0 | 1; campo: Campo; valor: string }
  | { tipo: "activar"; i: 0 | 1 }
  | { tipo: "comentarios"; valor: string }
  | { tipo: "irA"; paso: Paso }
  | { tipo: "siguiente" }
  | { tipo: "atras" }
  | { tipo: "cerrarModal" }
  | { tipo: "confirmado" }
  | { tipo: "aviso"; texto: string }
  | { tipo: "restaurar"; estado: Estado };

export function reducer(s: Estado, a: Accion): Estado {
  switch (a.tipo) {
    case "toggleFecha": {
      const set = new Set(s.fechas);
      if (set.has(a.id)) set.delete(a.id);
      else set.add(a.id);
      return { ...s, fechas: a.orden.filter((f) => set.has(f)), aviso: "" };
    }
    case "todasFechas":
      return { ...s, fechas: s.fechas.length === a.orden.length ? [] : [...a.orden], aviso: "" };
    case "rama":
      return { ...s, rama: a.rama, nivel: s.rama === a.rama ? s.nivel : null, aviso: "" };
    case "nivel":
      return { ...s, nivel: a.nivel, aviso: "" };
    case "campo": {
      const jugadores = [...s.jugadores] as Estado["jugadores"];
      jugadores[a.i] = { ...jugadores[a.i], [a.campo]: a.valor };
      return { ...s, jugadores };
    }
    case "activar":
      return { ...s, activo: a.i, aviso: "" };
    case "comentarios":
      return { ...s, comentarios: a.valor };
    case "irA":
      return a.paso < s.paso ? { ...s, paso: a.paso, aviso: "", modal: false } : s;
    case "atras":
      if (s.paso === 3 && s.activo === 1) return { ...s, activo: 0, aviso: "" };
      return s.paso > 1 && s.paso < 4 ? { ...s, paso: (s.paso - 1) as Paso, aviso: "" } : s;
    case "siguiente":
      return siguiente(s);
    case "cerrarModal":
      return { ...s, modal: false };
    case "confirmado":
      return { ...s, modal: false, paso: 4, aviso: "" };
    case "aviso":
      return { ...s, aviso: a.texto };
    case "restaurar":
      return { ...a.estado, modal: false, aviso: "" };
  }
}

function siguiente(s: Estado): Estado {
  if (s.paso === 1) {
    return s.fechas.length
      ? { ...s, paso: 2, aviso: "" }
      : { ...s, aviso: "Elegí al menos una fecha para seguir." };
  }
  if (s.paso === 2) {
    if (!s.rama) return { ...s, aviso: "Elegí Caballeros o Damas." };
    if (!s.nivel) return { ...s, aviso: "Elegí el nivel de la categoría." };
    return { ...s, paso: 3, activo: 0, aviso: "" };
  }
  if (s.paso === 3) {
    const intentado = [...s.intentado] as Estado["intentado"];
    intentado[s.activo] = true;
    if (s.activo === 0) {
      return jugadorValido(s.jugadores[0])
        ? { ...s, intentado, activo: 1, aviso: "" }
        : { ...s, intentado, aviso: "Completá los datos del jugador/a 1." };
    }
    const ok0 = jugadorValido(s.jugadores[0]);
    const ok1 = jugadorValido(s.jugadores[1]);
    if (ok0 && ok1) {
      if (s.jugadores[0].dni.replace(/\D/g, "") === s.jugadores[1].dni.replace(/\D/g, "")) {
        return { ...s, intentado: [true, true], aviso: "Los dos jugadores tienen el mismo DNI." };
      }
      return { ...s, intentado: [true, true], modal: true, aviso: "" };
    }
    if (!ok1) return { ...s, intentado, aviso: "Completá los datos del jugador/a 2." };
    return { ...s, intentado: [true, true], activo: 0, aviso: "Revisá los datos del jugador/a 1." };
  }
  return s;
}
