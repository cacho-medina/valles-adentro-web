import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { aplicarPanel, fechasAbiertas } from "@/content/torneo-vivo";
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

describe("cuadros y ranking del panel", () => {
  const partido = {
    id: 1,
    pareja1: "Pérez / Gómez",
    pareja2: "Ruiz / Paz",
    ganador: 1,
    resultado: "6-3 6-4",
    horario: "2027-01-09T23:30:00.000Z",
    cancha: "Yokavil · Cancha 1",
  };
  const cuadros = {
    fechas: [{ id: "ene", numero: "01", mes: "Enero" }],
    cuadros: [
      {
        id: 3,
        fechaId: "ene",
        categoriaId: "caballeros-6ta",
        rama: "caballeros",
        categoria: "6ta",
        estado: "en_juego",
        formato: "zonas_y_llave",
        clasifican: 2,
        zonas: [
          {
            nombre: "A",
            posiciones: [{ pareja: "Pérez / Gómez", jugados: 1, ganados: 1, sets: 2, games: 5 }],
            partidos: [partido],
          },
        ],
        llave: [{ ronda: "final", texto: "Final", partidos: [{ ...partido, libre: false }] }],
      },
    ],
  };

  it("acepta la respuesta del panel", async () => {
    const { leerCuadros, leerRanking } = await import("@/lib/panel/en-juego");
    expect(leerCuadros(cuadros)?.cuadros[0]?.zonas[0]?.partidos[0]?.resultado).toBe("6-3 6-4");
    expect(
      leerRanking({
        fechas: cuadros.fechas,
        categorias: [
          {
            categoriaId: "caballeros-6ta",
            rama: "caballeros",
            categoria: "6ta",
            jugadores: [
              {
                posicion: 1,
                nombre: "Juan Pérez",
                total: 100,
                porFecha: { ene: { puntos: 100, instancia: "campeon" } },
              },
            ],
          },
        ],
      })?.categorias[0]?.jugadores[0]?.total,
    ).toBe(100);
  });

  it("descarta una respuesta rota y tolera un horario raro", async () => {
    const { leerCuadros, leerRanking } = await import("@/lib/panel/en-juego");
    expect(leerCuadros({ cuadros: "x" })).toBeNull();
    expect(leerRanking(null)).toBeNull();
    const raro = structuredClone(cuadros);
    raro.cuadros[0]!.zonas[0]!.partidos[0]!.horario = "mañana";
    expect(leerCuadros(raro)?.cuadros[0]?.zonas[0]?.partidos[0]?.horario).toBeNull();
  });
});

describe("fechas abiertas", () => {
  const base = {
    fechas: [
      { id: "ene", inscripcionAbierta: true },
      { id: "feb", inscripcionAbierta: false },
      { id: "mar", inscripcionAbierta: false },
    ],
  } as unknown as Torneo;
  it("sin panel usa las fijas", () => {
    expect(fechasAbiertas(base, null)).toEqual(["ene"]);
  });
  it("con panel usa lo que dice el panel", () => {
    const vivo = leerEstadoPanel({
      ...respuestaPanel,
      fechas: [
        { id: "ene", inscripcionAbierta: false },
        { id: "feb", inscripcionAbierta: true },
        { id: "mar", inscripcionAbierta: false },
      ],
    });
    expect(fechasAbiertas(base, vivo)).toEqual(["feb"]);
  });
  it("un panel que no informa las fechas deja las fijas", () => {
    expect(leerEstadoPanel(respuestaPanel)?.fechasAbiertas).toBeNull();
    expect(fechasAbiertas(base, leerEstadoPanel(respuestaPanel))).toEqual(["ene"]);
  });
});
