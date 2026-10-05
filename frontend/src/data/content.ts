// Fuente única de copy (es_PE). No hardcodear textos en JSX.
// Fuente de verdad visual: docs/informe-replicacion-asesoria.md

export interface NavLinkItem {
  to: string
  label: string
}

export interface StatItem {
  value: string
  label: string
  icon: string
}

export interface IconTextItem {
  title: string
  icon: string
  description: string
}

export interface ProcessStep extends IconTextItem {
  step: string
}

export interface TitleDescription {
  title: string
  description: string
}

export interface HeroCopy {
  label: string
  title: string
  description: string
}

export interface UtilFeature {
  title: string
  description: string
  highlight?: boolean
}

export interface FormField {
  label: string
  placeholder: string
}

export const PHONE = '933 125 560'
export const PHONE_INTL = '51933125560'
export const WHATSAPP_URL = 'https://wa.me/51933125560'

export const SOCIAL_LINKS: { facebook: string; instagram: string } = {
  facebook: 'https://www.facebook.com/people/Asesores-Consultores/61591517112737/',
  instagram: 'https://www.instagram.com/asesoresconsultores',
}

// Mensajes WhatsApp (es_PE). Genérico y costos confirmados por el usuario
// probando el sitio real; instalacion usa el texto de costos por defecto.
export const WA_MESSAGES: { generic: string; costos: string; instalacion: string } = {
  generic: 'Hola, quisiera información sobre sus servicios de asesoría.',
  costos:
    'Hola, quisiera consultar costos e instalación del Sistema de Utilitarios SUNAT.',
  instalacion:
    'Hola, quisiera consultar costos e instalación del Sistema de Utilitarios SUNAT.',
}

export const NAV_LINKS: NavLinkItem[] = [
  { to: '/', label: 'Inicio' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/utilitarios-sunat', label: 'Utilitarios SUNAT' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/blog', label: 'Blog' },
  { to: '/contacto', label: 'Contacto' },
]

export const HERO: {
  badge: string
  title: string
  description: string
  primaryCta: string
  secondaryCta: string
} = {
  badge: 'CONTABLE · TRIBUTARIA · LABORAL E INTEGRADOS',
  title: 'Asesoría contable, tributaria y laboral para tu empresa',
  description:
    'Acompañamos a empresas y contadores en el cumplimiento con SUNAT, la gestión de planillas y la automatización de sus procesos contables.',
  primaryCta: 'Solicitar asesoría',
  secondaryCta: 'Conocer el Sistema de Utilitarios SUNAT',
}

export const STATS: StatItem[] = [
  { value: '+25', label: 'Años de experiencia', icon: 'award' },
  { value: '', label: 'Cobertura a nivel nacional', icon: 'mapPin' },
  { value: '', label: 'Respuesta en menos de 24 horas', icon: 'clock' },
]

export const SERVICES: IconTextItem[] = [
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

export const SUNAT_SYSTEM: {
  label: string
  title: string
  description: string
  features: string[]
  cta: string
} = {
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

export const WHY_US: IconTextItem[] = [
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

export const PROCESS: ProcessStep[] = [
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

export const FINAL_CTA: TitleDescription = {
  title: 'Conversemos sobre tu empresa',
  description:
    'Cuéntanos en qué necesitas apoyo y te respondemos con una propuesta clara en menos de 24 horas. El diagnóstico inicial no tiene costo.',
}

export interface FaqItem {
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿El diagnóstico inicial tiene costo?',
    answer:
      'No. Revisamos tu situación contable, tributaria y laboral, identificamos riesgos y te decimos con claridad en qué estás al día y en qué no, sin costo ni compromiso.',
  },
  {
    question: '¿Atienden fuera de Lima?',
    answer:
      'Sí. Atendemos a empresas de todas las regiones del Perú de forma remota, con reuniones virtuales y documentación digital, y respondemos en menos de 24 horas.',
  },
  {
    question: '¿Cómo se calculan sus honorarios?',
    answer:
      'Con una propuesta a medida: definimos el alcance, los entregables y un honorario proporcional al tamaño y movimiento real de tu empresa.',
  },
  {
    question: '¿Qué es el Sistema de Utilitarios SUNAT?',
    answer:
      'Es nuestro software propio multiempresa para Windows: consulta SIRE RVIE/RCE, descarga PDF, XML y CDR, declaraciones 621, liquidación proyectada, Buzón SOL, recibos por honorarios y detracciones. El módulo de Envío SIRE está en construcción final.',
  },
  {
    question: '¿Llevan planillas y PLAME?',
    answer:
      'Sí. Elaboramos planillas, calculamos beneficios sociales, gestionamos contratos, altas y bajas en T-Registro, presentamos el PLAME y te orientamos ante fiscalizaciones de SUNAFIL.',
  },
  {
    question: '¿Qué necesito para empezar?',
    answer:
      'Para la asesoría, solo una conversación inicial. Para el Sistema de Utilitarios SUNAT necesitas Windows 10 u 11, conexión a internet y, por cada empresa, su RUC, usuario y Clave SOL.',
  },
  {
    question: '¿Puedo cambiarme si ya tengo contador?',
    answer:
      'Sí. Hacemos un diagnóstico de tu estado actual y una puesta al día ordenada: regularizamos lo pendiente y dejamos tus libros y sistemas listos, sin perder continuidad.',
  },
]

// Página /servicios (§7 del informe). Imágenes stock temporales.
export const SERVICES_HERO: HeroCopy & { image: string } = {
  label: 'SERVICIOS',
  title: 'Servicios de asesoría contable, tributaria y laboral',
  description:
    'Tres líneas de trabajo que cubren el cumplimiento contable, tributario y laboral de tu empresa en el Perú, con entregables claros y plazos definidos.',
  image: '/Servicios/hero-bg-servicios.png',
}

export const SERVICES_INTRO: TitleDescription = {
  title: 'Llevamos tu contabilidad y te asesoramos en materia contable, tributaria y laboral.',
  description:
    'Selecciona el servicio que necesitas y solicita una propuesta: el formulario llega con tu elección ya marcada.',
}

export const SCOPE_CALLOUT: TitleDescription = {
  title: 'Nuestro alcance',
  description:
    'Nos especializamos exclusivamente en asesoría contable, tributaria y laboral. Si necesitas apoyo en alguna de estas áreas, escríbenos y conversamos.',
}

export const WORK_MODES: {
  label: string
  title: string
  image: string
  imageAlt: string
  cta: string
  items: IconTextItem[]
} = {
  label: 'MODALIDADES DE TRABAJO',
  title: 'Nos adaptamos al tamaño y al momento de tu empresa',
  image: '/Servicios/seccion-servicios.png',
  imageAlt: 'Persona trabajando en laptop con factura contable',
  cta: 'Solicitar una propuesta',
  items: [
    {
      title: 'Contabilidad completa',
      icon: 'fileText',
      description:
        'Asumimos la contabilidad de tu empresa mes a mes: registro, declaraciones, planillas y estados financieros.',
    },
    {
      title: 'Apoyo especializado',
      icon: 'percent',
      description:
        'Tu equipo lleva la operación diaria y nosotros intervenimos en lo técnico: fiscalizaciones, cierres y planeamiento.',
    },
    {
      title: 'Puesta al día',
      icon: 'clipboardCheck',
      description:
        'Regularizamos periodos atrasados, ordenamos libros y dejamos tu empresa lista para operar sin contingencias.',
    },
  ],
}

export const SERVICES_CTA: TitleDescription = {
  title: '¿No sabes qué servicio necesitas?',
  description:
    'Cuéntanos cómo funciona hoy tu empresa y te decimos exactamente qué corresponde, sin costo por el diagnóstico inicial.',
}

// Página /utilitarios-sunat (§8 del informe).
export const UTIL_HERO: HeroCopy = {
  label: 'SOFTWARE MULTIEMPRESA PARA WINDOWS',
  title: 'Sistema de Utilitarios SUNAT',
  description:
    'Consultas, descargas y liquidación proyectada para trabajar con las empresas de tu cartera desde una sola aplicación.',
}

export const UTIL_MANAGE: {
  label: string
  title: string
  description: string
  cta: string
  pdfLink: string
  pdfHref: string
  modules: string
} = {
  label: 'ASESORIA · Versión 1.38',
  title: 'Toda tu gestión de consultas, organizada por empresa y periodo',
  description:
    'Trabaja desde tu computadora y conserva tus reportes en Excel y PDF. Selecciona una empresa, elige el módulo y consulta la información disponible en SUNAT.',
  cta: 'Consultar costos e instalación',
  pdfLink: 'Abrir manual completo (PDF)',
  pdfHref: '/docs/manual-utilitarios-sunat.pdf',
  modules:
    'SIRE RVIE/RCE • ENVIO SIRE (EN CONSTRUCCIÓN FINAL) • DECLARACIONES 621 • LIQUIDACION DE IMPUESTOS • CONSULTAS ESPECIFICAS • BUZON SOL • RECIBOS POR HONORARIOS • PAGO DE DETRACCIONES',
}

export const UTIL_FEATURES: { title: string; items: UtilFeature[] } = {
  title: 'Funciones del sistema',
  items: [
    {
      title: 'Consulta SIRE · RVIE y RCE',
      description:
        'Descarga propuestas y registros reemplazados, con ventas y compras en Excel. Incluye conceptos e ítems y consulta de validez de comprobantes.',
    },
    {
      title: 'Comprobantes PDF, XML y CDR',
      description:
        'Descarga comprobantes de la propuesta y realiza consultas puntuales de documentos emitidos o recibidos, hasta diez por vez.',
    },
    {
      title: 'Declaraciones 621',
      description:
        'Obtén constancias y detalles de casillas en PDF por rango de meses, junto con la liquidación en Excel.',
    },
    {
      title: 'Liquidación proyectada de impuestos',
      description:
        'Genera hojas de liquidación y determinación 621. Usa saldos y otros datos del mes anterior cuando su declaración ya fue descargada; requiere revisión del contador.',
    },
    {
      title: 'Buzón SOL',
      description:
        'Consulta mensajes y notificaciones, descarga documentos y constancias y genera un listado en Excel.',
    },
    {
      title: 'Recibos por honorarios',
      description:
        'Consulta los recibos recibidos por la empresa y descarga el reporte Excel y los PDF oficiales; XML opcional.',
    },
    {
      title: 'Consulta de pagos de detracciones',
      description:
        'Descarga constancias PDF y reportes Excel por emisor y adquiriente. Consulta depósitos realizados; no ejecuta pagos.',
    },
    {
      title: 'Envío SIRE · en construcción final',
      description:
        'Módulo en desarrollo para preparar propuestas editables y reemplazar o complementar información. No se anuncia como funcionalidad terminada.',
      highlight: true,
    },
  ],
}

export const UTIL_REQUIREMENTS: {
  title: string
  paragraphs: string[]
  cta: string
} = {
  title: 'Qué necesitas para empezar',
  paragraphs: [
    'Windows 10 u 11, conexión a internet, Edge o Chrome y Excel o un programa compatible. Para cada empresa necesitas su RUC, usuario y Clave SOL. La licencia se activa para una computadora.',
    'La información se organiza por empresa y periodo en tu equipo. Las descargas dependen de la disponibilidad de SUNAT.',
  ],
  cta: 'Solicitar instalación por WhatsApp',
}

// Página /nosotros (§9 del informe).
export const ABOUT_HERO: HeroCopy & { image: string } = {
  label: 'NOSOTROS',
  title: 'Un equipo contable que acompaña, no solo declara',
  description:
    'Somos un estudio de profesionales contables comprometidos con el cumplimiento normativo y el crecimiento de nuestros clientes en todo el Perú.',
  image: '/Nosotros/hero-bg-nosotros.png',
}

export const ABOUT_HISTORY: {
  label: string
  title: string
  image: string
  paragraphs: string[]
  checklist: string[]
} = {
  label: 'NUESTRA HISTORIA',
  title: 'Más de 25 años ordenando la contabilidad de empresas peruanas',
  image: '/Nosotros/nuestra-historia.png',
  paragraphs: [
    'Con más de 25 años de experiencia en el ámbito contable, tributario y laboral en el Perú, ASESORIA acompaña a empresas y contadores que necesitan algo más que un contador que firme declaraciones: necesitan entender sus números, anticiparse a los vencimientos y tomar decisiones con información confiable.',
    'Desde entonces atendemos a empresas de servicios, comercio, construcción y emprendimientos en crecimiento, así como a colegas contadores que delegan en nosotros la parte más técnica o más repetitiva de su carga de trabajo.',
    'Ese contacto permanente con la operación real es lo que nos llevó a desarrollar el Sistema de Utilitarios SUNAT: la mejor asesoría también consiste en devolverle horas al equipo.',
  ],
  checklist: [
    'Un asesor responsable asignado a cada empresa',
    'Calendario de vencimientos comunicado con anticipación',
    'Informes claros, sin tecnicismos innecesarios',
    'Tecnología propia para las tareas repetitivas',
  ],
}

export const ABOUT_MISSION: {
  title: string
  subtitle: string
  big: IconTextItem[]
  values: IconTextItem[]
} = {
  title: 'Misión, visión y valores',
  subtitle:
    'Principios simples que explican por qué nuestros clientes se quedan año tras año.',
  big: [
    {
      title: 'Misión',
      icon: 'target',
      description:
        'Brindar asesoría contable, tributaria y laboral confiable y oportuna, que permita a nuestros clientes cumplir con la normativa vigente y concentrarse en hacer crecer su negocio.',
    },
    {
      title: 'Visión',
      icon: 'eye',
      description:
        'Ser el estudio de referencia en el Perú para empresas y contadores que buscan cumplimiento impecable y procesos contables automatizados, con presencia a nivel nacional.',
    },
  ],
  values: [
    {
      title: 'Compromiso',
      icon: 'handshake',
      description:
        'Asumimos los plazos de tu empresa como propios y respondemos por cada entrega.',
    },
    {
      title: 'Confidencialidad',
      icon: 'shieldCheck',
      description:
        'Reserva absoluta sobre la información contable, tributaria y laboral que administramos.',
    },
    {
      title: 'Actualización permanente',
      icon: 'refreshCw',
      description:
        'Formación continua del equipo frente a cada cambio normativo.',
    },
    {
      title: 'Cercanía',
      icon: 'messagesSquare',
      description:
        'Trato directo, sin intermediarios y en un lenguaje que se entiende.',
    },
  ],
}

export const ABOUT_CTA: TitleDescription = {
  title: 'Trabajemos juntos',
  description:
    'Agenda una conversación inicial con nuestro equipo y revisemos el estado contable, tributario y laboral de tu empresa.',
}

export const BLOG_CTA: TitleDescription = {
  title: '¿Tienes una duda concreta sobre tu empresa?',
  description:
    'Los artículos orientan, pero cada empresa es distinta. Escríbenos y revisamos tu caso puntual.',
}

// Página /contacto (§11 del informe).
export const CONTACT_HERO: HeroCopy = {
  label: 'CONTACTO',
  title: 'Solicita tu asesoría',
  description:
    'Completa el formulario y te respondemos en menos de 24 horas. Si prefieres, escríbenos directamente por WhatsApp.',
}

export const CONTACT_FORM: {
  title: string
  subtitle: string
  fields: {
    name: FormField
    company: FormField
    email: FormField
    phone: FormField
    service: FormField
    message: FormField
  }
  serviceOptions: string[]
  consent: {
    prefix: string
    terms: string
    middle: string
    privacy: string
  }
  submit: string
} = {
  title: 'Cuéntanos qué necesitas',
  subtitle: 'Los campos marcados con asterisco son obligatorios.',
  fields: {
    name: { label: 'Nombre completo', placeholder: 'Ej. María Fernández' },
    company: { label: 'Empresa (opcional)', placeholder: 'Razón social o nombre comercial' },
    email: { label: 'Correo electrónico', placeholder: 'nombre@empresa.com' },
    phone: { label: 'Teléfono / WhatsApp', placeholder: '9XX XXX XXX' },
    service: { label: 'Servicio de interés', placeholder: 'Selecciona una opción' },
    message: {
      label: 'Mensaje',
      placeholder:
        'Cuéntanos brevemente el régimen de tu empresa, cuántos trabajadores tiene y qué necesitas resolver.',
    },
  },
  // Opciones confirmadas por el usuario (2026-09-27).
  serviceOptions: [
    'Asesoría Contable',
    'Asesoría Tributaria',
    'Asesoría Laboral',
    'Sistema de Utilitarios SUNAT',
    'Consulta General',
  ],
  consent: {
    prefix: 'He leído y acepto los',
    terms: 'términos y condiciones',
    middle: 'y la',
    privacy: 'política de privacidad',
  },
  submit: 'Enviar consulta',
}

export const CONTACT_FORM_ERRORS: {
  name: string
  email: string
  phone: string
  service: string
  message: string
  consent: string
} = {
  name: 'Ingresa tu nombre completo (solo letras).',
  email: 'Ingresa un correo válido (ej. nombre@empresa.com).',
  phone: 'Ingresa un celular válido de 9 dígitos.',
  service: 'Selecciona un servicio.',
  message: 'Cuéntanos un poco más (mínimo 10 caracteres).',
  consent: 'Debes aceptar los términos y la política para enviar tu consulta.',
}

export const CONTACT_SIDEBAR: {
  title: string
  description: string
  whatsappCta: string
  follow: string
  zoneTitle: string
  zoneText: string
  timeTitle: string
  timeText: string
  mapTitle: string
  mapText: string
} = {
  title: 'Contacto directo',
  description:
    '¿Prefieres conversar ahora? Escríbenos por WhatsApp y te atendemos de inmediato en horario de oficina.',
  whatsappCta: 'WhatsApp 933 125 560',
  follow: 'Síguenos:',
  zoneTitle: 'Zona de atención',
  zoneText: 'Perú — atención a nivel nacional',
  timeTitle: 'Tiempo de respuesta',
  timeText: 'Menos de 24 horas hábiles',
  mapTitle: 'Perú — atención a nivel nacional',
  mapText:
    'Trabajamos de forma remota con empresas de todas las regiones del país, con reuniones virtuales y documentación digital.',
}

export const FOOTER: { description: string } = {
  description:
    'Estudio de asesoría empresarial en el Perú. Acompañamos a empresas y contadores en el cumplimiento contable, tributario y laboral, y en la automatización de sus procesos con el Sistema de Utilitarios SUNAT.',
}

export const FOOTER_SERVICES: NavLinkItem[] = [
  { label: 'Asesoría Contable', to: '/servicios' },
  { label: 'Asesoría Tributaria', to: '/servicios' },
  { label: 'Asesoría Laboral', to: '/servicios' },
  { label: 'Sistema de Utilitarios SUNAT', to: '/utilitarios-sunat' },
]
