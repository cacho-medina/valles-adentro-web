import Image from "next/image";
import { BrushLabel } from "@/components/ui/BrushLabel";
import { Reveal } from "@/components/ui/Reveal";
import { torneo } from "@/content/torneo";
import { cn } from "@/lib/cn";

export function Premios() {
  return (
    <section
      id="premios"
      className="text-ink relative overflow-hidden bg-[linear-gradient(160deg,#F5B04A_0%,#F08A24_45%,#D2551E_100%)] px-5 pt-24 sm:px-10 sm:pt-32"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-14 pb-20 sm:gap-16 sm:pb-24">
        <Reveal className="flex flex-col items-center text-center">
          <h2 className="h-display text-[clamp(3.4rem,10vw,6rem)] leading-[.9]">
            Se juega
            <br />
            por algo.
          </h2>
          <BrushLabel
            rotate={-4}
            className="bg-ink! text-cream! relative z-[2] -mt-4 px-6 pt-2 pb-1 text-2xl shadow-[0_14px_30px_-12px_rgba(20,11,16,.6)] sm:-mt-5 sm:text-3xl"
          >
            ¡En cada fecha!
          </BrushLabel>
        </Reveal>

        <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {torneo.premios.map((p, i) => (
            <Reveal
              as="li"
              key={p.titulo}
              stagger={Math.min(i, 2) as 0 | 1 | 2}
              className={cn(
                "group flex flex-col gap-3 border-t-[3px] pt-6 lg:pr-5",
                i === torneo.premios.length - 1 ? "border-cream" : "border-ink",
              )}
            >
              <span className="h-display text-lg">{String(i + 1).padStart(2, "0")}</span>
              <strong className="h-display text-[38px] leading-[.95]">{p.titulo}</strong>
              <span className="text-[15px] leading-normal font-medium">{p.descripcion}</span>
              {/* En escritorio la foto aparece al pasar el mouse; en pantallas táctiles se ve siempre. */}
              <div
                className={cn(
                  "relative mt-2.5 aspect-[3/2] w-full overflow-hidden rounded-[20px] shadow-[0_24px_50px_-24px_rgba(20,11,16,.7)]",
                  "ease-out-soft transition-[opacity,clip-path,translate] duration-600",
                  "pointer-fine:translate-y-5 pointer-fine:opacity-0 pointer-fine:[clip-path:inset(0_0_100%_0_round_20px)]",
                  "pointer-fine:group-hover:translate-y-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:[clip-path:inset(0_0_0_0_round_20px)]",
                )}
              >
                <Image
                  src={p.foto.src}
                  alt={p.foto.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="ease-out-soft object-cover transition-[scale] duration-1000 pointer-fine:scale-115 pointer-fine:group-hover:scale-100"
                />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
      {/* Franja damero, inspirada en la urna santamariana */}
      <svg aria-hidden="true" width="100%" height="34" className="block">
        <defs>
          <pattern id="damero" width="34" height="34" patternUnits="userSpaceOnUse">
            <rect width="17" height="17" fill="#140B10" />
            <rect x="17" y="17" width="17" height="17" fill="#140B10" />
          </pattern>
        </defs>
        <rect width="100%" height="34" fill="url(#damero)" />
      </svg>
    </section>
  );
}
