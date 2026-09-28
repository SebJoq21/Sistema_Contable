// Listado del Blog (§10 del informe). Imágenes stock remotas temporales.
// TODO: reemplazar por las imágenes reales de cada artículo.

export interface ListItem {
  lead?: string
  text: string
}

export type ArticleBlock =
  | { type: 'paragraph'; text: string; boldLead?: string }
  | { type: 'heading'; text: string }
  | { type: 'image'; caption: string; src?: string }
  | { type: 'orderedList'; items: ListItem[] }
  | { type: 'unorderedList'; items: ListItem[] }

export interface ArticleCta {
  text: string
  contactLabel: string
  whatsappMessage: string
}

export interface BlogPost {
  slug: string
  dateDisplay: string
  tag: string | null
  title: string
  excerpt: string
  image: string
  watermark: boolean
  body?: ArticleBlock[]
  cta?: ArticleCta
}

export const blogPosts: BlogPost[] = [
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
    body: [
      {
        type: 'paragraph',
        text: 'El domingo 30 de agosto de 2026 se publicó en el diario oficial El Peruano la Resolución de Superintendencia Nacional Adjunta de Tributos Internos N° 000041-2026-SUNAT/700000. Suena complicado, pero la idea de fondo es sencilla y es una buena noticia para las empresas: SUNAT amplía el plazo para ponerse al día con el SIRE sin que te apliquen multa.',
      },
      {
        type: 'image',
        src: '/Blog/articulo1-real.png',
        caption:
          'Resolución N° 000041-2026-SUNAT/700000, publicada en El Peruano el 30 de agosto de 2026.',
      },
      { type: 'heading', text: '¿Qué dice la norma, en pocas palabras?' },
      {
        type: 'paragraph',
        text: 'SUNAT tiene una herramienta llamada facultad discrecional. En simple: es la potestad de decidir NO aplicar la multa aunque la infracción exista, siempre que se cumplan las condiciones que ella misma establece. Esta resolución amplía esa facultad en dos sentidos.',
      },
      {
        type: 'orderedList',
        items: [
          {
            lead: 'Amplía los periodos alcanzados.',
            text: 'Ahora también quedan incluidas las infracciones que se configuren por los periodos de agosto, setiembre, octubre, noviembre y diciembre de 2026, y enero de 2027.',
          },
          {
            lead: 'Prorroga el plazo para subsanar.',
            text: 'Se extiende hasta el 28 de febrero de 2027 el plazo para generar el Registro de Ventas e Ingresos electrónico y el Registro de Compras electrónico a través del SIRE, o para hacer los ajustes que correspondan mediante ese mismo sistema.',
          },
        ],
      },
      { type: 'heading', text: '¿A qué infracciones se aplica?' },
      {
        type: 'paragraph',
        text: 'La resolución se refiere a las infracciones tipificadas en los numerales 2 y 10 del artículo 175 del Código Tributario (cuyo Texto Único Ordenado fue aprobado por el Decreto Supremo N° 133-2013-EF). En términos prácticos, son las que se cometen cuando los libros y registros electrónicos no se llevan en la forma y condiciones establecidas, o cuando las operaciones no se anotan dentro de los plazos previstos en el registro electrónico que la empresa está obligada a llevar.',
      },
      {
        type: 'paragraph',
        text: 'Esta norma se apoya en un antecedente: amplía lo ya dispuesto en el anexo de la Resolución de Superintendencia Nacional Adjunta de Tributos Internos N° 000039-2023-SUNAT/700000, específicamente en los supuestos para la aplicación de la facultad discrecional.',
      },
      { type: 'heading', text: '¿Qué significa esto para tu empresa?' },
      {
        type: 'unorderedList',
        items: [
          {
            lead: 'Tienes margen para regularizar.',
            text: 'Si tu Registro de Ventas e Ingresos o tu Registro de Compras electrónico en el SIRE está atrasado o con observaciones, puedes ponerlo al día hasta el 28 de febrero de 2027.',
          },
          {
            lead: 'La cobertura llega hasta enero de 2027.',
            text: 'Los periodos de agosto a diciembre de 2026 y enero de 2027 están dentro del alcance de la medida.',
          },
          {
            lead: 'No es una eliminación de la obligación.',
            text: 'La obligación de llevar los registros electrónicos sigue vigente. Lo que se amplía es el plazo para subsanar sin sanción; el registro igual se tiene que generar.',
          },
          {
            lead: 'Conviene no dejarlo para el final.',
            text: 'Febrero de 2027 parece lejano, pero regularizar varios periodos a la vez toma tiempo, sobre todo si manejas más de una empresa.',
          },
        ],
      },
      { type: 'heading', text: 'Nuestra recomendación' },
      {
        type: 'paragraph',
        text: 'Aprovecha esta ventana para hacer una revisión ordenada: identifica qué periodos tienes pendientes, valida que la información del SIRE coincida con tus comprobantes y regulariza mes por mes en lugar de acumular todo para el cierre del plazo. Si administras varias empresas, automatizar la descarga y validación te ahorra semanas de trabajo manual.',
      },
      {
        type: 'paragraph',
        text: 'En ASESORÍA acompañamos a empresas y contadores en este proceso. Revisamos el estado de tus registros, te indicamos qué periodos debes subsanar y te ayudamos a dejarlos conformes dentro del plazo. Escríbenos por WhatsApp al 933 125 560 y lo revisamos juntos.',
      },
    ],
    cta: {
      text: '¿Necesitas regularizar tus registros del SIRE? Escríbenos al WhatsApp 933 125 560 y evaluamos juntos el estado de tus periodos pendientes.',
      contactLabel: 'Ir a Contacto',
      whatsappMessage: 'Hola, quisiera regularizar mis registros del SIRE.',
    },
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
    // Sin campo cta: este artículo sale directo al CTA genérico de cierre.
    body: [
      {
        type: 'paragraph',
        text: 'La planilla electrónica es el documento donde el Estado ve, mes a mes, cómo tratas a tus trabajadores. La mayoría de las multas que vemos no nacen de una mala intención, sino de procesos internos que nadie revisó a tiempo.',
      },
      { type: 'heading', text: 'Los errores más frecuentes' },
      {
        type: 'orderedList',
        items: [
          {
            lead: 'Registrar al trabajador después de que empezó a laborar.',
            text: 'El alta en el T-Registro debe realizarse antes del inicio de la prestación de servicios. Un ingreso registrado "cuando haya tiempo" es una infracción detectable en cualquier inspección y afecta a cada trabajador involucrado.',
          },
          {
            lead: 'No dar de baja a quien ya cesó.',
            text: 'Mantener activo a un trabajador que se fue distorsiona los aportes y genera inconsistencias entre PLAME, EsSalud y las AFP.',
          },
          {
            lead: 'Confundir la modalidad contractual.',
            text: 'Usar contratos temporales sin causa objetiva, o encubrir una relación laboral bajo recibo por honorarios, es una de las contingencias más caras si el vínculo se desnaturaliza.',
          },
          {
            lead: 'Errores en el cálculo de beneficios.',
            text: 'Gratificaciones, CTS, vacaciones y horas extras se calculan sobre la remuneración computable; olvidar conceptos que sí deben integrarla es una fuente clásica de reintegros y multas.',
          },
          {
            lead: 'No entregar boletas de pago ni conservar el sustento.',
            text: 'La boleta debe entregarse y su entrega debe poder acreditarse. En una inspección, lo que no se puede probar no ocurrió.',
          },
          {
            lead: 'Declarar y no pagar.',
            text: 'Presentar la PLAME sin efectuar el pago de las retenciones y aportes convierte un problema administrativo en una deuda con intereses.',
          },
        ],
      },
      { type: 'heading', text: 'Cómo prevenirlos' },
      {
        type: 'unorderedList',
        items: [
          {
            text: 'Un checklist de ingreso que se ejecute el mismo día de la contratación: contrato firmado, alta en T-Registro, afiliación al sistema pensionario y examen ocupacional cuando corresponda.',
          },
          {
            text: 'Un checklist de cese con baja en T-Registro, liquidación de beneficios sociales y certificado de trabajo.',
          },
          {
            text: 'Revisión mensual cruzada entre lo que informa la planilla, lo que muestra el asiento contable y lo efectivamente pagado en cuentas.',
          },
          {
            text: 'Una auditoría laboral preventiva al menos una vez al año, antes de que la inspección la haga por ti.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'En ASESORIA acompañamos la gestión completa de planillas: PLAME, contratos, altas y bajas en T-Registro, liquidaciones y asesoría en fiscalizaciones SUNAFIL. Si quieres saber cómo está tu empresa hoy, el diagnóstico inicial no tiene costo.',
      },
    ],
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
    // Sin campo cta: sale directo al CTA genérico de cierre.
    body: [
      {
        type: 'paragraph',
        text: 'El SIRE (Sistema Integrado de Registros Electrónicos) cambia una cosa fundamental: ya no eres tú quien propone el registro desde cero, sino que SUNAT parte de la información de los comprobantes electrónicos que ya tiene y tú confirmas, ajustas o incorporas lo que falta.',
      },
      { type: 'heading', text: 'Qué cambia en la práctica' },
      {
        type: 'orderedList',
        items: [
          {
            lead: 'La propuesta la genera SUNAT.',
            text: 'Cada periodo encontrarás una propuesta de registro de ventas (RVIE) y de compras (RCE) construida con los comprobantes emitidos y recibidos.',
          },
          {
            lead: 'Tu trabajo pasa a ser de conciliación.',
            text: 'El foco se mueve del digitado al contraste: qué falta, qué sobra, qué está observado y qué comprobante no corresponde al periodo.',
          },
          {
            lead: 'Los plazos son los del cronograma.',
            text: 'La generación de los registros se rige por las fechas de vencimiento según el último dígito del RUC.',
          },
          {
            lead: 'Los ajustes se documentan.',
            text: 'Las exclusiones e inclusiones deben poder sustentarse ante una fiscalización posterior.',
          },
        ],
      },
      { type: 'heading', text: 'Cómo prepararte, paso a paso' },
      {
        type: 'unorderedList',
        items: [
          {
            lead: 'Ordena tu maestro de proveedores.',
            text: 'Un proveedor mal identificado en tu sistema convierte la conciliación en una búsqueda manual.',
          },
          {
            lead: 'Exige los comprobantes a tiempo.',
            text: 'Si la factura llega dos meses después, el crédito fiscal se complica y la propuesta ya se cerró.',
          },
          {
            lead: 'Valida antes de aceptar.',
            text: 'Comprueba la validez de cada comprobante y el estado del emisor; un proveedor con baja de oficio o condición no habida puede costarte el crédito fiscal.',
          },
          {
            lead: 'Guarda evidencia de cada periodo.',
            text: 'Descarga el registro final en Excel, los PDF, XML y CDR, y archívalos junto con la declaración.',
          },
          {
            lead: 'Revisa el Buzón SOL.',
            text: 'Muchas observaciones llegan por ahí y vencen sin que nadie las lea.',
          },
        ],
      },
      { type: 'heading', text: 'Dónde se pierde más tiempo' },
      {
        type: 'paragraph',
        text: 'En los estudios contables y en las empresas con varias razones sociales, el cuello de botella no es el análisis: es entrar empresa por empresa, descargar archivo por archivo y volver a repetir el ciclo el mes siguiente. Ese es exactamente el trabajo que automatiza el Sistema SIRE Multiempresa: descarga de RVIE y RCE en Excel, descarga de PDF, XML y CDR, validación de comprobantes, revisión del Buzón SOL, liquidación de IGV y Renta y descarga de la Declaración 621, todo desde tu PC y para todas tus empresas.',
      },
      {
        type: 'paragraph',
        text: 'Si manejas más de una empresa, conversemos: te mostramos el flujo completo y calculamos cuántas horas al mes recuperas.',
      },
    ],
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
    // Sin campo cta: sale directo al CTA genérico de cierre.
    body: [
      {
        type: 'paragraph',
        text: 'Perder un vencimiento tributario casi nunca ocurre por mala fe: ocurre porque nadie en la empresa tenía la fecha anotada. La buena noticia es que el calendario es previsible y se puede automatizar.',
      },
      { type: 'heading', text: '1. El cronograma depende del último dígito de tu RUC' },
      {
        type: 'paragraph',
        text: 'SUNAT publica cada año una resolución con las fechas de vencimiento de las obligaciones mensuales. La fecha que te corresponde se determina por el último dígito de tu RUC, de modo que dos empresas del mismo rubro pueden declarar con varios días de diferencia. Lo primero es imprimir el cronograma del ejercicio y marcar únicamente la columna de tu dígito: todo lo demás es ruido.',
      },
      { type: 'heading', text: '2. Qué obligaciones entran en el calendario mensual' },
      {
        type: 'unorderedList',
        items: [
          {
            text: 'Declaración y pago del IGV y del pago a cuenta del Impuesto a la Renta (Formulario 621).',
          },
          {
            text: 'Planilla electrónica PLAME y el pago de aportes y retenciones (EsSalud, ONP o AFP, renta de quinta categoría).',
          },
          {
            text: 'Libros electrónicos, incluido el envío de los registros de compras y ventas dentro del entorno SIRE.',
          },
          {
            text: 'Retenciones y percepciones cuando la empresa está designada como agente.',
          },
          {
            text: 'Detracciones, cuyo depósito tiene su propio plazo y no espera al vencimiento mensual.',
          },
        ],
      },
      { type: 'heading', text: '3. Buenas fechas de corte internas' },
      {
        type: 'paragraph',
        text: 'La regla práctica que recomendamos a nuestros clientes es sencilla: cierre interno el día 5. Toda factura de compra del mes anterior debe estar entregada a contabilidad ese día. Así queda una semana de holgura para revisar inconsistencias, validar comprobantes y contrastar el registro de compras con lo que aparece en SIRE antes de declarar.',
      },
      { type: 'heading', text: '4. Qué cuesta un olvido' },
      {
        type: 'paragraph',
        text: 'Una declaración presentada fuera de plazo genera multa por infracción formal, además de intereses moratorios sobre el tributo no pagado. En muchos casos la multa puede rebajarse acogiéndose al régimen de gradualidad si se subsana de forma voluntaria, es decir, antes de que SUNAT notifique. Por eso, si detectas una omisión, la peor decisión es esperar.',
      },
      { type: 'heading', text: '5. Automatiza lo que se pueda automatizar' },
      {
        type: 'paragraph',
        text: 'Descargar el RVIE y el RCE, validar comprobantes y revisar el Buzón SOL empresa por empresa consume horas que se pueden recuperar. Con el Sistema SIRE Multiempresa esas tareas se ejecutan de forma centralizada desde tu PC, y el equipo dedica el tiempo a revisar diferencias en lugar de a descargar archivos.',
      },
      {
        type: 'paragraph',
        boldLead: '¿Quieres una revisión de tu calendario tributario?',
        text: ' Escríbenos y armamos juntos el cronograma de tu empresa para los próximos doce meses.',
      },
    ],
  },
]

export const BLOG_HERO: {
  label: string
  title: string
  description: string
  image: string
} = {
  label: 'BLOG',
  title: 'Actualidad contable, tributaria y laboral',
  description:
    'Artículos prácticos sobre SUNAT, planillas, SIRE y gestión contable, escritos por nuestro equipo para empresas peruanas.',
  image: '/Blog/hero-bg-blog.png',
}

// CTA genérico fijo al cierre de todos los artículos.
export const ARTICLE_GENERIC_CTA: {
  title: string
  description: string
  contactLabel: string
} = {
  title: '¿Necesitas ayuda con este tema?',
  description:
    'Nuestro equipo revisa tu caso y te indica exactamente qué corresponde hacer en tu empresa.',
  contactLabel: 'Solicitar asesoría',
}
