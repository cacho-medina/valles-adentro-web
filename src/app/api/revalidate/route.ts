import { createHash, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { TAG_PANEL } from "@/lib/panel/servidor";

const huella = (v: string) => createHash("sha256").update(v).digest();

/**
 * El panel avisa que cambió la configuración (precio, datos bancarios, sedes, cupos)
 * para que el sitio deje de mostrar lo que tenía guardado.
 * Header `x-revalidate-secret` = `REVALIDATE_SECRET`.
 */
export async function POST(request: Request) {
  const esperado = process.env.REVALIDATE_SECRET;
  const recibido = request.headers.get("x-revalidate-secret");
  if (!esperado || esperado.length < 24 || !recibido) {
    return Response.json({ ok: false }, { status: 401 });
  }
  if (!timingSafeEqual(huella(recibido), huella(esperado))) {
    return Response.json({ ok: false }, { status: 401 });
  }
  revalidateTag(TAG_PANEL, "max");
  return Response.json({ ok: true });
}
