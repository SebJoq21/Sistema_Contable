import { useState } from 'react'
import { Send } from 'lucide-react'
import FormInput from '../ui/FormInput.jsx'
import FormSelect from '../ui/FormSelect.jsx'
import FormTextarea from '../ui/FormTextarea.jsx'
import Checkbox from '../ui/Checkbox.jsx'
import { CONTACT_FORM } from '../../data/content.js'
import { buildWhatsAppUrl } from '../../utils/whatsapp.js'

// Envío por WhatsApp redirect (decisión 2026-09-27): arma un mensaje con
// los datos del formulario y abre wa.me. Sin backend.
export default function ContactForm() {
  const [consent, setConsent] = useState(false)
  const { fields, serviceOptions } = CONTACT_FORM

  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.target)
    const lines = [
      'Hola, quisiera solicitar una asesoría.',
      '',
      `Nombre: ${data.get('name')}`,
      `Empresa: ${data.get('company') || '-'}`,
      `Correo: ${data.get('email')}`,
      `Teléfono: ${data.get('phone')}`,
      `Servicio de interés: ${data.get('service')}`,
      `Mensaje: ${data.get('message')}`,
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
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput
            name="name"
            label={fields.name.label}
            placeholder={fields.name.placeholder}
            required
            autoComplete="name"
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
          />
          <FormInput
            name="phone"
            type="tel"
            label={fields.phone.label}
            placeholder={fields.phone.placeholder}
            required
            autoComplete="tel"
          />
        </div>
        <FormSelect
          name="service"
          label={fields.service.label}
          placeholder={fields.service.placeholder}
          options={serviceOptions}
          required
        />
        <FormTextarea
          name="message"
          label={fields.message.label}
          placeholder={fields.message.placeholder}
          required
        />
        <Checkbox checked={consent} onChange={(e) => setConsent(e.target.checked)}>
          {CONTACT_FORM.consent}
        </Checkbox>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-[#E15B32] px-6 py-3 text-sm font-semibold text-white hover:bg-[#c94e2a]"
        >
          <Send size={16} /> {CONTACT_FORM.submit}
        </button>
      </form>
    </div>
  )
}
