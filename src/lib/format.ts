const MESES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

const ars = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

/** 15000 → "$ 15.000" */
export function formatARS(monto: number): string {
  return ars.format(monto).replace(/ /g, " ");
}

/** Día del mes de una fecha ISO "YYYY-MM-DD", sin depender de la zona horaria. */
function dia(iso: string): number {
  return Number(iso.slice(8, 10));
}
function mes(iso: string): number {
  return Number(iso.slice(5, 7)) - 1;
}

/** ["2027-01-07", …, "2027-01-10"] → "7—10" */
export function rangoDias(dias: string[]): string {
  if (dias.length === 0) return "";
  const a = dia(dias[0]);
  const b = dia(dias[dias.length - 1]);
  return a === b ? String(a) : `${a}—${b}`;
}

/** ["2027-01-07", "2027-01-08"] → "7 y 8 de enero" */
export function listaDias(dias: string[]): string {
  if (dias.length === 0) return "";
  const nums = dias.map(dia);
  const texto =
    nums.length === 1 ? `${nums[0]}` : `${nums.slice(0, -1).join(", ")} y ${nums[nums.length - 1]}`;
  return `${texto} de ${MESES[mes(dias[0])]}`;
}

/** Solo dígitos */
export function soloDigitos(valor: string): string {
  return valor.replace(/\D/g, "");
}
