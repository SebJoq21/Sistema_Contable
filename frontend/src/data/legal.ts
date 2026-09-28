import type { ArticleBlock } from './blogPosts'

// Documentos legales del sitio. Textos base redactados a partir de la
// información del proyecto — VALIDAR CON UN ASESOR LEGAL ANTES DE PUBLICAR.
// Los [COMPLETAR: ...] deben llenarse con los datos reales del titular.

export interface LegalDoc {
  slug: string
  title: string
  updated: string
  intro: string
  body: ArticleBlock[]
}

export const LEGAL_DOCS: Record<string, LegalDoc> = {
  'terminos-y-condiciones': {
    slug: 'terminos-y-condiciones',
    title: 'Términos y condiciones',
    updated: '28 de setiembre de 2026',
    intro:
      'Texto base generado automáticamente: debe ser revisado por un asesor legal antes de su publicación. Los campos [COMPLETAR: ...] deben reemplazarse con los datos reales del titular del sitio.',
    body: [
      {
        type: 'paragraph',
        text: 'El presente sitio web es operado por [COMPLETAR: razón social], con RUC [COMPLETAR: número de RUC] y domicilio en [COMPLETAR: domicilio], en adelante "ASESORIA". El acceso y uso de este sitio implican la aceptación de estos términos y condiciones.',
      },
      { type: 'heading', text: '1. Objeto del sitio' },
      {
        type: 'paragraph',
        text: 'Este sitio tiene finalidad informativa y de contacto: presenta los servicios de asesoría contable, tributaria y laboral de ASESORIA, así como su producto Sistema de Utilitarios SUNAT (versión 1.38), y permite solicitar asesoría a través del formulario de contacto o WhatsApp al 933 125 560.',
      },
      { type: 'heading', text: '2. Los contenidos no constituyen asesoría individual' },
      {
        type: 'paragraph',
        text: 'Los artículos del blog y la información general del sitio tienen carácter orientativo y no constituyen asesoría contable, tributaria o laboral para un caso concreto. Cada empresa tiene una situación distinta; para una opinión aplicable a tu caso debes solicitar una asesoría.',
      },
      { type: 'heading', text: '3. Servicios y Sistema de Utilitarios SUNAT' },
      {
        type: 'paragraph',
        text: 'Las condiciones específicas de cada servicio (alcance, entregables, honorarios y plazos) se definen en la propuesta que se envía a cada cliente tras el diagnóstico inicial, la cual prevalece sobre la información general del sitio. El módulo de Envío SIRE del Sistema de Utilitarios SUNAT se encuentra en construcción final y no se ofrece como funcionalidad terminada.',
      },
      { type: 'heading', text: '4. Contacto por WhatsApp' },
      {
        type: 'paragraph',
        text: 'Al iniciar una conversación por WhatsApp aceptas que tus mensajes sean procesados por WhatsApp/Meta conforme a sus propias políticas. ASESORIA utilizará esa información únicamente para atender tu consulta, según lo descrito en la Política de Privacidad.',
      },
      { type: 'heading', text: '5. Propiedad intelectual' },
      {
        type: 'paragraph',
        text: 'Todos los contenidos del sitio (textos, logo, imágenes y el software Sistema de Utilitarios SUNAT) son titularidad de ASESORIA o se usan con autorización, y están protegidos por la legislación peruana. Queda prohibida su reproducción total o parcial sin autorización escrita.',
      },
      { type: 'heading', text: '6. Limitación de responsabilidad' },
      {
        type: 'paragraph',
        text: 'ASESORIA procura que la información del sitio esté actualizada, pero no garantiza que esté libre de errores ni que el sitio opere sin interrupciones. En ningún caso responderá por daños derivados del uso de la información general publicada, sin perjuicio de las responsabilidades propias de los servicios profesionales contratados.',
      },
      { type: 'heading', text: '7. Ley aplicable' },
      {
        type: 'paragraph',
        text: 'Estos términos se rigen por las leyes de la República del Perú. Cualquier controversia se somete a los jueces y tribunales del domicilio del titular, sin perjuicio de las normas de protección al consumidor que resulten aplicables.',
      },
    ],
  },
  'politica-de-privacidad': {
    slug: 'politica-de-privacidad',
    title: 'Política de privacidad',
    updated: '28 de setiembre de 2026',
    intro:
      'Texto base generado automáticamente conforme a la Ley N° 29733, Ley de Protección de Datos Personales del Perú: debe ser revisado por un asesor legal antes de su publicación. Los campos [COMPLETAR: ...] deben reemplazarse con los datos reales del titular del sitio.',
    body: [
      {
        type: 'paragraph',
        text: 'ASESORIA ([COMPLETAR: razón social], RUC [COMPLETAR: número de RUC], domicilio en [COMPLETAR: domicilio]), en adelante "el Titular", informa su política de tratamiento de los datos personales que recoge a través de este sitio web, en cumplimiento de la Ley N° 29733 y su reglamento.',
      },
      { type: 'heading', text: '1. Datos que recogemos' },
      {
        type: 'unorderedList',
        items: [
          {
            lead: 'Formulario de contacto.',
            text: 'Nombre completo, empresa (opcional), correo electrónico, teléfono/WhatsApp, servicio de interés y mensaje.',
          },
          {
            lead: 'Conversaciones por WhatsApp.',
            text: 'El contenido de los mensajes que nos envías al 933 125 560, incluidos los datos que incluyas en ellos.',
          },
          {
            lead: 'Datos técnicos mínimos.',
            text: 'Los que registra el servicio de alojamiento del sitio (por ejemplo, registros de acceso) para su operación y seguridad.',
          },
        ],
      },
      { type: 'heading', text: '2. Finalidad del tratamiento' },
      {
        type: 'paragraph',
        text: 'Tus datos se utilizan exclusivamente para atender tu consulta, elaborar la propuesta de servicios solicitada y dar seguimiento comercial a tu solicitud. No se venden ni se comparten con terceros con fines publicitarios.',
      },
      { type: 'heading', text: '3. Base legal y consentimiento' },
      {
        type: 'paragraph',
        text: 'La base del tratamiento es tu consentimiento, otorgado al enviar el formulario (incluida la casilla de autorización de contacto por WhatsApp o mensaje de texto) o al iniciar una conversación con nosotros. Puedes retirar tu consentimiento en cualquier momento escribiéndonos.',
      },
      { type: 'heading', text: '4. Conservación de los datos' },
      {
        type: 'paragraph',
        text: 'Conservamos tus datos por el tiempo necesario para atender tu solicitud y, de iniciarse una relación comercial, por el plazo que exijan las obligaciones legales y tributarias aplicables. Luego se eliminan o anonimizan.',
      },
      { type: 'heading', text: '5. Tus derechos (ARCO)' },
      {
        type: 'paragraph',
        text: 'Tienes derecho a acceder, rectificar, cancelar u oponerte al tratamiento de tus datos, así como a revocar tu consentimiento. Para ejercerlos, escríbenos por WhatsApp al 933 125 560 o al correo [COMPLETAR: correo de contacto]. Responderemos dentro de los plazos previstos por la normativa.',
      },
      { type: 'heading', text: '6. Encargados y transferencias' },
      {
        type: 'paragraph',
        text: 'El sitio está alojado en servicios de infraestructura (hosting) que actúan como encargados del tratamiento bajo obligaciones de confidencialidad. Los mensajes de WhatsApp son procesados por WhatsApp/Meta conforme a sus propias políticas de privacidad.',
      },
      { type: 'heading', text: '7. Cookies' },
      {
        type: 'paragraph',
        text: 'Este sitio no utiliza cookies de rastreo publicitario. Solo se emplean cookies o almacenamientos técnicos imprescindibles para su funcionamiento. Si en el futuro se incorporan herramientas de analítica, esta política se actualizará y, de corresponder, se solicitará tu consentimiento.',
      },
      { type: 'heading', text: '8. Cambios en esta política' },
      {
        type: 'paragraph',
        text: 'Podremos actualizar esta política para reflejar cambios normativos u operativos. La versión vigente será siempre la publicada en esta página, con su fecha de última actualización.',
      },
    ],
  },
}
