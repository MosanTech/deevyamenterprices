import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import MagneticButton from '../common/MagneticButton'
import { SITE_CONFIG } from '../../data/siteConfig'
import { buildWhatsAppLink, formatNumber, formatPrice } from '../../lib/products'

const inputCls =
  'h-11 w-full rounded-lg border bg-ivory px-3 text-[15px] text-bark outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15'

// "+91 95525 36394" / "09552536394" / "9552536394"  ->  "9552536394"
function cleanPhone(value) {
  let digits = value.replace(/\D/g, '')
  if (digits.length > 10 && digits.startsWith('91')) digits = digits.slice(2)
  if (digits.length > 10 && digits.startsWith('0')) digits = digits.slice(1)
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1)
  return digits
}

function Field({ id, label, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-bark">
        {label}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-bark-soft">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}

export default function OrderForm({ product, variant }) {
  const moq = product.moq || 1
  const unit = product.moqUnit || 'pieces'

  const [form, setForm] = useState({ quantity: String(moq), name: '', phone: '', city: '', notes: '' })
  const [errors, setErrors] = useState({})
  const [whatsAppLink, setWhatsAppLink] = useState('')

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const quantity = parseInt(form.quantity, 10)
  const unitPrice = variant?.price ?? product.price
  // Only show a total when price unit and quantity unit match (e.g. per piece x pieces)
  const sameUnit = (product.priceUnit || 'piece').replace(/s$/, '') === unit.replace(/s$/, '')
  const showEstimate = SITE_CONFIG.showPrices && sameUnit && typeof unitPrice === 'number' && quantity >= moq

  function validate() {
    const next = {}
    if (!Number.isFinite(quantity) || quantity < moq) {
      next.quantity = `Minimum order is ${formatNumber(moq)} ${unit}.`
    }
    if (form.name.trim().length < 2) next.name = 'Please enter your name.'
    if (!/^[6-9]\d{9}$/.test(cleanPhone(form.phone))) next.phone = 'Enter a valid 10-digit mobile number.'
    if (form.city.trim().length < 2) next.city = 'Please enter your city.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function onSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    const link = buildWhatsAppLink({
      product,
      variant,
      quantity,
      name: form.name.trim(),
      phone: cleanPhone(form.phone),
      city: form.city.trim(),
      notes: form.notes.trim(),
    })
    setWhatsAppLink(link)
    window.open(link, '_blank', 'noopener,noreferrer')
  }

  const border = (key) => (errors[key] ? 'border-red-600' : 'border-sand')
  const describedBy = (key) => (errors[key] ? `order-${key}-error` : undefined)

  return (
    <form
      id="order"
      onSubmit={onSubmit}
      noValidate
      className="scroll-mt-40 rounded-2xl border border-sand/80 bg-cream/60 p-5 sm:p-6"
    >
      <h2 className="font-serif text-xl text-forest">Enquire About This Product</h2>
      <p className="mt-1 text-sm text-bark-soft">Share your quantity and contact details. Your enquiry opens on WhatsApp so we can discuss the order.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field
          id="order-quantity"
          label={`Quantity (${unit})`}
          error={errors.quantity}
          hint={`Minimum order: ${formatNumber(moq)} ${unit}`}
        >
          <input
            id="order-quantity"
            type="number"
            inputMode="numeric"
            min={moq}
            value={form.quantity}
            onChange={set('quantity')}
            aria-invalid={!!errors.quantity}
            aria-describedby={describedBy('quantity')}
            className={`${inputCls} ${border('quantity')}`}
          />
        </Field>

        <Field id="order-name" label="Your name" error={errors.name}>
          <input
            id="order-name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={set('name')}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy('name')}
            className={`${inputCls} ${border('name')}`}
          />
        </Field>

        <Field id="order-phone" label="Mobile number" error={errors.phone}>
          <input
            id="order-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98765 43210"
            value={form.phone}
            onChange={set('phone')}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy('phone')}
            className={`${inputCls} ${border('phone')}`}
          />
        </Field>

        <Field id="order-city" label="City" error={errors.city}>
          <input
            id="order-city"
            type="text"
            autoComplete="address-level2"
            value={form.city}
            onChange={set('city')}
            aria-invalid={!!errors.city}
            aria-describedby={describedBy('city')}
            className={`${inputCls} ${border('city')}`}
          />
        </Field>

        <div className="sm:col-span-2">
          <Field id="order-notes" label="Notes (optional)">
            <textarea
              id="order-notes"
              rows={3}
              value={form.notes}
              onChange={set('notes')}
              placeholder="Custom print, delivery date, any other requirement"
              className={`${inputCls} h-auto resize-y py-2.5 border-sand`}
            />
          </Field>
        </div>
      </div>

      {showEstimate && (
        <p className="mt-4 text-sm text-bark">
          Approx. total: <strong className="text-forest">{formatPrice(unitPrice * quantity)}</strong>
          <span className="text-bark-soft"> (excl. taxes and delivery. Final price is confirmed on WhatsApp.)</span>
        </p>
      )}

      <MagneticButton
        type="submit"
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-forest-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
      >
        <MessageCircle size={18} aria-hidden="true" /> Send order on WhatsApp
      </MagneticButton>

      {whatsAppLink && (
        <p className="mt-3 text-sm text-bark-soft" role="status">
          WhatsApp did not open?{' '}
          <a href={whatsAppLink} target="_blank" rel="noopener noreferrer" className="font-medium text-forest underline underline-offset-4">
            Tap here to open it
          </a>
          .
        </p>
      )}
    </form>
  )
}
