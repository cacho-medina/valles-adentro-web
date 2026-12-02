import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE_URL } from "@/content/sitio";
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

const titulo = `${torneo.nombre} — ${torneo.subtitulo}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: titulo, template: `%s · ${torneo.nombre}` },
  description: torneo.descripcion,
  applicationName: torneo.nombre,
  keywords: [
    "pádel",
    "torneo de pádel",
    "Santa María",
    "Catamarca",
    "Valles Calchaquíes",
    "circuito de verano",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    siteName: torneo.nombre,
    title: titulo,
    description: torneo.descripcion,
  },
  twitter: { card: "summary_large_image", title: titulo, description: torneo.descripcion },
  formatDetection: { telephone: false },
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
