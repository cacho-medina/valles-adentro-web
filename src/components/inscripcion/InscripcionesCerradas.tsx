import { WhatsApp } from "@/components/icons";
import { BrushLabel } from "@/components/ui/BrushLabel";
import { ButtonLink } from "@/components/ui/Button";
import { torneo } from "@/content/torneo";
import { urlWhatsapp } from "@/lib/inscripcion/whatsapp";

/** Se muestra en lugar del formulario cuando la organización cierra las inscripciones. */
export function InscripcionesCerradas() {
  return (
    <div className="mx-auto flex max-w-[720px] flex-col items-center gap-6 px-5 py-16 text-center">
      <BrushLabel tone="orange" className="text-xl">
        Inscripciones cerradas
      </BrushLabel>
      <h2 className="h-display text-[clamp(2.2rem,6vw,3rem)] leading-[.95]">
        Por ahora no hay
        <br />
        <span className="text-sunset">lugares nuevos</span>
      </h2>
      <p className="text-dust text-base leading-relaxed">
        Si querés sumarte a una lista de espera o tenés alguna duda, escribile a la organización.
      </p>
      <div className="grid w-full gap-3 sm:grid-cols-2">
        {torneo.organizadores.map((o) => (
          <a
            key={o.whatsapp}
            href={urlWhatsapp(o.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink flex items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-4 py-3 transition-transform hover:-translate-y-0.5"
          >
            <WhatsApp className="size-7 shrink-0" />
            <span className="flex flex-col text-left leading-tight">
              <strong className="h-display text-[15px]">Escribir a {o.nombre}</strong>
              <span className="text-sm">{o.telefonoVisible}</span>
            </span>
          </a>
        ))}
      </div>
      <ButtonLink href="/" variant="outline">
        Volver al inicio
      </ButtonLink>
    </div>
  );
}
