/**
 * Contenido del torneo.
 *
 * Fuente única de datos del sitio. Cuando exista el panel de gestión,
 * este archivo se reemplaza por una llamada a su API con la misma forma (`Torneo`).
 *
 * Los valores `null` son datos A CONFIRMAR: la UI los muestra como pendientes.
 * Las fotos con `placeholder: true` deben reemplazarse por fotos reales.
 */
import type { Torneo } from "./types";

import urna from "@/assets/img/valle/urna.webp";
import pachamama from "@/assets/img/valle/pachamama.webp";
import totem from "@/assets/img/valle/totem.webp";
import cardones from "@/assets/img/valle/cardones.webp";
import quebrada from "@/assets/img/valle/quebrada.webp";

import parejaJugando from "@/assets/img/placeholders/pareja-jugando.webp";
import canchaYokavil from "@/assets/img/placeholders/cancha-yokavil.webp";
import canchaIllanes from "@/assets/img/placeholders/cancha-illanes.webp";
import jugadorAccion from "@/assets/img/placeholders/jugador-accion.webp";
import cab1 from "@/assets/img/placeholders/caballeros-1.webp";
import cab2 from "@/assets/img/placeholders/caballeros-2.webp";
import cab3 from "@/assets/img/placeholders/caballeros-3.webp";
import dam1 from "@/assets/img/placeholders/damas-1.webp";
import dam2 from "@/assets/img/placeholders/damas-2.webp";
import dam3 from "@/assets/img/placeholders/damas-3.webp";
import premioTrofeos from "@/assets/img/placeholders/premio-trofeos.webp";
import premioRemeras from "@/assets/img/placeholders/premio-remeras.webp";
import premioEfectivo from "@/assets/img/placeholders/premio-efectivo.webp";
import premioSorpresa from "@/assets/img/placeholders/premio-sorpresa.webp";

export const torneo: Torneo = {
  nombre: "Valle Adentro",
  subtitulo: "Circuito de Pádel de Verano",
  temporada: "Verano 2027",
  lema: "Una pasión que hace vibrar a nuestra tierra",
  descripcion:
    "Tres torneos, una temporada. El pádel se juega entre cerros, cardones y río en Santa María, Catamarca, el corazón de los Valles Calchaquíes.",
  lugar: { ciudad: "Santa María", provincia: "Catamarca", region: "Valles Calchaquíes" },
  inicio: "2027-01-07T08:00:00-03:00",

  fechas: [
    {
      id: "ene",
      numero: "01",
      mes: "Enero",
      dias: ["2027-01-07", "2027-01-08", "2027-01-09", "2027-01-10"],
      nota: "Apertura de temporada · premio sorpresa",
      foto: {
        src: urna,
        alt: "Monumento con la urna santamariana en Santa María",
        posicion: "50% 40%",
      },
    },
    {
      id: "feb",
      numero: "02",
      mes: "Febrero",
      dias: ["2027-02-11", "2027-02-12", "2027-02-13", "2027-02-14"],
      nota: "Pleno verano vallisto · premio sorpresa",
      foto: {
        src: pachamama,
        alt: "Escultura de la Pachamama en la entrada de Santa María",
        posicion: "55% 30%",
      },
    },
    {
      id: "mar",
      numero: "03",
      mes: "Marzo",
      dias: ["2027-03-11", "2027-03-12", "2027-03-13", "2027-03-14"],
      nota: "Cierre de temporada · premio sorpresa",
      foto: { src: totem, alt: "Escultura de piedra con grecas calchaquíes", posicion: "50% 35%" },
    },
  ],

  sedes: [
    {
      id: "yokavil",
      nombre: "Complejo Yokavil",
      nombreCorto: "Yokavil",
      direccion: null,
      mapsUrl: null,
      foto: { src: canchaYokavil, alt: "Cancha del Complejo Yokavil", placeholder: true },
    },
    {
      id: "illanes",
      nombre: "Illanes Pádel",
      nombreCorto: "Illanes",
      direccion: null,
      mapsUrl: null,
      foto: { src: canchaIllanes, alt: "Cancha de Illanes Pádel", placeholder: true },
    },
  ],

  categorias: [
    {
      rama: "caballeros",
      nombre: "Caballeros",
      niveles: [
        { id: "8va", etiqueta: "8va", descripcion: "Primeros torneos" },
        { id: "7ma", etiqueta: "7ma", descripcion: "Nivel intermedio" },
        { id: "6ta", etiqueta: "6ta", descripcion: "Intermedio-avanzado" },
        { id: "5ta", etiqueta: "5ta", descripcion: "Nivel avanzado" },
      ],
      fotos: [
        { src: cab1, alt: "Jugador de la rama caballeros", placeholder: true },
        { src: cab2, alt: "Jugador de la rama caballeros", placeholder: true },
        { src: cab3, alt: "Jugador de la rama caballeros", placeholder: true },
      ],
    },
    {
      rama: "damas",
      nombre: "Damas",
      niveles: [
        { id: "principiantes", etiqueta: "Principiantes", descripcion: "Para quienes arrancan" },
        { id: "8va", etiqueta: "8va", descripcion: "Primeros torneos" },
        { id: "7ma", etiqueta: "7ma", descripcion: "Nivel intermedio" },
        { id: "6ta", etiqueta: "6ta", descripcion: "Intermedio-avanzado" },
      ],
      fotos: [
        { src: dam1, alt: "Jugadora de la rama damas", placeholder: true },
        { src: dam2, alt: "Jugadora de la rama damas", placeholder: true },
        { src: dam3, alt: "Jugadora de la rama damas", placeholder: true },
      ],
    },
  ],

  premios: [
    {
      titulo: "Trofeos",
      descripcion: "Para los campeones de cada categoría.",
      foto: { src: premioTrofeos, alt: "Trofeos", placeholder: true },
    },
    {
      titulo: "Remeras",
      descripcion: "Remeras oficiales del circuito.",
      foto: { src: premioRemeras, alt: "Remeras", placeholder: true },
    },
    {
      titulo: "Efectivo",
      descripcion: "Premios en dinero en cada fecha.",
      foto: { src: premioEfectivo, alt: "Efectivo", placeholder: true },
    },
    {
      titulo: "Premio sorpresa",
      descripcion: "Uno distinto en cada fecha.",
      foto: { src: premioSorpresa, alt: "Premio sorpresa", placeholder: true },
    },
  ],

  pago: {
    precioPorFecha: null,
    alias: null,
    cbu: null,
    titular: null,
    banco: null,
  },

  organizadores: [
    { nombre: "Guada", whatsapp: "5493813466538", telefonoVisible: "381 346-6538" },
    { nombre: "Agucho", whatsapp: "5493816520590", telefonoVisible: "381 652-0590" },
  ],

  fotos: {
    hero: { src: cardones, alt: "Cardones y cerros de los Valles Calchaquíes" },
    energia: { src: parejaJugando, alt: "Pareja jugando pádel en el circuito", placeholder: true },
    categoriasDefault: {
      src: jugadorAccion,
      alt: "Jugador o jugadora en acción",
      placeholder: true,
    },
    cardones: { src: cardones, alt: "Cardones y cerros de los Valles Calchaquíes" },
    quebrada: {
      src: quebrada,
      alt: "Quebrada con álamos y río en Santa María",
      posicion: "50% 55%",
    },
  },
};
