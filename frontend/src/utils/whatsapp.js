import { PHONE_INTL } from '../data/content.js'

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(message)}`
}

export function openWhatsApp(message) {
  window.open(buildWhatsAppUrl(message), '_blank')
}
