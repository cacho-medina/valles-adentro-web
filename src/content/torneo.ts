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
import { pexels } from "./pexels";

import urna from "@/assets/img/valle/urna.webp";
import pachamama from "@/assets/img/valle/pachamama.webp";
import totem from "@/assets/img/valle/totem.webp";
import cardones from "@/assets/img/valle/cardones.webp";
import quebrada from "@/assets/img/valle/quebrada.webp";

import sedeYokavil from "@/assets/img/fotos/sede-yokavil.webp";
import sedeIllanes from "@/assets/img/fotos/sede-illanes.webp";
import canchaCta from "@/assets/img/fotos/cancha-cta.webp";
import cab2 from "@/assets/img/fotos/caballeros-2.webp";
import dam1 from "@/assets/img/fotos/damas-1.webp";
import dam2 from "@/assets/img/fotos/damas-2.webp";

// Premios: imágenes que mandó la organización.
import premioTrofeos from "@/assets/img/premios/trofeos.webp";
import premioIndumentaria from "@/assets/img/premios/indumentaria.webp";
import premioEfectivo from "@/assets/img/premios/premio-efectivo.webp";

// Fotos de stock (Pexels) donde todavía no hay fotos propias.
const stock = {
  caballeros: pexels(37978999, 2400, 1600),
  energia: pexels(34079995, 2400, 1600),
  categorias: pexels(40775997, 2400, 1600),
  caballeros6ta: pexels(38031043, 2400, 1600),
  caballeros5ta: pexels(40136712, 2400, 3600),
  damas7ma: pexels(35248475, 2400, 3600),
  damas6ta: pexels(35248338, 2400, 3600),
  sorpresa: pexels(1303087, 2400, 1600),
};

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
      inscripcionAbierta: true,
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
      inscripcionAbierta: false,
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
      inscripcionAbierta: false,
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
      foto: {
        src: sedeYokavil,
        alt: "Cancha al aire libre del Complejo Yokavil, rodeada de árboles",
      },
    },
    {
      id: "illanes",
      nombre: "Illanes Pádel",
      nombreCorto: "Illanes",
      direccion: null,
      mapsUrl: null,
      foto: {
        src: sedeIllanes,
        alt: "Partido en la cancha techada de Illanes Pádel, con público mirando",
      },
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
        {
          src: stock.caballeros,
          alt: "Dos jugadores de pádel disputando un punto en una cancha azul",
        },
        { src: cab2, alt: "Jugadores de pádel posando juntos después de un torneo" },
        {
          src: stock.caballeros6ta,
          alt: "Jugador de pádel de remera blanca esperando la pelota en una cancha azul",
        },
        {
          src: stock.caballeros5ta,
          alt: "Dos jugadores de pádel saltando a la red para pegarle a la pelota",
        },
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
        { src: dam1, alt: "Jugadora de damas devolviendo de revés en la cancha de Yokavil" },
        { src: dam2, alt: "Jugadora de damas en la red durante un partido nocturno" },
        {
          src: stock.damas7ma,
          alt: "Jugadora de pádel preparando un golpe en una cancha azul techada",
        },
        { src: stock.damas6ta, alt: "Jugadora de pádel volea en la red de una cancha techada" },
      ],
    },
  ],

  premios: [
    {
      titulo: "Trofeos",
      descripcion: "Para campeones y subcampeones de cada categoría, de damas y de caballeros.",
      foto: {
        src: premioTrofeos,
        alt: "Trofeos de campeona y subcampeona de Valle Adentro, 1ra fecha, enero",
      },
    },
    {
      titulo: "Indumentaria",
      descripcion: "Remera y short oficiales del circuito, para damas y caballeros.",
      foto: {
        src: premioIndumentaria,
        alt: "Remera crema con verde y naranja y shorts de dama y de caballero de Valle Adentro",
      },
    },
    {
      titulo: "Efectivo",
      descripcion: "$100.000 para la pareja campeona, en cada fecha.",
      foto: { src: premioEfectivo, alt: "Placa de premio campeones de $100.000 de Valle Adentro" },
    },
    {
      titulo: "Premio sorpresa",
      descripcion: "Entradas para el festival La Reina del Yokavil.",
      foto: { src: stock.sorpresa, alt: "Cajas de regalo con moños sobre una mesa de madera" },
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
    energia: {
      src: stock.energia,
      alt: "Jugadoras de pádel en plena volea en una cancha al aire libre",
    },
    categoriasDefault: {
      src: stock.categorias,
      alt: "Pelotas de pádel sobre una cancha azul al sol",
    },
    cardones: { src: cardones, alt: "Cardones y cerros de los Valles Calchaquíes" },
    quebrada: {
      src: quebrada,
      alt: "Quebrada con álamos y río en Santa María",
      posicion: "50% 55%",
    },
    cta: {
      src: canchaCta,
      alt: "Cancha de pádel al aire libre entre árboles, con paredes de vidrio",
      posicion: "50% 70%",
    },
  },
};
