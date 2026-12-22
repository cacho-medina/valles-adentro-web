import Image from "next/image";
import { ArrowRight } from "@/components/icons";
import { BrushLabel } from "@/components/ui/BrushLabel";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { RUTA_INSCRIPCION } from "@/content/navegacion";
import { torneo } from "@/content/torneo";
import { formatARS } from "@/lib/format";

const nombres = torneo.organizadores.map((o) => o.nombre).join(" o ");

const PASOS = [
  {
    titulo: "Completá el formulario",
    texto: "Elegí las fechas, la categoría y cargá los datos de la pareja.",
  },
  { titulo: "Transferí", texto: "Al terminar el formulario te mostramos los datos de la cuenta." },
  { titulo: "Mandá el comprobante", texto: `Por WhatsApp a ${nombres}, y quedás confirmado.` },
];

const ANILLO =
  `${torneo.nombre} • ${torneo.subtitulo} • ${torneo.lugar.ciudad} • ${torneo.lugar.provincia} •`.toUpperCase();

export function Pagos({
  precio = torneo.pago.precioPorFecha,
}: {
  /** Pesos. Viene del panel cuando está conectado. */
  precio?: number | null;
}) {
  return (
    <section id="pagos" className="bg-ink relative overflow-hidden px-5 py-20 sm:px-10 sm:py-28">
      <div
        aria-hidden="true"
        className="anim-glow absolute top-1/2 left-[8%] -mt-[380px] size-[760px] rounded-full bg-[radial-gradient(circle,rgba(240,138,36,.22)_0%,rgba(240,138,36,0)_62%)]"
      />
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        <Reveal className="flex justify-center">
          <div className="relative aspect-square w-full max-w-[460px]">
            <svg
              aria-hidden="true"
              viewBox="0 0 460 460"
              className="absolute inset-0 size-full animate-[spin_30s_linear_infinite]"
            >
              <defs>
                <path id="anillo" d="M230 230 m-212 0 a212 212 0 1 1 424 0 a212 212 0 1 1 -424 0" />
              </defs>
              <text className="fill-orange text-[16px] font-extrabold tracking-[6px]">
                <textPath href="#anillo">{ANILLO}</textPath>
              </text>
            </svg>
            <div className="absolute inset-[9%] overflow-hidden rounded-full">
              <Image
                src={torneo.fotos.cardones.src}
                alt={torneo.fotos.cardones.alt}
                fill
                sizes="(min-width: 1024px) 380px, 80vw"
                className="object-cover"
                style={{ objectPosition: "50% 60%" }}
              />
            </div>
          </div>
        </Reveal>

        <Reveal
          stagger={1}
          className="bg-cream text-ink flex min-w-0 flex-col gap-7 rounded-[28px] p-7 shadow-[0_40px_80px_-40px_rgba(240,138,36,.5)] sm:p-11"
        >
          <div className="flex flex-col gap-2.5">
            <BrushLabel tone="orange" className="self-start text-xl">
              Inscripción
            </BrushLabel>
            <h2 className="h-display text-[clamp(2.2rem,5vw,2.75rem)] leading-[.95]">
              Anotate en
              <br />3 pasos
            </h2>
          </div>
          <ol className="border-ink/12 border-b-2">
            {PASOS.map((p, i) => (
              <li
                key={p.titulo}
                className="border-ink/12 flex items-start gap-4 border-t-2 py-[18px] sm:gap-[18px]"
              >
                <span className="h-display bg-orange grid size-[46px] shrink-0 place-items-center rounded-full text-[17px]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex flex-col gap-1">
                  <strong className="h-display text-xl">{p.titulo}</strong>
                  <span className="text-[15px] leading-normal text-[#5A4636]">{p.texto}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="text-sm font-semibold text-[#5A4636]">
            Valor por jugador y por fecha:{" "}
            <strong className="text-ink">
              {precio === null ? "a confirmar" : formatARS(precio)}
            </strong>
          </p>
          <ButtonLink href={RUTA_INSCRIPCION} size="lg" className="min-h-[60px]">
            Ir al formulario <ArrowRight className="size-5" />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
