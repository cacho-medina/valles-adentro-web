# web-publica — Valle Adentro

Sitio público del **Valle Adentro – Circuito de Pádel de Verano** (Santa María, Catamarca · enero–marzo 2027).

Stack: Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · pnpm · Vercel.

## Desarrollo

```bash
pnpm install
pnpm dev            # http://localhost:3000
```

| Script           | Qué hace                            |
| ---------------- | ----------------------------------- |
| `pnpm dev`       | Servidor de desarrollo              |
| `pnpm build`     | Build de producción                 |
| `pnpm typecheck` | Genera tipos de rutas y corre `tsc` |
| `pnpm lint`      | ESLint                              |
| `pnpm test`      | Tests unitarios (Vitest)            |
| `pnpm format`    | Prettier                            |

En desarrollo, `/dev/ui` muestra el catálogo de componentes.

## Dónde está cada cosa

- `src/content/torneo.ts` — datos del torneo (fechas, sedes, categorías, pago, organizadores).
- `src/lib/inscripcion/` — esquema de inscripción, total y mensaje de WhatsApp.
- `src/components/ui/` — sistema de UI.
- `src/assets/` — logo, fotos y fuentes.

## Deploy

- Repo: `cacho-medina/valles-adentro-web` · Proyecto en Vercel: `valles-adentro-web`.
- Cada push a `main` despliega a producción en https://vallesadentro.joaquinmedina.com.ar. Las otras ramas generan un preview.
- Variable de entorno: `NEXT_PUBLIC_SITE_URL` (ver `.env.example`).

Plan de desarrollo: [`docs/PLAN.md`](docs/PLAN.md)
