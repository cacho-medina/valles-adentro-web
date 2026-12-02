import { describe, expect, it } from "vitest";
import { estadoInicial, reducer, type Estado } from "./estado";

const ORDEN = ["ene", "feb", "mar"] as const;
const j = (nombre: string, dni: string) => ({ nombre, dni, whatsapp: "3815551234", localidad: "" });

describe("reducer del wizard", () => {
  it("no avanza sin fechas y ordena las elegidas", () => {
    let s = reducer(estadoInicial(), { tipo: "siguiente" });
    expect(s.paso).toBe(1);
    expect(s.aviso).toMatch(/al menos una fecha/);
    s = reducer(s, { tipo: "toggleFecha", id: "mar", orden: [...ORDEN] });
    s = reducer(s, { tipo: "toggleFecha", id: "ene", orden: [...ORDEN] });
    expect(s.fechas).toEqual(["ene", "mar"]);
    expect(reducer(s, { tipo: "siguiente" }).paso).toBe(2);
  });

  it("cambiar de rama resetea el nivel", () => {
    let s: Estado = { ...estadoInicial(["ene"]), paso: 2 };
    s = reducer(s, { tipo: "rama", rama: "damas" });
    s = reducer(s, { tipo: "nivel", nivel: "principiantes" });
    s = reducer(s, { tipo: "rama", rama: "caballeros" });
    expect(s.nivel).toBeNull();
  });

  it("pasa por los dos jugadores y abre el modal", () => {
    let s: Estado = { ...estadoInicial(["ene"]), paso: 3, rama: "damas", nivel: "8va" };
    s = reducer(s, { tipo: "siguiente" });
    expect(s.activo).toBe(0);
    expect(s.intentado[0]).toBe(true);
    s = { ...s, jugadores: [j("Ana Pérez", "30123456"), j("Lu Gómez", "31123456")] };
    s = reducer(s, { tipo: "siguiente" });
    expect(s.activo).toBe(1);
    s = reducer(s, { tipo: "siguiente" });
    expect(s.modal).toBe(true);
    expect(reducer(s, { tipo: "confirmado" }).paso).toBe(4);
  });

  it("detecta DNI repetido", () => {
    const s: Estado = {
      ...estadoInicial(["ene"]),
      paso: 3,
      activo: 1,
      jugadores: [j("Ana Pérez", "30123456"), j("Lu Gómez", "30.123.456")],
    };
    expect(reducer(s, { tipo: "siguiente" }).aviso).toMatch(/mismo DNI/);
  });
});
