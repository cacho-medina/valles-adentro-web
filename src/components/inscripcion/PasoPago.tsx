import { WhatsApp } from "@/components/icons";
import { BrushLabel } from "@/components/ui/BrushLabel";
import { Button, ButtonLink } from "@/components/ui/Button";
import { CopyField } from "@/components/ui/CopyField";
import { PadelBall } from "@/components/ui/PadelBall";
import { torneo } from "@/content/torneo";
import type { DatosPago } from "@/content/types";
import { formatARS } from "@/lib/format";
import type { ResultadoInscripcion } from "@/lib/inscripcion/respuesta";
import { unirConY } from "@/lib/inscripcion/respuesta";
import { calcularTotal } from "@/lib/inscripcion/total";
import { urlWhatsapp } from "@/lib/inscripcion/whatsapp";
import { datosPagoFaltantes } from "@/lib/placeholders";

const CAIDA = [8, 20, 33, 47, 58, 71, 83, 94];

export function PasoPago({
  pareja,
  categoria,
  fechasTexto,
  cantidadFechas,
  mensaje,
  editar,
  pago = torneo.pago,
  resultado = null,
  mesesSinCupo = [],
}: {
  pareja: string;
  categoria: string;
  fechasTexto: string;
  cantidadFechas: number;
  mensaje: string;
  editar: () => void;
  pago?: DatosPago;
  /** null si no se sabe (por ejemplo, después de recargar la página). */
  resultado?: ResultadoInscripcion | null;
  mesesSinCupo?: string[];
}) {
  const enEspera = resultado?.estado === "en_espera";
  const total = calcularTotal(pago.precioPorFecha, cantidadFechas);
  const faltan = datosPagoFaltantes(pago);

  return (
    <section aria-labelledby="paso-4" className="anim-step-in flex flex-col gap-8">
      <div className="relative flex flex-col items-center gap-4 overflow-hidden rounded-[28px] bg-[linear-gradient(160deg,#4A1A2C_0%,#24111C_70%)] px-5 py-12 text-center sm:py-14">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {CAIDA.map((x, i) => (
            <PadelBall
              key={x}
              className="anim-fall absolute -top-10 size-6"
              style={{ left: `${x}%`, animationDelay: `${i * 0.18}s` }}
            />
          ))}
        </div>
        <span className="caps text-teal">Paso 4 de 4</span>
        <h2
          id="paso-4"
          tabIndex={-1}
          className="h-display text-[clamp(2.4rem,7vw,3.75rem)] leading-[.95] outline-none"
        >
          {enEspera ? (
            <>
              Quedaron en
              <br />
              <span className="text-sunset">lista de espera</span>
            </>
          ) : (
            <>
              ¡Gracias por
              <br />
              <span className="text-sunset">inscribirse!</span>
            </>
          )}
        </h2>
        <BrushLabel tone="orange" className="text-xl sm:text-2xl">
          Nos vemos en el valle
        </BrushLabel>
        {enEspera ? (
          <p className="text-dust max-w-[620px] text-base leading-relaxed">
            {pareja}: en {unirConY(mesesSinCupo)} ya no quedan lugares en{" "}
            <strong className="text-cream">{categoria}</strong>. No transfieran todavía: si se
            libera un lugar, la organización les escribe para confirmar.
          </p>
        ) : (
          <p className="text-dust max-w-[620px] text-base leading-relaxed">
            {pareja}, ya casi están adentro. Solo falta el pago: transfieran la inscripción y manden
            el comprobante a la organización para confirmar su lugar en{" "}
            <strong className="text-cream">{categoria}</strong> ({fechasTexto}).
          </p>
        )}
      </div>

      {resultado && !resultado.guardada && !enEspera && (
        <div
          role="note"
          className="border-teal/50 bg-teal/10 rounded-2xl border px-5 py-4 text-[15px] leading-relaxed"
        >
          <strong className="text-teal">Importante:</strong> mandá el mensaje de WhatsApp, porque
          con ese mensaje la organización registra la inscripción.
        </div>
      )}

      {!enEspera && faltan.length > 0 && (
        <div
          role="note"
          className="border-sand/50 bg-sand/10 rounded-2xl border px-5 py-4 text-[15px] leading-relaxed"
        >
          <strong className="text-sand">Datos de pago a confirmar.</strong> Todavía falta cargar:{" "}
          {faltan.join(", ")}. Antes de transferir, escribile a la organización por WhatsApp.
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        {enEspera ? (
          <div className="bg-cream text-ink flex flex-col gap-3 rounded-[26px] p-6 sm:p-8">
            <BrushLabel tone="orange" className="self-start text-lg">
              Lista de espera
            </BrushLabel>
            <p className="text-[15px] leading-relaxed text-[#5A4636]">
              La organización ya tiene sus datos. El orden de la lista es el de llegada: si una
              pareja se baja, les avisan por WhatsApp con los datos para transferir.
            </p>
          </div>
        ) : (
          <div className="bg-cream text-ink flex flex-col gap-2 rounded-[26px] p-6 sm:p-8">
            <div className="mb-2 flex flex-wrap items-start justify-between gap-4">
              <BrushLabel tone="orange" className="text-lg">
                Datos para transferir
              </BrushLabel>
              <div className="flex flex-col items-end">
                <span className="caps text-[#5A4636]">Total de la pareja</span>
                <span className="h-display text-3xl">
                  {total === null ? "A confirmar" : formatARS(total)}
                </span>
                <span className="text-xs text-[#5A4636]">
                  {pago.precioPorFecha === null
                    ? "por jugador y por fecha"
                    : `${formatARS(pago.precioPorFecha)} por jugador`}{" "}
                  · {cantidadFechas} {cantidadFechas === 1 ? "fecha" : "fechas"}
                </span>
              </div>
            </div>
            <div className="[&>div]:border-ink/12 [&_span.caps]:text-[#5A4636]">
              <CopyField tono="claro" label="Alias" value={pago.alias} />
              <CopyField tono="claro" label="CBU / CVU" value={pago.cbu} />
              <CopyField tono="claro" label="Titular" value={pago.titular} copiable={false} />
              <CopyField
                tono="claro"
                label="Banco"
                value={pago.banco}
                copiable={false}
                className="border-b-0"
              />
            </div>
          </div>
        )}

        <div className="border-cream/10 bg-plum flex flex-col gap-5 rounded-[26px] border p-6 sm:p-8">
          <span className="h-display text-2xl">Cómo seguir</span>
          <ol className="flex flex-col gap-3.5">
            {(enEspera
              ? [
                  [
                    "Mandá el mensaje",
                    "por WhatsApp a la organización, para que los tenga en cuenta.",
                  ],
                  ["Esperá el aviso", "si se libera un lugar."],
                  ["Recién ahí transferí", "y mandá el comprobante."],
                ]
              : [
                  ["Transferí el monto", "a la cuenta indicada."],
                  ["Guardá el comprobante", "(captura o PDF)."],
                  [
                    "Mandalo por WhatsApp",
                    "a la organización. El mensaje ya va con los datos de la pareja; solo adjuntá el comprobante.",
                  ],
                ]
            ).map(([t, d], i) => (
              <li key={t} className="flex gap-3.5">
                <span className="h-display bg-orange text-ink grid size-8 shrink-0 place-items-center rounded-full text-sm">
                  {i + 1}
                </span>
                <span className="text-dust text-[15px] leading-relaxed">
                  <strong className="text-cream">{t}</strong> {d}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-1 grid gap-3 sm:grid-cols-2">
            {torneo.organizadores.map((o) => (
              <a
                key={o.whatsapp}
                href={urlWhatsapp(o.whatsapp, mensaje)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink flex items-center gap-3 rounded-2xl bg-[#25D366] px-4 py-3 transition-transform hover:-translate-y-0.5"
              >
                <WhatsApp className="size-7 shrink-0" />
                <span className="flex flex-col leading-tight">
                  <strong className="h-display text-[15px]">Enviar a {o.nombre}</strong>
                  <span className="text-sm">{o.telefonoVisible}</span>
                </span>
              </a>
            ))}
          </div>
          <p className="text-mute text-sm">
            {enEspera
              ? "Están en la lista: no hace falta mandar comprobante hasta que les confirmen el lugar."
              : "Tu lugar queda confirmado cuando la organización recibe el comprobante."}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-4">
        <Button variant="outline" onClick={editar}>
          Editar datos
        </Button>
        <ButtonLink href="/">Volver al inicio</ButtonLink>
      </div>
    </section>
  );
}
