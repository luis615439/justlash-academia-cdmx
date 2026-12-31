---
name: mystery-shopper-qa
description: "Trigger: QA cliente real, mystery shopper, probar landing, auditar formulario, validar WhatsApp. Audita la landing en navegador como alumna real."
license: Apache-2.0
metadata:
  author: "justlash-academia-cdmx"
  version: "1.0"
---

## Activation Contract

Activa esta skill cuando:
- Se modifique la landing, el formulario (`LashLeadForm`), el calificador (`LashQualifierDrawer`) o rutas API (`/api/leads`, `/api/qualifier`).
- El usuario pida probar la web como cliente/alumna real, hacer QA antes de publicar o verificar la derivación a WhatsApp.

No la actives para cambios puramente de documentación o refactorizaciones sin impacto en UI, formularios o APIs.

## Hard Rules

- **Una norma escrita no es un candado**: nunca envíes mensajes reales de WhatsApp ni publiques cambios externos; detente en la URL prellenada (`wa.me/...`) y valida su contenido sin enviar.
- **Cero datos inventados**: si un precio, fecha o dato no aparece en la interfaz ni en las fuentes del proyecto, reporta literalmente `"no lo dice"`.
- **Puerto libre obligatorio**: levanta desarrollo local con `npx next dev -p 3002` para no colisionar con el puerto `3000`.
- **Prueba real + evidencia**: no declares "arreglado" tras editar código; vuelve a ejecutar el flujo completo en el navegador con un caso nuevo.
- **Permisos seguros**: en el navegador, usa solo el host local o el dominio autorizado; nunca toques pasarelas de pago ni cuentas personales.

## Decision Gates

| Escenario | Acción |
| --- | --- |
| Solo cambio visual / copy | Recorrer vista escritorio y móvil, verificar CTA primario y `CLS` visual. |
| Cambio en formulario (`LashLeadForm`) | Probar inputs límite (teléfono con espacios, guiones, nombre corto) + caso feliz + URL `wa.me`. |
| Cambio en calificador (`LashQualifierDrawer`) | Completar flujo de máximo 3 datos y validar `notas_handoff` + URL `wa.me`. |
| Bug detectado durante QA | Documentar reproducción exacta, corregir código, correr `npm run build` y repetir el flujo con otro usuario ficticio. |

## Execution Steps

Sigue el contrato de 4 líneas (**Dónde mirar · Qué hacer · Qué comprobar · Cuándo parar**):

1. **Dónde mirar**: `http://localhost:3002` (desktop y viewport móvil) y las respuestas de red de `/api/leads` y `/api/qualifier`.
2. **Qué hacer**:
   - Actúa como una alumna nueva que entra por primera vez sin conocimiento técnico.
   - Prueba `LashLeadForm` con entradas reales sucias: teléfono con espacios (`55 1234 5678`), guiones (`55-1234-5678`), nombre de 1 letra y número incompleto.
   - Prueba el caso válido completo seleccionando nivel y horario distintos al valor por defecto.
   - Si aplica, abre `LashQualifierDrawer` y verifica que capture máximo 3 datos (nombre, nivel/necesidad, disponibilidad) sin inventar precios ni fechas.
3. **Qué comprobar**:
   - Mensajes de error visibles y claros (cero fallos silenciosos).
   - El payload enviado a `/api/leads` conserva los datos elegidos (no sobrescribe nivel ni horario).
   - La URL final `https://wa.me/5215645993819?text=...` contiene el nombre, nivel y disponibilidad exactos.
   - En móvil no hay desbordamiento horizontal, botones cortados ni superposición del CTA.
4. **Cuándo parar a preguntar**:
   - Antes de abrir WhatsApp real o enviar cualquier mensaje externo.
   - Si encuentras discrepancias de precios, horarios o copy comercial que no estén declarados en el proyecto.

## Output Contract

Entrega un reporte breve con:
- **Casos probados** (desktop / móvil / entradas límite / caso feliz).
- **Evidencia** (resultado HTTP o texto exacto de la URL `wa.me` verificada y hallazgos visuales).
- **Fallos encontrados y correcciones** (o confirmación explícita de cero bloqueos).
- **Estado de re-prueba** tras cada corrección y resultado de `npm run build`.

## References

- `AGENTS.md` — gobernanza CRO, puerto `3002` y reglas del proyecto.
- `src/components/LashLeadForm.tsx` — formulario principal de captura y armado de resumen WhatsApp.
- `src/components/LashQualifierDrawer.tsx` — asistente pre-calificador y persistencia de `notas_handoff`.
