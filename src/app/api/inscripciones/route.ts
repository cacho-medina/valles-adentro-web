import { revalidateTag } from "next/cache";
import { inscripcionSchema } from "@/lib/inscripcion/schema";
import { enviarAlPanel, TAG_PANEL } from "@/lib/panel/servidor";

/**
 * Recibe una inscripción, la valida con el contrato compartido y la reenvía al panel.
 * Respuestas para el formulario:
 * - 201 `{ ok, guardada: true, id, estado, fechasSinCupo }`: quedó en el panel.
 * - 201 `{ ok, guardada: false }`: el panel no está o no respondió; sigue por WhatsApp.
 * - 409 `jugador_ya_inscripto` · 403 `inscripciones_cerradas` · 422 datos inválidos.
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

  const envio = await enviarAlPanel(resultado.data);
  switch (envio.tipo) {
    case "guardada":
      // Los cupos cambiaron: el sitio vuelve a pedirlos.
      revalidateTag(TAG_PANEL, "max");
      return Response.json(
        {
          ok: true,
          guardada: true,
          id: envio.id,
          estado: envio.estado,
          fechasSinCupo: envio.fechasSinCupo,
        },
        { status: 201 },
      );
    case "rechazada":
      return Response.json(
        { ok: false, error: envio.error, jugadores: envio.jugadores, fechas: envio.fechas },
        { status: envio.status === 409 || envio.status === 403 ? envio.status : 422 },
      );
    case "sin_panel":
      return Response.json({ ok: true, guardada: false }, { status: 201 });
  }
}
