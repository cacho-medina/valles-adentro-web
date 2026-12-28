/**
 * Auspiciantes del circuito, en el orden en que aparecen en el carrusel.
 *
 * Para sumar uno:
 * 1. Guardá el logo en `src/assets/img/auspiciantes/` (ver LEEME.md ahí).
 * 2. Importalo arriba y agregá una entrada con `nombre`, `logo` y, si tiene, `url`.
 *    Si el logo es blanco, agregá `fondo: "oscuro"` para que se vea.
 *
 * Si la lista queda vacía, la sección no se muestra.
 */
import dev0 from "@/assets/img/auspiciantes/dev0.svg";
import hakaShoes from "@/assets/img/auspiciantes/haka-shoes.png";
import jjjStore from "@/assets/img/auspiciantes/jjj-store.png";
import koiStudio from "@/assets/img/auspiciantes/koi-studio.png";
import type { Auspiciante } from "./types";

export const auspiciantes: Auspiciante[] = [
  { nombre: "JJJ Store", logo: jjjStore, url: "https://jjjstore.vercel.app" },
  { nombre: "Haka Shoes", logo: hakaShoes, url: "https://www.hakashoes.com.ar" },
  {
    nombre: "Koi Studio",
    logo: koiStudio,
    url: "https://www.koistudio.com.ar",
    fondo: "oscuro",
  },
  { nombre: "dev0", logo: dev0, url: "https://www.joaquinmedina.com.ar" },
];
