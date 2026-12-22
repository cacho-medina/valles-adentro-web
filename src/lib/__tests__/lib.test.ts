import { describe, expect, it } from "vitest";
import { formatARS, listaDias, rangoDias } from "@/lib/format";
import { calcularTotal } from "@/lib/inscripcion/total";
import { inscripcionSchema } from "@/lib/inscripcion/schema";
import { mensajeInscripcion, urlWhatsapp } from "@/lib/inscripcion/whatsapp";
import { datosPagoFaltantes, pagoCompleto } from "@/lib/placeholders";
import type { Torneo } from "@/content/types";

const torneo = {
  nombre: "Valle Adentro",
  subtitulo: "Circuito de Pádel de Verano",
  fechas: [
    { id: "ene", mes: "Enero" },
    { id: "feb", mes: "Febrero" },
  ],
  categorias: [
    {
      rama: "damas",
      nombre: "Damas",
      niveles: [{ id: "principiantes", etiqueta: "Principiantes" }],
    },
  ],
} as unknown as Torneo;

const valida = {
  fechas: ["ene", "feb"],
  rama: "damas",
  nivel: "principiantes",
  jugadores: [
    { nombre: "Ana Pérez", dni: "30.123.456", whatsapp: "381 555-1234", localidad: "Santa María" },
    { nombre: "Lu Gómez", dni: "31123456", whatsapp: "3815556789" },
  ],
};

describe("format", () => {
  it("formatea pesos sin decimales", () => expect(formatARS(15000)).toBe("$ 15.000"));
  it("arma rango y lista de días", () => {
    const d = ["2027-01-07", "2027-01-08", "2027-01-09", "2027-01-10"];
    expect(rangoDias(d)).toBe("7—10");
    expect(listaDias(d)).toBe("7, 8, 9 y 10 de enero");
  });
});

describe("total", () => {
  it("multiplica por los 2 jugadores y por fechas", () =>
    expect(calcularTotal(15000, 3)).toBe(90000));
  it("devuelve null sin precio", () => expect(calcularTotal(null, 2)).toBeNull());
});

describe("schema", () => {
  it("acepta una inscripción válida y normaliza dígitos", () => {
    const r = inscripcionSchema.parse(valida);
    expect(r.jugadores[0].dni).toBe("30123456");
    expect(r.jugadores[0].whatsapp).toBe("3815551234");
  });
  it("rechaza nivel que no corresponde a la rama", () => {
    expect(inscripcionSchema.safeParse({ ...valida, nivel: "5ta" }).success).toBe(false);
  });
  it("rechaza nombre sin apellido y sin fechas", () => {
    const r = inscripcionSchema.safeParse({
      ...valida,
      fechas: [],
      jugadores: [{ ...valida.jugadores[0], nombre: "Ana" }, valida.jugadores[1]],
    });
    expect(r.success).toBe(false);
  });
});

describe("whatsapp", () => {
  it("arma el mensaje y la url", () => {
    const msg = mensajeInscripcion(inscripcionSchema.parse(valida), torneo);
    expect(msg).toContain("Pareja: Ana Pérez / Lu Gómez");
    expect(msg).toContain("Categoría: Damas Principiantes");
    expect(msg).toContain("Fechas: Enero, Febrero");
    expect(urlWhatsapp("549381", "a b")).toBe("https://wa.me/549381?text=a%20b");
  });
});

describe("placeholders", () => {
  it("detecta datos de pago faltantes", () => {
    const pago = {
      precioPorFecha: null,
      alias: "valle.adentro",
      cbu: null,
      titular: "X",
      banco: "Y",
    };
    expect(datosPagoFaltantes(pago)).toEqual(["precio", "CBU/CVU"]);
    expect(pagoCompleto(pago)).toBe(false);
  });
});
