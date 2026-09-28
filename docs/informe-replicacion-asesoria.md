# Informe de Replicación — Sitio "ASESORIA"
### Especificación funcional y visual para reconstrucción con React + Vite (deploy en Vercel)

> Fuente de verdad para reconstruir el sitio desde cero. Basado en capturas reales de la página de Inicio del sitio original creado con SupercoolIA. Idioma `es_PE`.

## 1. Resumen del proyecto

- **Nombre / marca:** ASESORIA
- **Rubro:** Estudio de asesoría contable, tributaria y laboral en Perú + producto propio "Sistema de Utilitarios SUNAT".
- **Tipo:** Landing / sitio corporativo multi-sección one-page para Inicio, con páginas adicionales enlazadas en el menú.
- **SEO original:**
  - Title: `ASESORIA | Asesoría contable, tributaria y laboral en Perú`
  - Meta description: `Asesoría contable, tributaria y laboral en Perú. Cumplimiento SUNAT, planillas PLAME, fiscalizaciones SUNAFIL y el Sistema de Utilitarios SUNAT para automatizar tu gestión contable.`
  - Keywords: asesoría contable Perú, asesoría tributaria, asesoría laboral, sistema SIRE, SUNAT, PLAME, SUNAFIL, contabilidad para empresas
  - OG description: `Acompañamos a empresas y contadores en el cumplimiento con SUNAT, la gestión de planillas y la automatización de sus procesos contables con el Sistema de Utilitarios SUNAT.`
  - Twitter card: summary_large_image

## 2. Stack técnico

- React 18 + Vite
- React Router: `/`, `/servicios`, `/utilitarios-sunat`, `/nosotros`, `/blog`, `/contacto`
- Tailwind CSS (cards redondeadas, badges, pills, espaciados amplios)
- `lucide-react` (calculadora, edificio, personas, escudo, libro, engranaje, portapapeles, etc.)
- Fuentes Google Fonts:
  - Encabezados H1/H2: serif elegante **Playfair Display**
  - Cuerpo/nav/botones: **Inter** o **Poppins**
- Deploy: Vercel (preset Vite estándar)

## 3. Paleta de colores

| Uso | Color | Hex |
|---|---|---|
| Acento principal (botones, links activos, iconos, números) | Naranja / rojo ladrillo | `#E15B32` |
| Fondo oscuro (hero, CTA final, footer) | Azul marino muy oscuro | `#132339` / `#0F1C2E` |
| Títulos sobre fondo claro | Azul marino oscuro | `#152238` |
| Párrafos | Gris azulado medio | `#5B6B7D` |
| Secciones alternas | Gris muy claro | `#F6F7F9` |
| Cards | Blanco | `#FFFFFF` |
| Iconos círculos claros (Servicios) | Durazno pálido + icono naranja | `#FBE3D8` |
| Iconos cuadrados oscuros (Por qué / Cómo) | Azul marino | mismo hero |
| Botón WhatsApp / CTA verde | Verde WhatsApp | `#25D366` |
| Bordes | Gris muy claro | `#E7E9EC` |

Estilo: pills, cards `border-radius` 12–16px, sombras suaves, mucho blanco, contenedor máx 1200–1280px.

## 4. Header (fijo, todas las páginas)

- Izquierda: logo cinta/pliegue rojo-rosado + "ASESORIA" serif + tagline `CONTABLE · TRIBUTARIA · LABORAL E INTEGRADOS`.
- Centro: Inicio | Servicios | Utilitarios SUNAT | Nosotros | Blog | Contacto. Activo en naranja con underline.
- Derecha: teléfono `933 125 560` + CTA naranja pill "Solicitar asesoría".
- Blanco, sticky, sombra sutil.
- Flotante WhatsApp verde pill inferior derecha: "Escríbenos".

## 5. Secciones de Inicio (en orden)

### 5.1 Hero
- Fondo foto profesional oficina + overlay azul marino semitransparente.
- Badge pill borde blanco: `CONTABLE · TRIBUTARIA · LABORAL E INTEGRADOS`
- H1 serif blanco: "Asesoría contable, tributaria y laboral para tu empresa"
- Párrafo: "Acompañamos a empresas y contadores en el cumplimiento con SUNAT, la gestión de planillas y la automatización de sus procesos contables."
- Botones: naranja "Solicitar asesoría →" + outline blanco "Conocer el Sistema de Utilitarios SUNAT".

### 5.2 Barra de estadísticas
Fondo blanco, 3 bloques: `+25` naranja "Años de experiencia" / pin "Cobertura a nivel nacional" / reloj "Respuesta en menos de 24 horas".

### 5.3 Nuestros Servicios
- Fondo gris claro. Label naranja "NUESTROS SERVICIOS".
- H2 serif: "Todo el cumplimiento de tu empresa, en un solo estudio".
- Botón outline pill derecha: "Ver todos los servicios →".
- 3 cards (círculo durazno, título serif, link naranja "Solicitar este servicio →"):
  1. **Asesoría Contable** — Registro y llevado de libros, EEFF, conciliaciones, activos, orden contable.
  2. **Asesoría Tributaria** — Declaraciones mensuales/anuales, planeamiento, fiscalizaciones SUNAT.
  3. **Asesoría Laboral** — Planillas, beneficios sociales, contratos, T-Registro, PLAME, normativa laboral.

### 5.4 Sistema de Utilitarios SUNAT
- 2 columnas texto/imagen. Label "NUESTRO SISTEMA PROPIO". H2 "Sistema de Utilitarios SUNAT".
- Párrafo: multiempresa, automatiza SIRE desde PC: acceso, consulta, descarga y validación centralizada.
- Checks naranjas: multiempresa y SIRE RVIE/RCE; Conceptos, ítems, PDF, XML, CDR y validez; Declaraciones 621 y liquidación proyectada; Buzón SOL, RxH y detracciones; Envío SIRE en construcción final.
- Botón naranja "Ver más →". Imagen workspace laptop + marco naranja decorativo.

### 5.5 ¿Por qué elegirnos?
- Fondo gris. Label "NUESTRA DIFERENCIA". H2 "¿Por qué elegirnos?". Sub: "Más que un proveedor: un equipo que responde, se anticipa y cuida la información de tu empresa."
- 4 cards (icono cuadrado azul marino):
  1. Atención personalizada — asesor asignado, lenguaje claro.
  2. Actualización normativa permanente — SUNAT, SUNAFIL, SIRE.
  3. Tecnología propia — automatiza descargas/validaciones.
  4. Confidencialidad total — reserva profesional.

### 5.6 Cómo trabajamos
- Fondo blanco. Label "CÓMO TRABAJAMOS". H2 "Un proceso claro, de principio a fin". Sub: alcance, responsable y tiempos desde día 1.
- 4 cards numeradas 01-04 (número gris claro + icono azul):
  1. Diagnóstico inicial sin costo — revisión contable/tributaria/laboral y riesgos.
  2. Propuesta a medida — alcance, entregables, honorario según tamaño/movimiento.
  3. Implementación y puesta al día — regularizar, ordenar, configurar libros/sistemas.
  4. Acompañamiento mensual — declaraciones, informes, alertas de vencimientos.

### 5.7 CTA final
- Fondo azul marino. H2 blanco "Conversemos sobre tu empresa". Párrafo: propuesta clara <24h, diagnóstico sin costo.
- Botones: verde WhatsApp "Escríbenos al 933 125 560" + outline blanco "Enviar una consulta →".

### 5.8 Footer
- Mismo azul marino. Col1: logo en tarjeta blanca + descripción estudio Perú. Col2 Navegación (6 links). Col3 Servicios (4). Col4 Contacto: WhatsApp 933 125 560, Perú nacional, <24h, FB/IG, botón "Solicitar asesoría".
- Barra: `© 2026 ASESORIA. Todos los derechos reservados.` + `Contable, Tributaria, Laboral e Integrados`.

## 6. Arquitectura React sugerida

```
src/
├── components/layout/Header.jsx, Footer.jsx, WhatsAppFloatButton.jsx
├── components/ui/Button.jsx (variantes: primary | brick | outline-dark | outline-light | whatsapp), SectionLabel.jsx, Badge.jsx, IconCard.jsx
├── components/ui (páginas internas)/CalloutBox.jsx, FeatureListItem.jsx, ServicesGrid.jsx, NumberedFeatureCard.jsx, SoftwareMockupCard.jsx, InlinePdfLink.jsx
├── components/sections/Hero.jsx, StatsBar.jsx, ServicesSection.jsx, SunatSystemSection.jsx, WhyChooseUsSection.jsx, ProcessSection.jsx, FinalCtaSection.jsx
├── components/sections (páginas internas)/ServicesHero.jsx, ServicesIntroSection.jsx, WorkModesSection.jsx, UtilHero.jsx, UtilManageSection.jsx, UtilFeaturesSection.jsx, UtilRequirementsSection.jsx, AboutHero.jsx, AboutHistorySection.jsx, AboutMissionSection.jsx, BlogHero.jsx, BlogGridSection.jsx
├── components/blog/BlogPostCard.jsx
├── components/contact/ContactForm.jsx, DirectContactCard.jsx, LocationMapCard.jsx
├── components/ui (contacto)/FormInput.jsx, FormSelect.jsx, FormTextarea.jsx, Checkbox.jsx
├── pages/BlogPost.jsx (stub temporal del detalle /blog/:slug)
├── utils/whatsapp.js  # buildWhatsAppUrl(message) + openWhatsApp(message), teléfono 51933125560
├── pages/Home.jsx, Services.jsx, UtilitariosSunat.jsx, About.jsx, Blog.jsx, Contact.jsx
├── data/content.js
├── App.jsx, main.jsx
```

## 7. Página: `/servicios`

> Header y footer idénticos a §4 y §5.8, solo cambia el link activo a **"Servicios"**.

### 7.1 Hero de la página
- Fondo azul marino oscuro + foto stock calculadora/documentos derecha con overlay oscuro.
- Label naranja: **"SERVICIOS"**. H1 serif blanco: "Servicios de asesoría contable, tributaria y laboral".
- Párrafo gris claro: "Tres líneas de trabajo que cubren el cumplimiento contable, tributario y laboral de tu empresa en el Perú, con entregables claros y plazos definidos."
- Separador naranja corto ~40px.

### 7.2 Sección "Llevamos tu contabilidad..."
- Fondo blanco. H2 serif sin label: "Llevamos tu contabilidad y te asesoramos en materia contable, tributaria y laboral."
- Párrafo: "Selecciona el servicio que necesitas y solicita una propuesta: el formulario llega con tu elección ya marcada."
- **3 cards idénticas en contenido a §5.3** — mismo componente `ServicesGrid`/`IconCard` desde `data/content.js`, no duplicar. Links simples a `/contacto` (sin query param, por decisión 2026-09-27).

### 7.3 Callout "Nuestro alcance"
- Caja fondo durazno pálido `#FDEEE8`, borde sutil, rounded, padding generoso.
- Título serif: "Nuestro alcance". Texto: "Nos especializamos exclusivamente en asesoría contable, tributaria y laboral. Si necesitas apoyo en alguna de estas áreas, escríbenos y conversamos."

### 7.4 Sección "Modalidades de trabajo"
- Fondo gris claro, 2 columnas: imagen stock laptop/factura izquierda (rounded, mismo tratamiento que SUNAT Home) + contenido derecha.
- Label: **"MODALIDADES DE TRABAJO"**. H2: "Nos adaptamos al tamaño y al momento de tu empresa".
- 3 ítems con `FeatureListItem` (cuadrado blanco + icono naranja):
  1. **Contabilidad completa** (documento) — "Asumimos la contabilidad de tu empresa mes a mes: registro, declaraciones, planillas y estados financieros."
  2. **Apoyo especializado** (`%`) — "Tu equipo lleva la operación diaria y nosotros intervenimos en lo técnico: fiscalizaciones, cierres y planeamiento."
  3. **Puesta al día** (portapapeles check) — "Regularizamos periodos atrasados, ordenamos libros y dejamos tu empresa lista para operar sin contingencias."
- Botón naranja: **"Solicitar una propuesta →"** a `/contacto`.

### 7.5 CTA final "¿No sabes qué servicio necesitas?"
- Mismo componente `FinalCtaSection` parametrizado con `title`/`description` props.
- H2: "¿No sabes qué servicio necesitas?". Párrafo: "Cuéntanos cómo funciona hoy tu empresa y te decimos exactamente qué corresponde, sin costo por el diagnóstico inicial."
- Botones: verde WhatsApp + outline blanco (idénticos).

### 7.6 Footer
- Idéntico a §5.8.

### 7.7 Componentes nuevos
```
src/components/ui/
├── CalloutBox.jsx      # caja "Nuestro alcance"
├── FeatureListItem.jsx # icono cuadrado + título + descripción
└── ServicesGrid.jsx    # grid 3 IconCard reutilizado Home/Servicios
```

## 8. Página: `/utilitarios-sunat`

> Header y footer idénticos a §4 y §5.8, solo cambia el link activo a **"Utilitarios SUNAT"**.

### 8.1 Hero de la página
- Fondo azul marino oscuro + textura/imagen tenue oscurecida a la derecha.
- Label naranja: **"SOFTWARE MULTIEMPRESA PARA WINDOWS"**. H1 serif blanco: "Sistema de Utilitarios SUNAT".
- Párrafo gris claro: "Consultas, descargas y liquidación proyectada para trabajar con las empresas de tu cartera desde una sola aplicación."
- Separador naranja corto (mismo que hero Servicios).

### 8.2 Sección "Toda tu gestión de consultas..."
- Fondo blanco, 2 columnas (texto izq / mockup der).
- Columna texto: label **"ASESORIA · Versión 1.38"**, H2 "Toda tu gestión de consultas, organizada por empresa y periodo", párrafo Excel/PDF por empresa-módulo, botón ladrillo **`brick` `#C1481F`** "Consultar costos e instalación" (abre WhatsApp con mensaje predefinido, no navegación interna), link subrayado "Abrir manual completo (PDF)" (`target="_blank"`, archivo en `public/docs/manual-utilitarios-sunat.pdf`).
- Columna imagen: `SoftwareMockupCard` con borde naranja fino, logo ASESORIA, "SISTEMA DE UTILITARIOS SUNAT" y lista mayúsculas con `•` (SIRE RVIE/RCE • ENVIO SIRE en construcción • 621 • LIQUIDACION • CONSULTAS • BUZON SOL • RxH • DETRACCIONES). Carátula estática, no funcional. Imagen stock temporal por decisión 2026-09-27.

### 8.3 Sección "Funciones del sistema"
- Fondo gris claro. H2 sin label: "Funciones del sistema".
- Grid 8 cards numeradas `01`–`08` (2 col desktop, 1 mobile) con `NumberedFeatureCard`:
  1. Consulta SIRE · RVIE y RCE — propuestas, reemplazados, ventas/compras Excel, conceptos/ítems, validez.
  2. Comprobantes PDF, XML y CDR — propuesta + puntuales (hasta 10 por vez).
  3. Declaraciones 621 — constancias/detalle casillas PDF por rango + liquidación Excel.
  4. Liquidación proyectada — hojas 621, usa saldos mes anterior descargado; requiere revisión contador.
  5. Buzón SOL — mensajes, documentos/constancias, listado Excel.
  6. Recibos por honorarios — recibidos, Excel + PDF oficiales; XML opcional.
  7. Pagos de detracciones — constancias PDF + Excel por emisor/adquiriente; consulta depósitos, no paga.
  8. Envío SIRE · en construcción final — `variant="highlight"` fondo `#FDF6E3` + borde naranja; no anunciar como terminado.

### 8.4 Sección "Qué necesitas para empezar"
- Fondo blanco. H2 "Qué necesitas para empezar". Párrafos: (1) Windows 10/11, internet, Edge/Chrome, Excel/compatible, RUC+usuario+Clave SOL por empresa, licencia por computadora. (2) Organización por empresa/periodo en equipo; descargas según disponibilidad SUNAT.
- Botón ladrillo "Solicitar instalación por WhatsApp" (WhatsApp con mensaje predefinido).

### 8.5 Footer
- Idéntico a §5.8.

### 8.6 Componentes / helper nuevos
```
src/components/ui/
├── NumberedFeatureCard.jsx   # número 01-08 + título + descripción; variant default|highlight
├── SoftwareMockupCard.jsx    # carátula estática con borde naranja
└── InlinePdfLink.jsx         # link subrayado que abre PDF en pestaña nueva
```
`Button.jsx` suma variante `brick`. Helper `src/utils/whatsapp.js` centraliza `buildWhatsAppUrl`/`openWhatsApp` (tel `51933125560`). Mensajes en `content.js` (`WA_MESSAGES`): genérico e instalación-costos confirmados por el usuario probando el sitio real; instalación-WhatsApp usa el texto de costos por defecto hasta confirmación (ver tabla §8.6 del informe completo del usuario).

## 9. Página: `/nosotros`

> Header y footer idénticos a §4 y §5.8, solo cambia el link activo a **"Nosotros"**.

### 9.1 Hero de la página
- Fondo azul marino oscuro + foto stock reunión desenfocada a la derecha con overlay (mismo patrón que heros internos).
- Label naranja: **"NOSOTROS"**. H1 serif blanco: "Un equipo contable que acompaña, no solo declara".
- Párrafo gris claro: "Somos un estudio de profesionales contables comprometidos con el cumplimiento normativo y el crecimiento de nuestros clientes en todo el Perú."
- Separador naranja corto.

### 9.2 Sección "Nuestra historia"
- Fondo blanco, 2 columnas: imagen stock reunión/tablet izquierda (rounded) + texto derecha.
- Label **"NUESTRA HISTORIA"**, H2 "Más de 25 años ordenando la contabilidad de empresas peruanas", 3 párrafos (25 años/experiencia, sectores + colegas contadores, origen del Sistema SUNAT).
- Grid checklist 2×2 con `ChecklistGrid` (check naranja + texto, sin card): asesor asignado, calendario anticipado, informes claros, tecnología propia.

### 9.3 Sección "Misión, visión y valores"
- Fondo gris claro. H2 centrado "Misión, visión y valores" + subtítulo "Principios simples que explican por qué nuestros clientes se quedan año tras año."
- Fila superior: 2 cards grandes `IconCard` light círculo durazno (`Target`/`Eye`): Misión y Visión.
- Fila inferior: 4 cards pequeñas `IconCard` dark con `Diamond` repetido intencionalmente: Compromiso, Confidencialidad, Actualización permanente, Cercanía.

### 9.4 Sección "Cómo trabajamos"
- Mismo `ProcessSection` del Home reutilizado, sin cambios.

### 9.5 CTA final "Trabajemos juntos"
- Mismo `FinalCtaSection` con props `ABOUT_CTA` (H2 "Trabajemos juntos" + párrafo agenda inicial). WhatsApp con mensaje genérico confirmado.

### 9.6 Footer
- Idéntico a §5.8.

### 9.7 Componentes nuevos
```
src/components/ui/
└── ChecklistGrid.jsx     # grid 2 col con check + texto (sin card), usado en 9.2
```
Misión/Visión y valores reutilizan `IconCard` tal cual (solo cambia el grid). `ProcessSection` y `FinalCtaSection` confirmados como compartidos Home/Servicios/Utilitarios/Nosotros.

## 10. Página: `/blog` (listado)

> Header y footer idénticos a §4 y §5.8, link activo **"Blog"**. El detalle `/blog/:slug` queda fuera de alcance por ahora (stub temporal).

### 10.1 Hero
- Fondo navy + foto stock escritorio desenfocada derecha con overlay. Label **"BLOG"**, H1 "Actualidad contable, tributaria y laboral", párrafo SUNAT/planillas/SIRE para empresas peruanas, separador naranja.

### 10.2 Grid de artículos
- Fondo blanco, sin label ni H2. Grid 3 col desktop (1 mobile) con 4 artículos (3+1, dejando 2 huecos).
- Card: imagen arriba (3 con watermark logo ASESORIA esquina sup. derecha; la #1 documento oficial sin watermark), fecha con calendario naranja uppercase, tag pill durazno opcional (solo #1 "TRIBUTARIA"), título serif 2-3 líneas, extracto gris, link naranja "Leer artículo →" a `/blog/:slug`.

### 10.3 Artículos (reciente → antiguo)
1. 30/08/2026 · TRIBUTARIA · "SUNAT amplía el plazo del SIRE: no habrá multas hasta febrero de 2027" (Res. 000041-2026-SUNAT/700000, RVIE/RCE hasta 28/02/2027).
2. 28/08/2026 · sin tag · "Planilla electrónica: errores frecuentes que generan multas SUNAFIL".
3. 24/08/2026 · sin tag · "SIRE: qué cambia para tu empresa y cómo prepararte".
4. 18/08/2026 · sin tag · "Cronograma de obligaciones tributarias: cómo no perder una fecha".
Ver textos exactos en `src/data/blogPosts.js`.

### 10.4 CTA final
- Mismo `FinalCtaSection` con `BLOG_CTA`: H2 "¿Tienes una duda concreta sobre tu empresa?" + "Los artículos orientan, pero cada empresa es distinta. Escríbenos y revisamos tu caso puntual." WhatsApp genérico confirmado.

### 10.5 Footer
- Idéntico a §5.8.

### 10.6 Datos
- `src/data/blogPosts.js`: array con slug, dateDisplay, tag|null, title, excerpt, image (stock remoto temporal + TODO), watermark bool.

### 10.7 Componentes nuevos
```
src/components/
├── ui/Tag.jsx            # pill durazno/naranja opcional
└── blog/BlogPostCard.jsx # imagen + watermark + fecha + tag + título + extracto + link
```
Detalle `/blog/:slug` implementado para `sunat-amplia-plazo-sire-2027` (2026-09-27): body tipado en `blogPosts.js` + `ARTICLE_GENERIC_CTA` + componentes `ArticleHero/Intro/BodyRenderer/Cta/GenericCta`. Posts sin `body` muestran hero + extracto + CTA genérico.

### 10.8 Pendiente
- Imágenes reales de los 4 artículos, detalle `/blog/:slug`, confirmar si hay más de 4 o paginación.

## 11. Página: `/contacto`

> Header y footer idénticos a §4 y §5.8, link activo **"Contacto"**. Sin CTA final: pasa directo del formulario al footer.

### 11.1 Hero
- Fondo navy + foto stock escritorio derecha con overlay. Label **"CONTACTO"**, H1 "Solicita tu asesoría", párrafo "<24h + WhatsApp directo", separador naranja.

### 11.2 Principal: formulario + sidebar (fondo gris, form 2fr + sidebar 1fr)
- Card formulario blanca: H2 "Cuéntanos qué necesitas" + nota de obligatorios. Grid 2 col: Nombre* (`Ej. María Fernández`), Empresa opcional, Email* , Teléfono* (`9XX XXX XXX`); ancho completo: Servicio* (select `Selecciona una opción`), Mensaje* (placeholder régimen/trabajadores/necesidad). Checkbox autorización WhatsApp/SMS. Botón naranja con avión de papel "Enviar consulta".
- **Opciones del select (confirmadas 2026-09-27):** Asesoría Contable, Asesoría Tributaria, Asesoría Laboral, Sistema de Utilitarios SUNAT, Consulta General.
- **Envío (decisión 2026-09-27):** WhatsApp redirect — arma mensaje con los campos y abre `wa.me` vía `buildWhatsAppUrl`. Sin backend.
- Sidebar: card navy "Contacto directo" (botón verde full-width mensaje genérico, redes naranjas, zona nacional, <24h hábiles) + card blanca con mapa Leaflet+OSM de Perú/Sudamérica sin pin y texto de atención remota nacional.

### 11.3 Footer
- Idéntico a §5.8, sin CTA intermedio.

### 11.4 Componentes nuevos
```
src/components/
├── ui/FormInput.jsx, FormSelect.jsx, FormTextarea.jsx, Checkbox.jsx
└── contact/ContactForm.jsx, DirectContactCard.jsx, LocationMapCard.jsx
```

## 12. Contenido pendiente de confirmar

Las 6 páginas + detalle de los 4 artículos documentados e implementados. Falta: logo HD, fotos reales, manual PDF real, mensaje WhatsApp de "Solicitar instalación".

## 13. Recomendación de siguiente paso

Detalle de artículos `/blog/:slug` + activos reales (logo, fotos, PDF). El sitio base en React + Vite ya cubre las 6 páginas.
