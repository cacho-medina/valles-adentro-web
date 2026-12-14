import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { RUTA_INSCRIPCION } from "@/content/navegacion";
import { torneo } from "@/content/torneo";
import { urlWhatsapp } from "@/lib/inscripcion/whatsapp";

const diasCortos = (dias: string[]) => {
  const n = dias.map((d) => Number(d.slice(8, 10)));
  return n.length > 1 ? `${n.slice(0, -1).join(", ")} y ${n[n.length - 1]}` : String(n[0]);
};

export function SiteFooter() {
  return (
    <footer id="contacto" className="bg-plum relative overflow-hidden">
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="bg-ink block h-[110px] w-full sm:h-[170px]"
      >
        <path
          d="M0 150 L140 80 L260 120 L400 40 L520 110 L660 60 L800 130 L940 50 L1080 110 L1220 60 L1340 100 L1440 70 L1440 200 L0 200 Z"
          fill="#4A1A2C"
        />
        <path
          d="M0 175 C 300 150, 600 190, 900 168 C 1150 150, 1300 182, 1440 172 L1440 200 L0 200 Z"
          fill="#24111C"
        />
        <path
          className="anim-shimmer"
          d="M0 172 C 300 150, 600 190, 900 168 C 1150 150, 1300 182, 1440 172 L1440 180 C 1300 190, 1150 158, 900 176 C 600 198, 300 158, 0 180 Z"
          fill="#2BB3C0"
        />
      </svg>
      <div className="mx-auto flex max-w-[1360px] flex-col gap-14 px-5 pt-14 pb-28 sm:px-10 sm:pt-16 sm:pb-9">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3">
            <span className="caps text-teal">Organizan</span>
            {torneo.organizadores.map((o) => (
              <a key={o.whatsapp} href={urlWhatsapp(o.whatsapp)} className="group flex flex-col">
                <strong className="h-display group-hover:text-sand text-[28px] leading-none">
                  {o.nombre}
                </strong>
                <span className="text-sand text-[15px]">WhatsApp {o.telefonoVisible}</span>
              </a>
            ))}
          </div>
          <div className="text-dust flex flex-col gap-2 text-[15px]">
            <span className="caps text-teal mb-1">Fechas</span>
            {torneo.fechas.map((f) => (
              <span key={f.id}>
                {f.mes} {diasCortos(f.dias)}
              </span>
            ))}
          </div>
          <div className="text-dust flex flex-col gap-2 text-[15px]">
            <span className="caps text-teal mb-1">Sedes</span>
            {torneo.sedes.map((s) => (
              <span key={s.id}>{s.nombre}</span>
            ))}
            <span>
              {torneo.lugar.ciudad}, {torneo.lugar.provincia}
            </span>
          </div>
          <div className="flex flex-col items-start gap-3.5">
            <span className="caps text-teal">¿Te sumás?</span>
            <ButtonLink href={RUTA_INSCRIPCION} className="min-h-[52px] px-6 text-sm">
              Inscribirme
            </ButtonLink>
            <div className="text-dust mt-2 flex gap-5 text-[15px]">
              <Link href="/cuadros" className="hover:text-sand">
                Cuadros
              </Link>
              <Link href="/ranking" className="hover:text-sand">
                Ranking
              </Link>
            </div>
          </div>
        </div>
        {/* El tamaño sale del ancho real del contenedor (no de la ventana): nunca se recorta */}
        <div className="[container-type:inline-size]">
          <Reveal className="h-display text-sunset text-[10.9cqi] leading-[.86] whitespace-nowrap">
            <span aria-hidden="true">{torneo.nombre}</span>
          </Reveal>
        </div>
        <div className="border-cream/15 text-mute flex flex-wrap justify-between gap-5 border-t pt-5 text-[13px]">
          <span>
            {torneo.nombre} · {torneo.subtitulo}
          </span>
          <span>
            desarrollado por{" "}
            <a
              href="https://www.joaquinmedina.com.ar"
              target="_blank"
              rel="noopener"
              className="text-sand hover:text-cream font-bold underline-offset-4 transition-colors hover:underline"
            >
              dev0
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
