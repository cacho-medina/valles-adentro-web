import type { StaticImageData } from "next/image";

/**
 * Foto de stock servida desde el CDN de Pexels (licencia libre, sin atribución obligatoria).
 * Devuelve la misma forma que un import estático para que `Foto` no cambie.
 * Next la optimiza y la cachea en Vercel; ver `images.remotePatterns` en next.config.ts.
 * Para pasarla a archivo local, bajala a src/assets/img y reemplazá el llamado por un import.
 */
export function pexels(id: number, ancho: number, alto: number): StaticImageData {
  return {
    src: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2400`,
    width: ancho,
    height: alto,
  };
}
