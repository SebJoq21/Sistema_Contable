// Fuente única de copy (es_PE). No hardcodear textos en JSX.
// Fuente de verdad visual: docs/informe-replicacion-asesoria.md

export const PHONE = '933 125 560'
export const WHATSAPP_URL = 'https://wa.me/51933125560'

export const NAV_LINKS = [
  { to: '/', label: 'Inicio' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/utilitarios-sunat', label: 'Utilitarios SUNAT' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/blog', label: 'Blog' },
  { to: '/contacto', label: 'Contacto' },
]

export const HERO = {
  badge: 'CONTABLE · TRIBUTARIA · LABORAL E INTEGRADOS',
  title: 'Asesoría contable, tributaria y laboral para tu empresa',
  description:
    'Acompañamos a empresas y contadores en el cumplimiento con SUNAT, la gestión de planillas y la automatización de sus procesos contables.',
  primaryCta: 'Solicitar asesoría',
  secondaryCta: 'Conocer el Sistema de Utilitarios SUNAT',
}

export const STATS = [
  { value: '+25', label: 'Años de experiencia', icon: 'award' },
  { value: '', label: 'Cobertura a nivel nacional', icon: 'mapPin' },
  { value: '', label: 'Respuesta en menos de 24 horas', icon: 'clock' },
]

export const SERVICES = [
  {
    title: 'Asesoría Contable',
    icon: 'calculator',
    description:
      'Llevamos la contabilidad de tu empresa y te asesoramos contablemente. Registro y llevado de libros contables, elaboración de estados financieros, conciliaciones bancarias, control de activos y ordenamiento de tu información contable para que tomes decisiones con datos claros.',
  },
  {
    title: 'Asesoría Tributaria',
    icon: 'building',
    description:
      'Te asesoramos tributariamente. Determinación y presentación de declaraciones mensuales y anuales, planeamiento tributario, acompañamiento en fiscalizaciones y requerimientos de SUNAT, y orientación para el correcto cumplimiento de tus obligaciones.',
  },
  {
    title: 'Asesoría Laboral',
    icon: 'users',
    description:
      'Te asesoramos laboralmente. Elaboración de planillas, cálculo de beneficios sociales, contratos de trabajo, altas y bajas en T-Registro, presentación del PLAME y orientación en el cumplimiento de la normativa laboral vigente.',
  },
]

export const SUNAT_SYSTEM = {
  label: 'NUESTRO SISTEMA PROPIO',
  title: 'Sistema de Utilitarios SUNAT',
  description:
    'Gestiona múltiples empresas y automatiza las principales tareas del entorno SIRE de SUNAT desde tu PC: accede, consulta, descarga y valida información de forma rápida, segura y centralizada.',
  features: [
    'Gestión multiempresa y consulta SIRE RVIE/RCE',
    'Conceptos, ítems, PDF, XML, CDR y validez de comprobantes',
    'Declaraciones 621 y liquidación proyectada de impuestos',
    'Buzón SOL, recibos por honorarios y consulta de pagos de detracciones',
    'Envío SIRE: en construcción final',
  ],
  cta: 'Ver más',
}

export const WHY_US = [
  {
    title: 'Atención personalizada',
    icon: 'shield',
    description:
      'Un asesor asignado que conoce tu empresa por nombre, responde tus consultas y te explica cada obligación en lenguaje claro.',
  },
  {
    title: 'Actualización normativa permanente',
    icon: 'book',
    description:
      'Seguimos cada cambio de SUNAT, SUNAFIL y del entorno SIRE para que tu empresa se adelante a las nuevas exigencias.',
  },
  {
    title: 'Tecnología propia',
    icon: 'settings',
    description:
      'Nuestro Sistema de Utilitarios SUNAT automatiza descargas, validaciones y consultas que antes tomaban horas.',
  },
  {
    title: 'Confidencialidad total',
    icon: 'shieldCheck',
    description:
      'Tu información financiera y la de tus trabajadores se maneja bajo estrictos protocolos de reserva profesional.',
  },
]

export const PROCESS = [
  {
    step: '01',
    title: 'Diagnóstico inicial sin costo',
    icon: 'clipboard',
    description:
      'Revisamos tu situación contable, tributaria y laboral, identificamos riesgos y te decimos con claridad en qué estás al día y en qué no.',
  },
  {
    step: '02',
    title: 'Propuesta a medida',
    icon: 'fileText',
    description:
      'Definimos el alcance del servicio, los entregables y un honorario proporcional al tamaño y movimiento real de tu empresa.',
  },
  {
    step: '03',
    title: 'Implementación y puesta al día',
    icon: 'workflow',
    description:
      'Regularizamos lo pendiente, ordenamos la información y dejamos configurados los sistemas y libros que tu operación necesita.',
  },
  {
    step: '04',
    title: 'Acompañamiento mensual permanente',
    icon: 'calendar',
    description:
      'Cada mes declaramos, informamos y te alertamos con anticipación de cada vencimiento y cada cambio normativo relevante.',
  },
]

export const FINAL_CTA = {
  title: 'Conversemos sobre tu empresa',
  description:
    'Cuéntanos en qué necesitas apoyo y te respondemos con una propuesta clara en menos de 24 horas. El diagnóstico inicial no tiene costo.',
}

export const FOOTER = {
  description:
    'Estudio de asesoría empresarial en el Perú. Acompañamos a empresas y contadores en el cumplimiento contable, tributario y laboral, y en la automatización de sus procesos con el Sistema de Utilitarios SUNAT.',
}
