import type { StaticImageData } from "next/image";

export type FechaId = "ene" | "feb" | "mar";
export type Rama = "caballeros" | "damas";

export interface Foto {
  src: StaticImageData;
  alt: string;
  /** true mientras sea una imagen de reemplazo */
  placeholder?: boolean;
  /** object-position CSS */
  posicion?: string;
}

export interface Fecha {
  id: FechaId;
  numero: string; // "01"
  mes: string; // "Enero"
  /** días ISO (YYYY-MM-DD) */
  dias: string[];
  nota: string;
  foto: Foto;
  /**
   * Si se aceptan inscripciones para esta fecha. Se abren de a una: cuando termina
   * una, la organización abre la siguiente desde el panel (que pisa este valor).
   */
  inscripcionAbierta: boolean;
}

export interface Sede {
  id: string;
  nombre: string;
  nombreCorto: string;
  /** null = a confirmar */
  direccion: string | null;
  mapsUrl: string | null;
  foto: Foto;
}

export interface Nivel {
  id: string; // "8va"
  etiqueta: string; // "8va" | "Principiantes"
  descripcion: string;
}

export interface Categoria {
  rama: Rama;
  nombre: string;
  niveles: Nivel[];
  fotos: Foto[];
}

export interface Premio {
  titulo: string;
  descripcion: string;
  foto: Foto;
}

export interface Organizador {
  nombre: string;
  /** Formato internacional sin "+" ni espacios, p. ej. 5493813466538 */
  whatsapp: string;
  telefonoVisible: string;
}

export interface DatosPago {
  /** Precio por jugador y por fecha, en pesos (la pareja paga el doble). null = a confirmar */
  precioPorFecha: number | null;
  alias: string | null;
  cbu: string | null;
  titular: string | null;
  banco: string | null;
}

export interface Torneo {
  nombre: string;
  subtitulo: string;
  temporada: string;
  lema: string;
  descripcion: string;
  lugar: { ciudad: string; provincia: string; region: string };
  /** Inicio de la primera fecha, ISO con zona horaria */
  inicio: string;
  fechas: Fecha[];
  sedes: Sede[];
  categorias: Categoria[];
  premios: Premio[];
  pago: DatosPago;
  organizadores: Organizador[];
  fotos: {
    hero: Foto;
    energia: Foto;
    categoriasDefault: Foto;
    cardones: Foto;
    quebrada: Foto;
    /** Fondo de la cuenta regresiva del final del home. */
    cta: Foto;
  };
}

export interface Auspiciante {
  nombre: string;
  /** Logo importado de `src/assets/img/auspiciantes`. null = muestra el nombre */
  logo: StaticImageData | null;
  /** Sitio o red de la marca; null = sin link */
  url: string | null;
  /** true mientras sea un lugar de reserva */
  placeholder?: boolean;
  /** "oscuro" para logos blancos: la tarjeta va oscura en lugar de clara */
  fondo?: "claro" | "oscuro";
}
