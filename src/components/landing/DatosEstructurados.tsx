import { SITE_URL } from "@/content/sitio";
import { torneo } from "@/content/torneo";

/** JSON-LD: un SportsEvent por fecha del circuito, para buscadores. */
export function DatosEstructurados({
  precio = torneo.pago.precioPorFecha,
}: {
  /** Pesos. Viene del panel cuando está conectado. */
  precio?: number | null;
}) {
  const lugar = {
    "@type": "Place",
    name: `${torneo.lugar.ciudad}, ${torneo.lugar.provincia}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: torneo.lugar.ciudad,
      addressRegion: torneo.lugar.provincia,
      addressCountry: "AR",
    },
  };
  const organizador = { "@type": "Organization", name: torneo.nombre, url: SITE_URL };

  const eventos = torneo.fechas.map((f) => ({
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: `${torneo.nombre} — Fecha ${f.numero} (${f.mes})`,
    description: `${torneo.subtitulo} en ${torneo.lugar.ciudad}. ${f.nota}.`,
    sport: "Padel",
    startDate: f.dias[0],
    endDate: f.dias[f.dias.length - 1],
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: lugar,
    organizer: organizador,
    image: [`${SITE_URL}/opengraph-image.jpg`],
    url: `${SITE_URL}/inscripcion?fecha=${f.id}`,
    ...(precio !== null && {
      offers: {
        "@type": "Offer",
        price: precio,
        priceCurrency: "ARS",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/inscripcion?fecha=${f.id}`,
      },
    }),
  }));

  return (
    <script
      type="application/ld+json"
      // Escapar "<" evita cerrar el <script> desde el contenido.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(eventos).replace(/</g, "\\u003c") }}
    />
  );
}
