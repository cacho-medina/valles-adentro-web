/**
 * Auspiciantes del circuito, en el orden en que aparecen en el carrusel.
 *
 * Para sumar uno:
 * 1. Guardá el logo en `src/assets/img/auspiciantes/` (ver LEEME.md ahí).
 * 2. Importalo arriba y agregá una entrada con `nombre`, `logo` y, si tiene, `url`.
 * 3. Borrá las entradas con `placeholder: true`.
 *
 * Si la lista queda vacía, la sección no se muestra.
 */
import type { Auspiciante } from "./types";

// import bodegaEjemplo from "@/assets/img/auspiciantes/bodega-ejemplo.png";

export const auspiciantes: Auspiciante[] = Array.from({ length: 6 }, (_, i) => ({
  nombre: `Auspiciante ${i + 1}`,
  logo: null,
  url: null,
  placeholder: true,
}));
