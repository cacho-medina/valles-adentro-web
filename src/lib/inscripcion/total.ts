/** El precio del torneo es por jugador y por fecha; cada pareja paga el de sus dos jugadores. */
export const JUGADORES_POR_PAREJA = 2;

/** Total que paga la pareja. Devuelve null si el precio todavía no está definido. */
export function calcularTotal(
  precioPorJugador: number | null,
  cantidadFechas: number,
): number | null {
  if (precioPorJugador === null) return null;
  return precioPorJugador * JUGADORES_POR_PAREJA * Math.max(0, cantidadFechas);
}
