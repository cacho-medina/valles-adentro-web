import { describe, expect, it } from "vitest";
import { rellenarCinta } from "@/lib/carrusel";

describe("rellenarCinta", () => {
  it("repite la lista hasta llegar al mínimo", () => {
    expect(rellenarCinta(["a", "b", "c"], 8)).toEqual([
      "a",
      "b",
      "c",
      "a",
      "b",
      "c",
      "a",
      "b",
      "c",
    ]);
  });
  it("no repite si ya alcanza", () => {
    expect(rellenarCinta(["a", "b"], 2)).toEqual(["a", "b"]);
  });
  it("vacía si no hay auspiciantes", () => {
    expect(rellenarCinta([], 8)).toEqual([]);
  });
});
