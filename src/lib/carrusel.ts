/**
 * Repite la lista hasta tener al menos `minimo` elementos, para que media cinta
 * cubra pantallas anchas aunque haya pocos auspiciantes. Devuelve vacío si no hay ninguno.
 */
export function rellenarCinta<T>(items: T[], minimo = 8): T[] {
  if (items.length === 0) return [];
  const veces = Math.max(1, Math.ceil(minimo / items.length));
  return Array.from({ length: veces }, () => items).flat();
}
