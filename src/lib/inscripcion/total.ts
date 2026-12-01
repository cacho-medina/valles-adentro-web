/** Total por pareja. Devuelve null si el precio todavía no está definido. */
export function calcularTotal(
  precioPorFecha: number | null,
  cantidadFechas: number,
): number | null {
  if (precioPorFecha === null) return null;
  return precioPorFecha * Math.max(0, cantidadFechas);
}
