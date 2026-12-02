"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

/**
 * Aparece al entrar en pantalla.
 * Si el navegador soporta scroll-driven animations, todo lo resuelve el CSS ([data-reveal]).
 * Si no (Firefox), un IntersectionObserver marca data-reveal="in".
 */
export function Reveal({
  as: Tag = "div",
  delay,
  stagger = 0,
  className,
  style,
  children,
}: {
  as?: ElementType;
  /** Retraso (s) del fallback con IntersectionObserver. Por defecto: stagger × 0,12 s */
  delay?: number;
  /** 0, 1 o 2: escalona la entrada dentro de un grupo */
  stagger?: 0 | 1 | 2;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()")) return;
    if (!("IntersectionObserver" in window)) {
      el.dataset.reveal = "in";
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.reveal = "in";
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal=""
      data-stagger={stagger || undefined}
      className={className}
      style={{ ...style, ["--reveal-delay" as string]: `${delay ?? stagger * 0.12}s` }}
    >
      {children}
    </Tag>
  );
}
