import type { MetadataRoute } from "next";
import { torneo } from "@/content/torneo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${torneo.nombre} — ${torneo.subtitulo}`,
    short_name: torneo.nombre,
    description: torneo.descripcion,
    start_url: "/",
    display: "standalone",
    background_color: "#140B10",
    theme_color: "#140B10",
    lang: "es-AR",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
