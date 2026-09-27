// Listado del Blog (§10 del informe). Imágenes stock remotas temporales.
// TODO: reemplazar por las imágenes reales de cada artículo.
export const blogPosts = [
  {
    slug: 'sunat-amplia-plazo-sire-2027',
    dateDisplay: '30 de agosto de 2026',
    tag: 'Tributaria',
    title: 'SUNAT amplía el plazo del SIRE: no habrá multas hasta febrero de 2027',
    excerpt:
      'La Resolución 000041-2026-SUNAT/700000 amplía la facultad discrecional de SUNAT y da plazo hasta el 28 de febrero de 2027 para regularizar el Registro de Ventas y el Registro de Compras electrónicos en el SIRE. Te lo explicamos en simple.',
    image:
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=60',
    watermark: false,
  },
  {
    slug: 'planilla-electronica-errores-sunafil',
    dateDisplay: '28 de agosto de 2026',
    tag: null,
    title: 'Planilla electrónica: errores frecuentes que generan multas SUNAFIL',
    excerpt:
      'Registrar tarde a un trabajador, calcular mal un beneficio o no entregar boletas son las causas más comunes de sanción. Repasamos los errores que más vemos y cómo corregirlos antes de una inspección.',
    image:
      'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=60',
    watermark: true,
  },
  {
    slug: 'sire-que-cambia-para-tu-empresa',
    dateDisplay: '24 de agosto de 2026',
    tag: null,
    title: 'SIRE: qué cambia para tu empresa y cómo prepararte',
    excerpt:
      'El Registro de Ventas e Ingresos y el Registro de Compras Electrónico reemplazan a la forma tradicional de llevar los libros. Revisamos qué implica el cambio y los pasos concretos para llegar preparado.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=60',
    watermark: true,
  },
  {
    slug: 'cronograma-obligaciones-tributarias',
    dateDisplay: '18 de agosto de 2026',
    tag: null,
    title: 'Cronograma de obligaciones tributarias: cómo no perder una fecha',
    excerpt:
      'Cada año SUNAT publica el cronograma de vencimientos según el último dígito del RUC. Te explicamos cómo leerlo, qué obligaciones incluye y cómo organizar tu calendario interno para no pagar multas por olvidos.',
    image:
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=60',
    watermark: true,
  },
]

export const BLOG_HERO = {
  label: 'BLOG',
  title: 'Actualidad contable, tributaria y laboral',
  description:
    'Artículos prácticos sobre SUNAT, planillas, SIRE y gestión contable, escritos por nuestro equipo para empresas peruanas.',
  // TODO: reemplazar por foto real de documentos/escritorio del sitio original
  image:
    'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=60',
}
