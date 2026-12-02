/**
 * URL pública del sitio. Se puede cambiar sin tocar código con NEXT_PUBLIC_SITE_URL
 * (por ejemplo en las variables de entorno de Vercel).
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://vallesadentro.joaquinmedina.com.ar"
).replace(/\/$/, "");
