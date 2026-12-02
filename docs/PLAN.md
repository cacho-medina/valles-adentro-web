# Plan de desarrollo — web-publica (Valle Adentro)

Sitio público del **Valle Adentro – Circuito de Pádel de Verano** (Santa María, Catamarca · enero–marzo 2027).
Alcance de esta etapa: **solo frontend**, con imágenes y datos de placeholder. El guardado de inscripciones y la gestión quedan para el panel (repo aparte, Next.js).

Diseño de referencia: artifact "Valle Adentro — Circuito de Pádel" (`Main.dc.html` = landing, `Inscripcion.dc.html` = wizard).

---

## 1. Stack

| Necesidad           | Elección                                                                         |
| ------------------- | -------------------------------------------------------------------------------- |
| Framework           | Next.js (App Router, última estable)                                             |
| Lenguaje            | TypeScript `strict`                                                              |
| Estilos             | Tailwind CSS v4 (tokens del diseño en `@theme`)                                  |
| Fuentes             | Montserrat (variable) + Permanent Marker autoalojadas con `next/font/local`      |
| Animación de scroll | CSS `animation-timeline: view()` + fallback con `IntersectionObserver` (Firefox) |
| Animación puntual   | CSS (keyframes propias); sin librerías de animación                              |
| Formularios         | `useReducer` + `zod` (validación con el mismo esquema que el panel)              |
| Imágenes            | `next/image` (AVIF/WebP, `sizes`, lazy)                                          |
| Calidad             | ESLint + Prettier, Playwright (smoke e2e)                                        |
| Paquetes            | pnpm                                                                             |
| Deploy              | Vercel (preview por rama, producción en `main`)                                  |

## 2. Principios de arquitectura

1. **Contenido separado de la UI.** Todo dato del torneo vive en `src/content/torneo.ts`, tipado. Los componentes no tienen textos de negocio "hardcodeados". Cuando exista el panel, ese archivo se reemplaza por un fetch a su API.
2. **Contrato de inscripción compartible.** `src/lib/inscripcion/schema.ts` define el payload con `zod`. Es lo que después se comparte con el panel.
3. **Lógica pura y testeable.** Mensaje de WhatsApp, cálculo de total, formato de precio y detección de placeholders son funciones puras en `src/lib/`.
4. **Placeholders explícitos.** Los datos faltantes se marcan con `null`/flag, no con strings tipo `[ALIAS]`. La UI muestra "A confirmar" y bloquea copiar/enviar si faltan.
5. **Server Components por defecto.** Solo son client components lo que necesita interacción: cuenta regresiva, pestañas de sedes, hover de categorías, wizard, menú móvil.
6. **Mobile first.** El tráfico principal va a venir de links compartidos por WhatsApp.

## 3. Estructura de carpetas

```
web-publica/
├─ src/
│  ├─ assets/
│  │  ├─ brand/           # logo
│  │  ├─ fonts/           # woff2 autoalojadas (OFL)
│  │  └─ img/
│  │     ├─ valle/        # fotos reales: urna, pachamama, tótem, cardones, quebrada
│  │     └─ placeholders/ # fotos de pádel y premios pendientes
│  ├─ app/
│  │  ├─ layout.tsx       # fuentes, metadata base, header/footer
│  │  ├─ page.tsx         # landing
│  │  ├─ inscripcion/page.tsx
│  │  ├─ api/inscripciones/route.ts   # stub: valida y responde ok
│  │  ├─ opengraph-image.tsx
│  │  ├─ sitemap.ts · robots.ts
│  │  └─ globals.css      # tokens Tailwind, keyframes, utilidades .brush/.tear
│  ├─ components/
│  │  ├─ ui/              # Button, BrushLabel, SectionHeading, Reveal, TornPaper, Marquee, Countdown…
│  │  ├─ layout/          # SiteHeader, MobileMenu, SiteFooter
│  │  ├─ landing/         # una sección por archivo
│  │  └─ inscripcion/     # Wizard, StepFecha, StepCategoria, StepPareja, StepPago, ConfirmModal, Stepper
│  ├─ content/torneo.ts
│  └─ lib/
│     ├─ inscripcion/     # schema.ts, whatsapp.ts, total.ts
│     ├─ format.ts
│     └─ placeholders.ts
├─ tests/e2e/
└─ docs/PLAN.md
```

## 4. Modelo de contenido (placeholder)

```ts
torneo = {
  nombre, subtitulo, lugar,
  fechas: [{ id: 'ene'|'feb'|'mar', mes, dias: ['2027-01-07', …], imagen, nota }],
  sedes: [{ id, nombre, direccion: string | null, imagen }],
  categorias: { caballeros: ['8va','7ma','6ta','5ta'], damas: ['Principiantes','8va','7ma','6ta'] },
  premios: [...],
  pago: { precioPorFecha: number | null, alias, cbu, titular, banco },   // null = a confirmar
  organizadores: [{ nombre: 'Guada', whatsapp }, { nombre: 'Agucho', whatsapp }],
  inicio: '2027-01-07T08:00:00-03:00',
}
```

El precio se guarda como **número** y se formatea con `Intl.NumberFormat('es-AR')`, así se evita el `$ $15.000` del diseño.

---

## 5. Fases

Cada fase termina con un PR a `main` y un preview en Vercel.

### Fase 0 — Fundaciones

- Scaffold Next.js + TS + Tailwind + ESLint, pnpm, alias `@/`.
- Prettier, `.editorconfig`, scripts `dev`, `build`, `lint`, `typecheck`, `test:e2e`.
- Tokens del diseño: colores (`ink #140B10`, `plum #24111C`, `wine #4A1A2C`, `clay #8E2E2A`, `rust #D2551E`, `orange #F08A24`, `sand #F5B04A`, `cream #F5EBDD`, `teal #2BB3C0`, `lime #E8F24A`), tipografías, radios, sombras.
- Utilidades CSS: `.brush` (etiqueta tipo pincel), `.tear` (papel rasgado con `clip-path` generado), `.sunset` (texto con gradiente).
- Conectar repo a Vercel.

**Listo cuando:** `pnpm build` pasa y el preview muestra una página con fuentes y colores del diseño.

### Fase 1 — Contenido, tipos y lógica

- `content/torneo.ts` con placeholders.
- Migrar fotos reales del diseño (logo, urna, pachamama, tótem, cardones, quebrada) a `src/assets/img/valle/`.
- Placeholders: pareja jugando, canchas Yokavil e Illanes, jugador/a en acción, 3 por rama en Categorías y 4 de premios.
- `schema.ts` (zod): nombre y apellido, DNI 7–8 dígitos, WhatsApp ≥10 dígitos, localidad opcional, fechas ≥1, rama + nivel válido para la rama.
- `whatsapp.ts`, `total.ts`, `format.ts`, `placeholders.ts`.

**Listo cuando:** la lógica tiene tests unitarios mínimos (Vitest) y tipado sin `any`.

### Fase 2 — Sistema de UI

- `Button` (primario naranja, outline), `BrushLabel`, `SectionHeading`, `Card`.
- `Reveal`: anima al entrar en viewport (CSS nativo + fallback IO), respeta `prefers-reduced-motion`.
- `TornPaper`, `Marquee` (con separador de pelotas de pádel), `Countdown`, `CopyField`.
- Header sticky con blur. **Móvil:** logo a la izquierda, hamburguesa a la derecha, panel a pantalla completa.
- **Botón flotante** con forma de pelota de pádel abajo a la derecha que lleva a la inscripción (aparece después del hero).

**Listo cuando:** existe una ruta interna `/dev/ui` (solo en desarrollo) que muestra cada componente.

### Fase 3 — Landing

En orden del diseño, una sección por PR chico:

1. **Hero:** degradé atardecer, sol con silueta oscura de jugador sacando (SVG animado), capas de montañas que suben, título "Valle / Adentro", bajada, CTAs, cuenta regresiva.
2. **Marquee** naranja con pelotas como separador.
3. **Manifiesto:** Deporte / Comunidad / Encuentro.
4. **Energía:** foto a pantalla completa con zoom-out al scrollear.
5. **Fechas:** 3 tarjetas con fotos de Santa María; linkean a `/inscripcion?fecha=ene|feb|mar`.
6. **Sedes:** pestañas Yokavil / Illanes con dirección (placeholder) y foto.
7. **Categorías:** tablero oscuro, filas que se iluminan en lima; foto que cambia por hover y por foco/tap en móvil.
8. **Premios:** fondo terracota + franja damero.
9. **Inscripción y pagos:** 3 pasos + foto circular con texto girando.
10. **CTA final** con cuenta regresiva grande.
11. **Footer:** organizadores, fechas, sedes, wordmark gigante.

**Listo cuando:** la landing completa se ve bien en 360, 768, 1024 y 1440 px.

### Fase 4 — Wizard de inscripción

- Página `/inscripcion` con cabecera collage y stepper (Fecha → Categoría → Pareja → Pago).
- Estado en un `useReducer` (`estado.ts`, con tests); preselección de fecha desde `?fecha=`; borrador en `sessionStorage`.
- Validación por paso con zod; errores accesibles (`aria-invalid`, `aria-describedby`).
- Paso 3: dos jugadores/as con tarjetas de resumen y estado.
- Modal de confirmación antes del pago.
- Paso 4: total calculado, datos bancarios con `CopyField`, botones de WhatsApp a Guada o Agucho con el mensaje armado.
- `POST /api/inscripciones`: valida con el schema y responde `{ ok: true }` (sin guardar). Punto de enganche futuro con el panel.
- Si faltan datos de pago: aviso visible, copiar deshabilitado.

**Listo cuando:** se puede completar el flujo entero en móvil y escritorio y el mensaje de WhatsApp sale correcto.

### Fase 5 — Responsive y accesibilidad

- Revisión por breakpoint; el hero y el wizard son los críticos.
- Navegación con teclado, foco visible, contraste AA, `alt` en todas las fotos reales, `lang="es-AR"`.
- `prefers-reduced-motion` desactiva animaciones decorativas.
- Resultado: auditoría axe (WCAG 2.1 AA) sin violaciones en la landing, en los 4 pasos del formulario y con el menú móvil abierto; sin scroll horizontal en 360, 768, 1024 y 1440 px; enlace "Saltar al contenido" y foco visible en todos los controles.

### Fase 6 — SEO y compartir

- `metadata` por página, descripción, `themeColor`.
- Imagen Open Graph generada (`opengraph-image.tsx`) — clave porque el link se va a compartir por WhatsApp.
- Favicon / íconos desde el logo, `sitemap.ts`, `robots.ts`.
- JSON-LD `SportsEvent` por cada fecha.
- URL del sitio: `https://vallesadentro.joaquinmedina.com.ar` (configurable con `NEXT_PUBLIC_SITE_URL`).
- La imagen para compartir (`src/app/opengraph-image.jpg`, 1200×630) es estática: hay que regenerarla si cambian las fechas o la identidad.

### Fase 7 — Performance y QA

- Objetivos Lighthouse móvil: Performance ≥ 90, Accesibilidad ≥ 95, LCP < 2,5 s, CLS < 0,1.
- Pesos de imagen controlados, `priority` solo en el hero.
- Playwright: smoke de landing + flujo completo del wizard.
- Pruebas manuales en Chrome, Safari iOS, Firefox y Android de gama media.
- Resultado (Lighthouse móvil simulado, build de producción, 3 corridas):

  | Página         | Performance | Accesibilidad | Buenas prácticas | SEO | LCP       | CLS   |
  | -------------- | ----------- | ------------- | ---------------- | --- | --------- | ----- |
  | `/`            | 99–100      | 100           | 100              | 100 | 0,9–1,0 s | 0,001 |
  | `/inscripcion` | 92–97       | 100           | 100              | 100 | 1,7–3,2 s | 0     |

- Ajustes: las animaciones de entrada arrancan en opacidad 0,01 (con 0 Chrome no cuenta el elemento para el LCP); el formulario se prerenderiza sin depender de `?fecha=` (se aplica al montar); imágenes visibles al cargar con `loading="eager"` y la primera fecha con `fetchPriority="high"`.
- E2E: `pnpm test:e2e` (móvil y escritorio). Contra un deploy: `BASE_URL=https://… pnpm test:e2e`.
- Pendiente manual: probar en celulares reales (Safari iOS, Android gama media) y medir con PageSpeed Insights sobre producción.

### Fase 8 — Lanzamiento

- ✅ Repo en GitHub (`cacho-medina/valles-adentro-web`) y proyecto en Vercel (`valles-adentro-web`) con producción en `main`.
- Vercel Analytics (opcional).
- ✅ Dominio: `vallesadentro.joaquinmedina.com.ar` (DNS en Vercel, verificado).
- Checklist de reemplazo de placeholders antes de anunciar.

---

## 6. Estado

| Fase                          | Estado      |
| ----------------------------- | ----------- |
| 0 — Fundaciones               | ✅          |
| 1 — Contenido, tipos y lógica | ✅          |
| 2 — Sistema de UI             | ✅          |
| 3 — Landing                   | ✅          |
| 4 — Wizard                    | ✅          |
| 5 — Responsive y a11y         | ✅          |
| 6 — SEO                       | ✅          |
| 7 — Performance y QA          | ✅          |
| 8 — Lanzamiento               | ⏳ en curso |

## 7. Flujo de trabajo

- Rama `main` protegida; ramas `feat/<fase>-<tema>`.
- Commits convencionales (`feat:`, `fix:`, `chore:`…).
- Cada PR con preview de Vercel y capturas en móvil.

## 8. Pendientes del cliente (no bloquean el desarrollo)

- [ ] Precio por fecha (y si hay descuento por las 3)
- [ ] Alias, CBU/CVU, titular, banco
- [ ] Direcciones de Complejo Yokavil e Illanes Pádel
- [ ] Fotos reales de pádel (4) y, si hay, de las canchas
- [ ] Logo en alta resolución / vector
- [x] Dominio (subdominio de joaquinmedina.com.ar, por ahora)
- [ ] Texto breve de uso de datos personales (DNI y teléfono)

## 9. Fuera de alcance de esta etapa

Guardar inscripciones, cupos, estados de pago, autenticación y panel de organizadores. Todo eso va en el repo del panel.
