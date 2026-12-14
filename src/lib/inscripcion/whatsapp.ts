import type { Torneo } from "@/content/types";
import type { Inscripcion } from "./schema";

/** Mensaje que la pareja envía a la organización junto con el comprobante. */
export function mensajeInscripcion(
  ins: Inscripcion,
  torneo: Torneo,
  opciones: { enEspera?: boolean } = {},
): string {
  const [j1, j2] = ins.jugadores;
  const categoria = torneo.categorias.find((c) => c.rama === ins.rama);
  const nivel = categoria?.niveles.find((n) => n.id === ins.nivel)?.etiqueta ?? ins.nivel;
  const meses = ins.fechas
    .map((id) => torneo.fechas.find((f) => f.id === id)?.mes)
    .filter(Boolean)
    .join(", ");

  const lineas = [
    opciones.enEspera
      ? `¡Hola! Nos anotamos en ${torneo.nombre} – ${torneo.subtitulo} y quedamos en lista de espera.`
      : `¡Hola! Les envío el comprobante de inscripción a ${torneo.nombre} – ${torneo.subtitulo}.`,
    `Pareja: ${j1.nombre} / ${j2.nombre}`,
    `Categoría: ${categoria?.nombre ?? ins.rama} ${nivel}`,
    `Fechas: ${meses}`,
    `DNI: ${j1.dni} / ${j2.dni}`,
    `WhatsApp: ${j1.whatsapp} / ${j2.whatsapp}`,
  ];
  const localidades = [j1.localidad, j2.localidad].filter(Boolean);
  if (localidades.length) lineas.push(`Localidad: ${j1.localidad || "-"} / ${j2.localidad || "-"}`);
  if (ins.comentarios) lineas.push(`Comentarios: ${ins.comentarios}`);
  return lineas.join("\n");
}

export function urlWhatsapp(numero: string, mensaje?: string): string {
  const base = `https://wa.me/${numero}`;
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base;
}
