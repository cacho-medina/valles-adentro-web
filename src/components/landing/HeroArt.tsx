/** Ilustraciones del hero: sol con jugador sacando, montañas, cardones y río. Todo decorativo. */

import { cn } from "@/lib/cn";

export function SunPlayer() {
  return (
    <svg
      viewBox="0 0 420 470"
      className="anim-sun-in relative size-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="hero-sun" cx="42%" cy="38%" r="70%">
          <stop offset="0" stopColor="#FFE0A0" />
          <stop offset=".45" stopColor="#F7A13A" />
          <stop offset="1" stopColor="#D2551E" />
        </radialGradient>
      </defs>
      <circle cx="215" cy="215" r="185" fill="url(#hero-sun)" />
      <g fill="#140B10">
        <g className="anim-lean" style={{ transformOrigin: "232px 252px" }}>
          <g className="anim-toss" style={{ transformOrigin: "208px 160px" }}>
            <path d="M208 160 L168 232" stroke="#140B10" strokeWidth="17" strokeLinecap="round" />
            <circle cx="166" cy="236" r="9" />
          </g>
          <path d="M203 150 Q230 136 260 150 L254 256 L210 256 Z" />
          <circle cx="234" cy="118" r="24" />
          <path d="M212 112 Q234 82 258 108 Z" />
          <path d="M212 110 L188 116" stroke="#140B10" strokeWidth="7" strokeLinecap="round" />
          <g className="anim-racket" style={{ transformOrigin: "252px 160px" }}>
            <path d="M252 160 L276 236" stroke="#140B10" strokeWidth="16" strokeLinecap="round" />
            <path d="M276 236 L285 264" stroke="#140B10" strokeWidth="9" strokeLinecap="round" />
            <ellipse cx="294" cy="300" rx="25" ry="34" transform="rotate(-18 294 300)" />
          </g>
        </g>
        <path d="M206 248 h52 l8 42 h-32 l-6 -14 l-8 16 h-30 z" />
        <path
          d="M222 268 L192 330 L180 396"
          fill="none"
          stroke="#140B10"
          strokeWidth="25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M248 268 L266 330 L284 394"
          fill="none"
          stroke="#140B10"
          strokeWidth="25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <ellipse cx="170" cy="404" rx="24" ry="10" />
        <ellipse cx="294" cy="402" rx="24" ry="10" />
      </g>
      <circle className="anim-serve-ball" cx="170" cy="230" r="9" fill="#E8F24A" />
    </svg>
  );
}

/** `compacto` achica montañas y cardones para cabeceras más bajas (página de inscripción). */
export function Mountains({ compacto = false }: { compacto?: boolean }) {
  const capa = "absolute inset-0 size-full";
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 bottom-0",
        compacto ? "h-[200px] sm:h-[300px]" : "h-[300px] sm:h-[470px]",
      )}
    >
      <div className="anim-rise absolute inset-0" style={{ animationDelay: ".1s" }}>
        <svg viewBox="0 0 1440 460" preserveAspectRatio="none" className={`px-m1 ${capa}`}>
          <path
            d="M0 330 L80 290 L150 310 L230 250 L300 280 L380 220 L450 260 L540 200 L620 240 L700 170 L780 220 L860 150 L930 200 L1010 110 L1080 160 L1150 70 L1220 130 L1290 90 L1360 140 L1440 100 V460 H0 Z"
            fill="#6B2133"
          />
          <g fill="#F5EBDD" opacity=".9">
            <path d="M1150 70 L1130 95 L1141 92 L1150 102 L1159 90 L1170 96 Z" />
            <path d="M1010 110 L994 130 L1004 127 L1012 136 L1019 125 L1027 129 Z" />
            <path d="M1290 90 L1275 108 L1285 105 L1292 114 L1299 103 L1307 107 Z" />
            <path d="M860 150 L848 165 L856 163 L862 170 L868 161 L874 164 Z" />
          </g>
        </svg>
      </div>
      <div className="anim-rise absolute inset-0" style={{ animationDelay: ".25s" }}>
        <svg viewBox="0 0 1440 460" preserveAspectRatio="none" className={`px-m2 ${capa}`}>
          <path
            d="M0 380 L120 330 L210 350 L330 290 L420 330 L520 270 L640 320 L760 250 L860 300 L980 220 L1090 270 L1200 190 L1300 240 L1440 180 V460 H0 Z"
            fill="#4A1A2C"
          />
          <path
            d="M0 380 L120 330 L210 350 L330 290 L420 330 L520 270 L640 320 L760 250 L860 300 L980 220 L1090 270 L1200 190 L1300 240 L1440 180"
            fill="none"
            stroke="#F08A24"
            strokeWidth="2.5"
            opacity=".55"
          />
          <g fill="none" stroke="#8E2E2A" strokeWidth="3" opacity=".6" strokeLinecap="round">
            <path d="M760 262 L716 300 M770 290 L736 320 M980 236 L934 284 M992 268 L950 306 M1200 204 L1150 250 M1212 236 L1170 276 M520 284 L478 318 M330 304 L292 334" />
          </g>
        </svg>
      </div>
      <div className="anim-rise absolute inset-0" style={{ animationDelay: ".4s" }}>
        <svg viewBox="0 0 1440 460" preserveAspectRatio="none" className={`px-m3 ${capa}`}>
          <path
            d="M0 410 C 160 380, 260 400, 380 370 C 520 335, 640 380, 780 350 C 920 320, 1040 360, 1180 320 C 1300 290, 1380 310, 1440 300 V460 H0 Z"
            fill="#2A1420"
          />
          <path
            d="M0 410 C 160 380, 260 400, 380 370 C 520 335, 640 380, 780 350 C 920 320, 1040 360, 1180 320 C 1300 290, 1380 310, 1440 300"
            fill="none"
            stroke="#F5B04A"
            strokeWidth="2"
            opacity=".5"
          />
          <path
            className="anim-shimmer"
            d="M0 432 C 300 410, 600 448, 900 425 C 1150 405, 1300 438, 1440 422 L1440 434 C 1300 450, 1150 417, 900 437 C 600 460, 300 422, 0 444 Z"
            fill="#2BB3C0"
          />
          <path
            d="M0 444 C 300 422, 600 460, 900 437 C 1150 417, 1300 450, 1440 434 V460 H0 Z"
            fill="#140B10"
          />
        </svg>
        {/* Cardones */}
        <svg
          viewBox="0 0 1440 300"
          preserveAspectRatio="xMidYMax slice"
          className={cn(
            "absolute inset-x-0 w-full",
            compacto ? "bottom-[12px] h-[130px] sm:h-[190px]" : "bottom-[18px] h-[200px] sm:h-[300px]",
          )}
        >
          <g fill="none" stroke="#140B10" strokeLinecap="round" strokeLinejoin="round">
            <path d="M90 290 V150 M90 225 H62 V180 M90 200 H118 V160" strokeWidth="15" />
            <path d="M210 292 V210 M210 255 H190 V228" strokeWidth="10" />
            <path d="M1250 290 V120 M1250 205 H1214 V150 M1250 175 H1286 V128" strokeWidth="17" />
            <path d="M1360 292 V205 M1360 250 H1382 V222" strokeWidth="10" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export function Grain() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full opacity-[.18] mix-blend-overlay"
    >
      <filter id="hero-grain">
        <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#hero-grain)" />
    </svg>
  );
}
