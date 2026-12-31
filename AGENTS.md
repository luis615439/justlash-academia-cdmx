# Gobernanza de Landing Page CRO (Golden Starter)

Antes de modificar componentes, estilos o rutas API en este proyecto, lee y aplica estrictamente los tres skills globales ubicados en `/Volumes/IA_LAB_DAT/skills/`:
1. `/Volumes/IA_LAB_DAT/skills/skill-ui-cro.md` — Jerarquía tipográfica modular, retícula 4/8pt, arquitectura de 7 bloques CRO y prohibición de patrones oscuros.
2. `/Volumes/IA_LAB_DAT/skills/skill-nextjs-rigor.md` — Cero llamadas no deterministas en Server Components estáticos, validación API estricta y `npm run build` obligatorio antes de cerrar.
3. `/Volumes/IA_LAB_DAT/skills/skill-ai-guardrails.md` — Temperatura baja (`0.2`), cero invención de precios/fechas y captura máxima de 3 datos antes de transferir a WhatsApp.

## Skills del Proyecto
- `skills/mystery-shopper-qa/SKILL.md` — Auditoría QA en navegador como alumna real (inputs sucios, móvil, verificación de `/api/leads`, `/api/qualifier` y URL `wa.me` sin enviar mensajes reales).

## Reglas de Entorno
- Nunca commitear `.env.local` ni llaves privadas.
- Al iniciar en desarrollo local, usar un puerto libre (`npx next dev -p 3002`) para no colisionar con `segundo-cerebro-webdesign` (`3000`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
