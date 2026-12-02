import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/sitio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/inscripcion`, changeFrequency: "weekly", priority: 0.8 },
  ];
}
