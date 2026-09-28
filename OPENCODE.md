# OPENCODE.md — Flujo operativo con OpenCode (ASESORIA)

> Este archivo NO duplica `AGENTS.md`. `AGENTS.md` = qué construir. Este archivo = cómo trabajar con OpenCode en este repo.

## 1. Rol de cada archivo

- `AGENTS.md`: spec técnica, stack, rutas, paleta, arquitectura, reglas de copy.
- `docs/informe-replicacion-asesoria.md`: fuente de verdad visual/funcional. Cargar con Read antes de tocar UI.
- `OPENCODE.md` (este): permisos, modos, comandos y secuencia de trabajo.

## 2. Modos

- **Plan mode (`Tab`):** solo lectura, proponer plan + archivos afectados. Usar para features nuevas.
- **Build mode (`Tab`):** ejecutar cambios. Cambiar solo cuando el plan esté aprobado.
- Si el usuario pide diagnóstico, inspeccionar `frontend/src`, no adivinar.

## 3. Permisos y límites

- Trabajar solo en `frontend/` y `docs/`. **No tocar `backend/`** en este ticket (reservado sistema contable futuro).
- No `git commit/push`, no crear `vercel.json`, no cambiar config sin pedir.
- No instalar dependencias globales. Todo con `npm` dentro de `frontend/`.
- Lazy-load: no leer todo el repo de golpe; leer `AGENTS.md` → `docs/informe...` → solo los componentes necesarios.
- Nunca editar archivos con PowerShell (`Set-Content`, `WriteAllLines`, etc.): corrompen el UTF-8 sin BOM (tildes → mojibake). Solo herramientas de edición/escritura.

## 4. Secuencia estándar

1. Leer `AGENTS.md` + sección correspondiente de `docs/informe-replicacion-asesoria.md`.
2. Crear/editar en orden: `src/data/content.js` → `components/ui/*` → `components/layout/*` → `components/sections/*` → `pages/*` → `App.jsx`.
3. Textos solo desde `content.js`. Faltantes de Servicios/Utilitarios/Nosotros/Blog/Contacto: placeholder explícito `/* TODO: pendiente captura original */`.
4. Verificar: `cd frontend; npm run build`. Si falla, corregir y repetir. `npm run preview` opcional.
5. Resumir al usuario: archivos tocados + build OK + pendientes.

## 5. Comandos útiles

```bash
cd frontend
npm install
npm run dev
npm run build
npm run preview
```

TUI: `/init` (mejorar AGENTS.md), `/share` (compartir sesión), `/undo` + `/redo` (revertir).

## 6. Convenciones OpenCode aquí

- Español `es_PE` en respuestas y UI.
- Componentes pequeños, props claras, Tailwind antes que CSS custom.
- `Button` variantes: `primary | outline-dark | outline-light | whatsapp`.
- Toda imagen externa: stock oficina/laptop + comentario de reemplazo por foto real.
- Al terminar cada fase: actualizar `AGENTS.md` solo si cambia stack/estructura/comandos; si no, no tocarlo.
