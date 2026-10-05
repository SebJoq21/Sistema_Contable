import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Send } from 'lucide-react'
import FormInput from '../ui/FormInput'
import FormSelect from '../ui/FormSelect'
import FormTextarea from '../ui/FormTextarea'
import Checkbox from '../ui/Checkbox'
import { CONTACT_FORM, CONTACT_FORM_ERRORS } from '../../data/content'
import { buildWhatsAppUrl } from '../../utils/whatsapp'

type FormErrors = Partial<Record<'name' | 'email' | 'phone' | 'service' | 'message' | 'consent', string>>

const NAME_RE = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü'\- ]+$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getString(data: FormData, key: string): string {
  return String(data.get(key) ?? '').trim()
}

// Envío por WhatsApp redirect (decisión 2026-09-27): arma un mensaje con
// los datos del formulario y abre wa.me. Sin backend.
export default function ContactForm() {
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const { fields, serviceOptions } = CONTACT_FORM

  function clearError(key: keyof FormErrors) {
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  function handleChange(event: ChangeEvent<HTMLFormElement>) {
    const key = event.target.name as keyof FormErrors
    if (key) clearError(key)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const next: FormErrors = {}

    const name = getString(data, 'name')
    const nameLetters = name.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñÜü]/g, '')
    if (!(NAME_RE.test(name) && nameLetters.length >= 3)) {
      next.name = CONTACT_FORM_ERRORS.name
    }

    if (!EMAIL_RE.test(getString(data, 'email'))) {
      next.email = CONTACT_FORM_ERRORS.email
    }

    const phoneDigits = getString(data, 'phone').replace(/\D/g, '')
    if (!/^9\d{8}$/.test(phoneDigits)) {
      next.phone = CONTACT_FORM_ERRORS.phone
    }

    if (!getString(data, 'service')) {
      next.service = CONTACT_FORM_ERRORS.service
    }

    if (getString(data, 'message').length < 10) {
      next.message = CONTACT_FORM_ERRORS.message
    }

    if (!consent) {
      next.consent = CONTACT_FORM_ERRORS.consent
    }

    if (Object.keys(next).length > 0) {
      setErrors(next)
      const firstInvalid = event.currentTarget.querySelector('[aria-invalid="true"]')
      if (firstInvalid instanceof HTMLElement) firstInvalid.focus()
      return
    }

    setErrors({})
    const lines = [
      'Hola, quisiera solicitar una asesoría.',
      '',
      `Nombre: ${getString(data, 'name')}`,
      `Empresa: ${getString(data, 'company') || '-'}`,
      `Correo: ${getString(data, 'email')}`,
      `Teléfono: ${phoneDigits}`,
      `Servicio de interés: ${getString(data, 'service')}`,
      `Mensaje: ${getString(data, 'message')}`,
      `Autoriza WhatsApp/SMS: ${consent ? 'Sí' : 'No'}`,
    ]
    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank')
  }

  return (
    <div className="rounded-2xl border border-[#E7E9EC] bg-white p-6 shadow-[0_10px_30px_rgba(21,34,56,0.06)] md:p-8">
      <h2 className="font-serif text-2xl text-[#152238] md:text-3xl">
        {CONTACT_FORM.title}
      </h2>
      <p className="mt-1 text-sm text-[#5B6B7D]">{CONTACT_FORM.subtitle}</p>
      <form onSubmit={handleSubmit} onChange={handleChange} noValidate className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput
            name="name"
            label={fields.name.label}
            placeholder={fields.name.placeholder}
            required
            autoComplete="name"
            error={errors.name}
          />
          <FormInput
            name="company"
            label={fields.company.label}
            placeholder={fields.company.placeholder}
            autoComplete="organization"
          />
          <FormInput
            name="email"
            type="email"
            label={fields.email.label}
            placeholder={fields.email.placeholder}
            required
            autoComplete="email"
            error={errors.email}
          />
          <FormInput
            name="phone"
            type="tel"
            inputMode="numeric"
            label={fields.phone.label}
            placeholder={fields.phone.placeholder}
            required
            autoComplete="tel"
            error={errors.phone}
          />
        </div>
        <FormSelect
          name="service"
          label={fields.service.label}
          placeholder={fields.service.placeholder}
          options={serviceOptions}
          required
          error={errors.service}
        />
        <FormTextarea
          name="message"
          label={fields.message.label}
          placeholder={fields.message.placeholder}
          required
          error={errors.message}
        />
        <Checkbox
          name="consent"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          error={errors.consent}
        >
          {CONTACT_FORM.consent.prefix}{' '}
          <Link to="/legal/terminos-y-condiciones" className="font-semibold text-brick hover:text-brick-dark">
            {CONTACT_FORM.consent.terms}
          </Link>{' '}
          {CONTACT_FORM.consent.middle}{' '}
          <Link to="/legal/politica-de-privacidad" className="font-semibold text-brick hover:text-brick-dark">
            {CONTACT_FORM.consent.privacy}
          </Link>
          .
        </Checkbox>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-brick px-6 py-3 text-sm font-semibold text-white hover:bg-brick-dark"
        >
          <Send size={16} /> {CONTACT_FORM.submit}
        </button>
      </form>
    </div>
  )
}
