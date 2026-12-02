import { inscripcionSchema } from "@/lib/inscripcion/schema";

/**
 * Recibe una inscripción y la valida con el contrato compartido.
 * Por ahora NO guarda nada: cuando exista el panel de gestión, acá se reenvía a su API.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "JSON inválido" }, { status: 400 });
  }

  const resultado = inscripcionSchema.safeParse(body);
  if (!resultado.success) {
    return Response.json(
      {
        ok: false,
        error: "Datos inválidos",
        issues: resultado.error.issues.map((i) => ({ path: i.path, message: i.message })),
      },
      { status: 422 },
    );
  }

  // TODO(panel): reenviar `resultado.data` al panel de gestión.
  return Response.json({ ok: true, id: crypto.randomUUID() }, { status: 201 });
}
