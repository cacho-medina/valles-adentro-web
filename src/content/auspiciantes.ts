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
import brunaNails from "@/assets/img/auspiciantes/bruna-nails.png";
import cielosDelOeste from "@/assets/img/auspiciantes/cielos-del-oeste.png";
import dev0 from "@/assets/img/auspiciantes/dev0.svg";
import diegoFlores from "@/assets/img/auspiciantes/diego-flores.png";
import hakaShoes from "@/assets/img/auspiciantes/haka-shoes.png";
import jjjStore from "@/assets/img/auspiciantes/jjj-store.png";
import koiStudio from "@/assets/img/auspiciantes/koi-studio.png";
import ofelia from "@/assets/img/auspiciantes/ofelia.png";
import powerFitness from "@/assets/img/auspiciantes/power-fitness.png";
import renace from "@/assets/img/auspiciantes/renace.png";
import tmc from "@/assets/img/auspiciantes/tmc.png";
import tropiClub from "@/assets/img/auspiciantes/tropi-club.png";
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
  // Logos que mandó la organización el 30/12. Falta el link de cada uno (su Instagram).
  { nombre: "Power Fitness", logo: powerFitness, url: null, fondo: "oscuro" },
  { nombre: "Cielos del Oeste", logo: cielosDelOeste, url: null, fondo: "oscuro" },
  { nombre: "Diego Flores", logo: diegoFlores, url: null },
  { nombre: "Ofelia", logo: ofelia, url: null, fondo: "oscuro" },
  { nombre: "Renace", logo: renace, url: null, fondo: "oscuro" },
  { nombre: "Tropi Club", logo: tropiClub, url: null, fondo: "oscuro" },
  { nombre: "TMC", logo: tmc, url: null, fondo: "oscuro" },
  { nombre: "Bruna Nails", logo: brunaNails, url: null },
  { nombre: "dev0", logo: dev0, url: "https://www.joaquinmedina.com.ar" },
];
