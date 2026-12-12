import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { aplicarPanel } from "@/content/torneo-vivo";
import type { Torneo } from "@/content/types";
import { CONTRATO_SHA256 } from "@/lib/inscripcion/contrato";
import { leerResultado, textoYaInscripto, unirConY } from "@/lib/inscripcion/respuesta";
import { claveCupo, leerEstadoPanel } from "@/lib/panel/estado";

describe("contrato compartido con el panel", () => {
  it("schema.ts tiene la misma huella que en el panel", () => {
    const ruta = fileURLToPath(new URL("../inscripcion/schema.ts", import.meta.url));
    const contenido = readFileSync(ruta, "utf8").replace(/\r\n/g, "\n");
    expect(createHash("sha256").update(contenido).digest("hex")).toBe(CONTRATO_SHA256);
  });
});

const respuestaPanel = {
  inscripcionesAbiertas: true,
  pago: { precioPorFecha: 2_500_000, alias: "valle.adentro", cbu: null, titular: "", banco: null },
  sedes: [
    { id: "yokavil", direccion: "Ruta 40 km 1", mapsUrl: "https://maps.app.goo.gl/abc" },
    { id: "illanes", direccion: null, mapsUrl: "javascript:alert(1)" },
  ],
  cupos: [
    { fechaId: "ene", categoriaId: "damas-8va", disponibles: 0, lleno: true },
    { fechaId: "feb", categoriaId: "damas-8va", disponibles: null, lleno: false },
  ],
};

describe("leerEstadoPanel", () => {
  it("pasa centavos a pesos, limpia textos vacíos y URLs inseguras", () => {
    const e = leerEstadoPanel(respuestaPanel)!;
    expect(e.pago).toEqual({
      precioPorFecha: 25_000,
      alias: "valle.adentro",
      cbu: null,
      titular: null,
      banco: null,
    });
    expect(e.sedes.yokavil).toEqual({
      direccion: "Ruta 40 km 1",
      mapsUrl: "https://maps.app.goo.gl/abc",
    });
    expect(e.sedes.illanes).toEqual({ direccion: null, mapsUrl: null });
    expect(e.llenos).toEqual([claveCupo("ene", "damas", "8va")]);
  });
  it("devuelve null si la respuesta no tiene la forma esperada", () => {
    expect(leerEstadoPanel({ error: "no_disponible" })).toBeNull();
    expect(leerEstadoPanel(null)).toBeNull();
  });
});

describe("aplicarPanel", () => {
  const base = {
    pago: { precioPorFecha: null, alias: null, cbu: null, titular: null, banco: null },
    sedes: [{ id: "yokavil", nombre: "Yokavil", direccion: null, mapsUrl: null }],
  } as unknown as Torneo;
  it("sin panel deja los datos fijos", () => {
    expect(aplicarPanel(base, null)).toBe(base);
  });
  it("con panel usa su precio y sus direcciones", () => {
    const t = aplicarPanel(base, leerEstadoPanel(respuestaPanel));
    expect(t.pago.precioPorFecha).toBe(25_000);
    expect(t.sedes[0]).toMatchObject({ direccion: "Ruta 40 km 1" });
  });
});

describe("respuesta de la inscripción", () => {
  it("interpreta la respuesta del sitio", () => {
    expect(leerResultado({ ok: true, guardada: false })).toEqual({
      guardada: false,
      estado: "pendiente",
      fechasSinCupo: [],
    });
    expect(leerResultado({ ok: true, estado: "en_espera", fechasSinCupo: ["ene"] })).toEqual({
      guardada: true,
      estado: "en_espera",
      fechasSinCupo: ["ene"],
    });
  });
  it("arma el aviso de jugador ya anotado", () => {
    expect(unirConY(["Enero", "Febrero", "Marzo"])).toBe("Enero, Febrero y Marzo");
    expect(textoYaInscripto(["Ana Pérez", "Bea Gómez"], [2], ["Enero"])).toBe(
      "Bea Gómez ya está anotado/a en esta categoría para Enero. Si es un error, escribile a la organización por WhatsApp.",
    );
    expect(textoYaInscripto(["Ana", "Bea"], [1, 2], [])).toMatch(/^Ana y Bea ya están anotados/);
  });
});
