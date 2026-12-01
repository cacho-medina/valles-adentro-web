<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Proyecto: web-publica (Valle Adentro)

Sitio público del circuito de pádel Valle Adentro. Plan completo en `docs/PLAN.md`.

- **Contenido**: todo dato del torneo vive en `src/content/torneo.ts` (tipos en `types.ts`). No hardcodear datos de negocio en componentes. `null` = dato a confirmar; `placeholder: true` = foto a reemplazar.
- **Contrato de inscripción**: `src/lib/inscripcion/schema.ts` (zod). Se comparte con el panel de gestión.
- **Estilos**: Tailwind v4, tokens en `src/app/globals.css` (`@theme`). Utilidades de marca: `h-display`, `caps`, `brush`, `marker`, `text-sunset`, `bg-sky`.
- **Fuentes**: autoalojadas en `src/assets/fonts` con `next/font/local` (no usar Google Fonts).
- **Imágenes**: en `src/assets/img`, importadas estáticamente y servidas con `next/image`.
- **Animación de scroll**: usar `<Reveal>`; respeta `prefers-reduced-motion` y tiene fallback para Firefox.
- **Idioma**: textos en español rioplatense (voseo).
- Antes de cerrar un cambio: `pnpm typecheck && pnpm lint && pnpm test && pnpm build`.
