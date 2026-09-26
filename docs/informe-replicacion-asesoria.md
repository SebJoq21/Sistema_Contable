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
├── components/ui/Button.jsx, SectionLabel.jsx, Badge.jsx, IconCard.jsx
├── components/sections/Hero.jsx, StatsBar.jsx, ServicesSection.jsx, SunatSystemSection.jsx, WhyChooseUsSection.jsx, ProcessSection.jsx, FinalCtaSection.jsx
├── pages/Home.jsx, Services.jsx, UtilitariosSunat.jsx, About.jsx, Blog.jsx, Contact.jsx
├── data/content.js
├── App.jsx, main.jsx
```

## 7. Pendiente (no visible en capturas Inicio)

Servicios detalle, Utilitarios SUNAT (capturas software), Nosotros, Blog, Contacto (campos form), logo HD, fotos reales (hero/workspace — usar stock similar si no se recuperan).

## 8. Siguiente paso

Con capturas de las otras 5 páginas se amplía este informe. Mientras tanto es suficiente para construir el Inicio completo.
