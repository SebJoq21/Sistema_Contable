# AGENTS.md — Proyecto Sistema Contable / Sitio ASESORIA

> Guía técnica para agentes IA y desarrolladores. Fuente de verdad visual/funcional: `docs/informe-replicacion-asesoria.md`.

## 1. Qué es este proyecto

**ASESORIA** = estudio peruano de asesoría **contable, tributaria y laboral** + producto propio **Sistema de Utilitarios SUNAT**.

- **Landing corporativa (alcance actual):** replicar el sitio original (Inicio completo + stubs de 5 páginas) con React + Vite, deploy en Vercel.
- **Producto Utilitarios SUNAT (visión):** app de escritorio/PC multiempresa que automatiza entorno SIRE de SUNAT: consulta SIRE RVIE/RCE, conceptos/ítems, PDF/XML/CDR y validez de comprobantes, declaraciones 621 y liquidación proyectada, Buzón SOL, recibos por honorarios, consulta de pagos de detracciones. Envío SIRE en construcción final.
- **Idioma:** español Perú (`es_PE`). Teléfono/WhatsApp: `933 125 560`. Cobertura nacional, respuesta <24h, +25 años experiencia.

## 2. Estructura del monorepo

```
./
├── frontend/   # Landing React+Vite (este ticket). Base compilable + Home completo.
├── backend/    # Reservado. Futuro API/servicios del sistema contable. NO tocar en este ticket.
├── docs/
│   └── informe-replicacion-asesoria.md  # Especificación funcional y visual. Leer antes de codificar.
├── AGENTS.md   # Este archivo (técnico).
└── OPENCODE.md # Flujo operativo con OpenCode (no duplicar aquí).
```

Si `frontend/` está vacío, inicializar con Vite React. Si ya tiene código, respetar lo existente y solo completar lo faltante.

## 3. Stack y rutas

- **Framework:** React 19 + Vite + TypeScript estricto (`.tsx`/`.ts`, `tsc -b` en el build). **Routing:** `react-router-dom` con rutas `/`, `/servicios`, `/utilitarios-sunat`, `/nosotros`, `/blog`, `/contacto` (+ `/blog/:slug`).
- **Estilos:** Tailwind CSS. **Iconos:** `lucide-react`. **Fuentes:** `Playfair Display` (H1/H2 serif) + `Inter` (cuerpo/nav/botones) vía Google Fonts.
- **SEO Home:** title `ASESORIA | Asesoría contable, tributaria y laboral en Perú`, meta description y OG según `docs/informe-replicacion-asesoria.md` §1. Mantener en `index.html`.

## 4. Sistema visual (no improvisar)

- Acento: `#E15B32`. Fondo oscuro: `#132339` / `#0F1C2E`. Títulos: `#152238`. Párrafos: `#5B6B7D`. Fondo alterno: `#F6F7F9`. Cards `#FFFFFF`. Icono claro `#FBE3D8`. Bordes `#E7E9EC`. WhatsApp `#25D366`.
- Pills para botones, cards redondeadas 12–16px, sombra suave, contenedor max 1200–1280px, header blanco sticky.
- Orden Home obligatorio: Hero → StatsBar → Servicios → Sistema SUNAT → Por qué elegirnos → Cómo trabajamos → CTA final → Footer. Detalle de copy en `docs/informe-replicacion-asesoria.md` §5.
- Todo el copy va en `src/data/content.js`, no hardcodeado en JSX.

## 5. Arquitectura frontend esperada

```
frontend/src/
├── components/layout/Header.jsx, Footer.jsx, WhatsAppFloatButton.jsx
├── components/ui/Button.jsx, SectionLabel.jsx, Badge.jsx, IconCard.jsx
├── components/sections/Hero.jsx, StatsBar.jsx, ServicesSection.jsx, SunatSystemSection.jsx, WhyChooseUsSection.jsx, ProcessSection.jsx, FinalCtaSection.jsx
├── pages/Home.jsx, Services.jsx, UtilitariosSunat.jsx, About.jsx, Blog.jsx, Contact.jsx
├── data/content.js
├── App.jsx, main.jsx, index.css
```

`Button.jsx` variantes: `primary | outline-dark | outline-light | whatsapp`. `IconCard.jsx` reutilizable en Servicios / Por qué / Cómo.

## 6. Comandos

```bash
cd frontend
npm install
npm run dev      # desarrollo
npm run build    # verificación obligatoria antes de dar por terminado
npm run preview  # vista previa build
```

Deploy Vercel con preset Vite, sin `vercel.json` obligatorio.

## 7. Reglas para agentes

1. Leer `docs/informe-replicacion-asesoria.md` antes de crear/editar UI.
2. No inventar textos, teléfonos, cifras ni servicios. Si falta dato de páginas no cubiertas (Servicios detalle, Utilitarios, Nosotros, Blog, Contacto, logo HD, fotos), usar placeholder explícito + foto stock similar (oficina/laptop) y anotarlo.
3. No modificar `backend/`. No commitear ni pushear sin orden explícita.
4. Mantener componentes pequeños y reutilizables. Español `es_PE` en toda la UI.
5. Verificar con `npm run build` al finalizar cada fase.
