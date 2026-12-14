/** Qué pasó con la inscripción al confirmarla, según la respuesta de `/api/inscripciones`. */
export interface ResultadoInscripcion {
  /** false: no quedó en el panel (no está conectado o no respondió); vale el WhatsApp. */
  guardada: boolean;
  estado: "pendiente" | "en_espera";
  /** Fechas sin lugar en la categoría (por eso queda en lista de espera). */
  fechasSinCupo: string[];
}

export function leerResultado(cuerpo: unknown): ResultadoInscripcion {
  const c = (cuerpo ?? {}) as Partial<ResultadoInscripcion>;
  return {
    guardada: c.guardada !== false,
    estado: c.estado === "en_espera" ? "en_espera" : "pendiente",
    fechasSinCupo: Array.isArray(c.fechasSinCupo) ? c.fechasSinCupo : [],
  };
}

/** Lista legible: "Enero", "Enero y Febrero", "Enero, Febrero y Marzo". */
export function unirConY(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} y ${items[items.length - 1]}`;
}

/** Mensaje cuando alguno de los jugadores ya está anotado en esa categoría y fecha. */
export function textoYaInscripto(nombres: [string, string], cuales: number[], meses: string[]) {
  const quienes = cuales.filter((n) => n === 1 || n === 2).map((n) => nombres[n - 1]);
  const sujeto = quienes.length
    ? quienes.length === 2
      ? `${unirConY(quienes)} ya están anotados`
      : `${quienes[0]} ya está anotado/a`
    : "Uno de los jugadores ya está anotado";
  const cuando = meses.length ? ` para ${unirConY(meses)}` : "";
  return `${sujeto} en esta categoría${cuando}. Si es un error, escribile a la organización por WhatsApp.`;
}
