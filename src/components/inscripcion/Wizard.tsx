"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { torneo } from "@/content/torneo";
import type { DatosPago, FechaId } from "@/content/types";
import { inscripcionSchema } from "@/lib/inscripcion/schema";
import {
  leerResultado,
  textoYaInscripto,
  unirConY,
  type ResultadoInscripcion,
} from "@/lib/inscripcion/respuesta";
import { mensajeInscripcion } from "@/lib/inscripcion/whatsapp";
import { cn } from "@/lib/cn";
import { estadoInicial, jugadorValido, reducer, type Estado } from "./estado";
import { ModalConfirmacion } from "./ModalConfirmacion";
import { PasoCategoria } from "./PasoCategoria";
import { PasoFechas } from "./PasoFechas";
import { PasoPago } from "./PasoPago";
import { InscripcionesCerradas } from "./InscripcionesCerradas";
import { PasoPareja } from "./PasoPareja";
import { Stepper } from "./Stepper";

const CLAVE = "valle-adentro:inscripcion";
const POR_DEFECTO = torneo.fechas.filter((f) => f.inscripcionAbierta).map((f) => f.id);

function fechaDeUrl(valor: string | null, abiertas: FechaId[]): FechaId[] {
  return valor && (abiertas as string[]).includes(valor) ? [valor as FechaId] : [];
}

export function Wizard({
  pago = torneo.pago,
  abiertas = true,
  llenos = [],
  fechasAbiertas = POR_DEFECTO,
}: {
  /** Datos de pago (del panel si está conectado). */
  pago?: DatosPago;
  abiertas?: boolean;
  /** Claves `fecha:rama-nivel` sin cupo. */
  llenos?: string[];
  /** Fechas con la inscripción abierta (se abren de a una). */
  fechasAbiertas?: FechaId[];
}) {
  // Se renderiza sin depender de la URL para que el formulario salga en el HTML estático;
  // la fecha de ?fecha= y el borrador guardado se aplican al montar.
  const [s, dispatch] = useReducer(reducer, [], estadoInicial);
  const [enviando, setEnviando] = useState(false);
  const [errorEnvio, setErrorEnvio] = useState("");
  const [resultado, setResultado] = useState<ResultadoInscripcion | null>(null);
  const raiz = useRef<HTMLDivElement>(null);
  const primerRender = useRef(true);

  // Al montar: fecha preseleccionada desde ?fecha= y borrador de esta pestaña (si se recargó).
  useEffect(() => {
    const desdeUrl = fechaDeUrl(
      new URLSearchParams(window.location.search).get("fecha"),
      fechasAbiertas,
    );
    let estado: Estado | null = null;
    try {
      const guardado = sessionStorage.getItem(CLAVE);
      if (guardado) estado = JSON.parse(guardado) as Estado;
    } catch {
      /* sin almacenamiento: se arranca de cero */
    }
    // Un borrador viejo puede tener fechas que hoy están cerradas.
    if (estado && estado.paso < 4) {
      const fechas = estado.fechas.filter((f) => fechasAbiertas.includes(f));
      if (fechas.length !== estado.fechas.length) estado = { ...estado, fechas, paso: 1 };
    }
    if (estado) {
      if (desdeUrl.length && estado.paso === 1) estado.fechas = desdeUrl;
      dispatch({ tipo: "restaurar", estado });
    } else if (desdeUrl.length) {
      dispatch({ tipo: "restaurar", estado: estadoInicial(desdeUrl) });
    }
    // Solo al montar: las fechas abiertas vienen del servidor y no cambian en la página.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(CLAVE, JSON.stringify(s));
    } catch {
      /* ignorar */
    }
  }, [s]);

  // Al cambiar de paso: subir al formulario y llevar el foco al título.
  useEffect(() => {
    if (primerRender.current) {
      primerRender.current = false;
      return;
    }
    raiz.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById(`paso-${s.paso}`)?.focus({ preventScroll: true });
  }, [s.paso]);

  // Datos derivados
  const categoria = torneo.categorias.find((c) => c.rama === s.rama);
  const nivel = categoria?.niveles.find((n) => n.id === s.nivel);
  const categoriaTexto = categoria
    ? `${categoria.nombre}${nivel ? ` ${nivel.etiqueta}` : ""}`
    : "—";
  const fechasTexto = s.fechas.length
    ? torneo.fechas
        .filter((f) => s.fechas.includes(f.id))
        .map((f) => f.mes)
        .join(", ")
    : "Sin elegir";
  const n1 = s.jugadores[0].nombre.trim() || "Jugador/a 1";
  const n2 = s.jugadores[1].nombre.trim() || "Jugador/a 2";

  const payload = {
    fechas: s.fechas,
    rama: s.rama,
    nivel: s.nivel ?? "",
    jugadores: s.jugadores,
    comentarios: s.comentarios,
  };
  const valida = inscripcionSchema.safeParse(payload);
  const enEspera = resultado?.estado === "en_espera";
  const mensaje = valida.success ? mensajeInscripcion(valida.data, torneo, { enEspera }) : "";
  const mesesDe = (ids: string[]) =>
    torneo.fechas.filter((f) => ids.includes(f.id)).map((f) => f.mes);

  const confirmar = async () => {
    if (!valida.success) {
      setErrorEnvio("Hay datos incompletos. Revisalos antes de confirmar.");
      return;
    }
    setEnviando(true);
    setErrorEnvio("");
    try {
      const res = await fetch("/api/inscripciones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const cuerpo: unknown = await res.json().catch(() => null);
      if (res.status === 409) {
        const c = (cuerpo ?? {}) as { jugadores?: number[]; fechas?: string[] };
        setErrorEnvio(textoYaInscripto([n1, n2], c.jugadores ?? [], mesesDe(c.fechas ?? [])));
        return;
      }
      if (res.status === 403) {
        const c = (cuerpo ?? {}) as { error?: string; fechas?: string[] };
        setErrorEnvio(
          c.error === "fecha_cerrada"
            ? `La inscripción a ${unirConY(mesesDe(c.fechas ?? []))} todavía no está abierta. Volvé al paso 1 y sacala.`
            : "Las inscripciones están cerradas. Escribile a la organización por WhatsApp.",
        );
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      setResultado(leerResultado(cuerpo));
      dispatch({ tipo: "confirmado" });
    } catch {
      setErrorEnvio("No pudimos registrar la inscripción. Revisá tu conexión y probá de nuevo.");
    } finally {
      setEnviando(false);
    }
  };

  // Barra de navegación
  let etiquetaSiguiente = "Siguiente";
  if (s.paso === 1) etiquetaSiguiente = "Siguiente: categoría";
  if (s.paso === 2) etiquetaSiguiente = "Siguiente: la pareja";
  if (s.paso === 3)
    etiquetaSiguiente = s.activo === 0 ? "Siguiente: jugador/a 2" : "Confirmar datos";
  const listo =
    (s.paso === 1 && s.fechas.length > 0) ||
    (s.paso === 2 && !!s.rama && !!s.nivel) ||
    (s.paso === 3 &&
      (s.activo === 0
        ? jugadorValido(s.jugadores[0])
        : jugadorValido(s.jugadores[0]) && jugadorValido(s.jugadores[1])));
  const ayuda =
    s.aviso ||
    (s.paso === 1
      ? s.fechas.length
        ? `${s.fechas.length} ${s.fechas.length === 1 ? "fecha" : "fechas"}: ${fechasTexto}`
        : fechasAbiertas.length === 1
          ? "Elegí la fecha para seguir"
          : "Elegí una o más fechas"
      : s.paso === 2
        ? `${fechasTexto} · ${categoria ? categoriaTexto : "elegí la categoría"}`
        : `Completando jugador/a ${s.activo + 1}`);
  const puedeVolver = s.paso > 1 && s.paso < 4;

  if (!abiertas) return <InscripcionesCerradas />;

  return (
    <div ref={raiz} className="scroll-mt-20">
      <Stepper paso={s.paso} irA={(paso) => dispatch({ tipo: "irA", paso })} />

      <div className="mx-auto max-w-[1360px] px-5 pt-10 pb-32 sm:px-10 sm:pt-12">
        {s.paso === 1 && (
          <PasoFechas
            fechas={s.fechas}
            abiertas={fechasAbiertas}
            toggle={(id, orden) => dispatch({ tipo: "toggleFecha", id, orden })}
            todas={(orden) => dispatch({ tipo: "todasFechas", orden })}
          />
        )}
        {s.paso === 2 && (
          <PasoCategoria
            rama={s.rama}
            nivel={s.nivel}
            fechas={s.fechas}
            llenos={llenos}
            elegirRama={(rama) => dispatch({ tipo: "rama", rama })}
            elegirNivel={(nivel) => dispatch({ tipo: "nivel", nivel })}
          />
        )}
        {s.paso === 3 && (
          <PasoPareja
            estado={s}
            activar={(i) => dispatch({ tipo: "activar", i })}
            cambiar={(i, campo, valor) => dispatch({ tipo: "campo", i, campo, valor })}
            comentar={(valor) => dispatch({ tipo: "comentarios", valor })}
          />
        )}
        {s.paso === 4 && (
          <PasoPago
            pareja={`${n1} y ${n2}`}
            categoria={categoriaTexto}
            fechasTexto={fechasTexto}
            cantidadFechas={s.fechas.length}
            mensaje={mensaje}
            pago={pago}
            resultado={resultado}
            mesesSinCupo={mesesDe(resultado?.fechasSinCupo ?? [])}
            editar={() => dispatch({ tipo: "irA", paso: 3 })}
          />
        )}
      </div>

      {s.paso < 4 && (
        <div className="border-cream/10 bg-ink/90 sticky bottom-0 z-40 border-t pb-[env(safe-area-inset-bottom)] backdrop-blur-md">
          {/* Móvil: el resumen va en su propia línea arriba de los botones para que no se corte. */}
          <div className="mx-auto flex max-w-[1360px] flex-wrap items-center gap-x-3 gap-y-2 px-5 py-3 sm:flex-nowrap sm:gap-5 sm:px-10 sm:py-4">
            {puedeVolver && (
              <Button
                variant="ghost"
                onClick={() => dispatch({ tipo: "atras" })}
                className="order-2 px-2 sm:order-1 sm:px-3"
              >
                <ArrowLeft className="size-4" />
                <span className="hidden sm:inline">Atrás</span>
                <span className="sr-only sm:hidden">Atrás</span>
              </Button>
            )}
            <span
              id="wizard-ayuda"
              role="status"
              className={cn(
                "order-1 basis-full text-sm leading-snug font-semibold sm:order-2 sm:min-w-0 sm:flex-1 sm:basis-auto sm:truncate",
                s.aviso ? "text-[#FF9C6E]" : "text-dust",
              )}
            >
              {ayuda}
            </span>
            <Button
              size="lg"
              onClick={() => dispatch({ tipo: "siguiente" })}
              aria-describedby="wizard-ayuda"
              data-listo={listo}
              className="order-3 flex-1 justify-center px-5 text-[13px] sm:flex-none sm:shrink-0 sm:px-7 sm:text-[15px]"
            >
              {etiquetaSiguiente} <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      )}

      <ModalConfirmacion
        abierto={s.modal}
        fechasTexto={fechasTexto}
        categoria={categoriaTexto}
        jugadores={s.jugadores}
        enviando={enviando}
        error={errorEnvio}
        cerrar={() => {
          setErrorEnvio("");
          dispatch({ tipo: "cerrarModal" });
        }}
        confirmar={confirmar}
      />
    </div>
  );
}
