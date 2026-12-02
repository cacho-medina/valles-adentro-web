import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { torneo } from "@/content/torneo";
import "./globals.css";

// Fuentes autoalojadas (OFL): no dependen de Google Fonts en build ni en runtime.
const montserrat = localFont({
  src: "../assets/fonts/montserrat-latin-wght.woff2",
  variable: "--font-montserrat",
  weight: "100 900",
  display: "swap",
});

const marker = localFont({
  src: "../assets/fonts/permanent-marker-latin-400.woff2",
  variable: "--font-marker",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${torneo.nombre} — ${torneo.subtitulo}`,
    template: `%s · ${torneo.nombre}`,
  },
  description: torneo.descripcion,
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#140B10",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      data-scroll-behavior="smooth"
      className={`${montserrat.variable} ${marker.variable}`}
    >
      <body className="min-h-dvh">
        <a
          href="#contenido"
          className="bg-orange text-ink sr-only rounded-full px-5 py-3 font-extrabold focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100]"
        >
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
