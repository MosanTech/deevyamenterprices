import { Check, ChevronDown, Mail } from 'lucide-react'
import MagneticButton from '../common/MagneticButton'
import { CONTACT, whatsappLink } from './contactInfo'

/* Shared building blocks for both enquiry forms. */

const control =
  'w-full rounded-lg border border-sand bg-white px-4 text-[15px] text-bark outline-none transition placeholder:text-bark-soft/55 focus:border-[#174638] focus:ring-2 focus:ring-[#174638]/15'

function Label({ htmlFor, required, children }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-bark">
      {children}
      {required && (
        <>
          <span aria-hidden="true" className="ml-0.5 text-gold-deep">*</span>
          <span className="sr-only"> (required)</span>
        </>
      )}
    </label>
  )
}

export function TextField({ label, name, required = false, type = 'text', placeholder, autoComplete, inputMode, className = '' }) {
  const id = `contact-${name}`
  return (
    <div className={className}>
      <Label htmlFor={id} required={required}>{label}</Label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        className={`${control} h-12`}
      />
    </div>
  )
}

export function SelectField({ label, name, required = false, options, placeholder, defaultValue = '', className = '' }) {
  const id = `contact-${name}`
  return (
    <div className={className}>
      <Label htmlFor={id} required={required}>{label}</Label>
      <div className="relative">
        <select
          id={id}
          name={name}
          required={required}
          defaultValue={defaultValue}
          className={`${control} h-12 appearance-none pr-11 ${required ? 'invalid:text-bark-soft/60' : ''}`}
        >
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map((o) => (
            <option key={o} value={o} className="text-bark">{o}</option>
          ))}
        </select>
        <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-bark-soft" />
      </div>
    </div>
  )
}

export function TextAreaField({ label, name, required = false, rows = 4, placeholder, className = '' }) {
  const id = `contact-${name}`
  return (
    <div className={className}>
      <Label htmlFor={id} required={required}>{label}</Label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        required={required}
        placeholder={placeholder}
        className={`${control} min-h-32 resize-y py-3 leading-relaxed`}
      />
    </div>
  )
}

/* A titled block of fields. Two columns from small screens up. */
export function FormGroup({ title, children }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-4 font-serif text-lg text-[#174638]">{title}</legend>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  )
}

export function SubmitRow({ children }) {
  return (
    <div className="border-t border-sand pt-6">
      <MagneticButton
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#174638] px-8 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-[#12382E] sm:w-auto"
      >
        <Mail size={17} aria-hidden="true" />
        {children}
      </MagneticButton>
      <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-bark-soft">
        This opens a pre-filled email draft. Your enquiry is sent only after you send that email.
      </p>
    </div>
  )
}

/* Shown after the form is submitted. The form stays in the page (hidden), so "Edit details" keeps what was typed. */
export function EmailSuccess({ href, onEdit }) {
  return (
    <div role="status" className="rounded-xl border border-[#174638]/20 bg-cream/60 px-6 py-10 text-center sm:px-10">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#174638] text-ivory">
        <Check size={22} aria-hidden="true" />
      </span>
      <h4 className="mt-5 font-serif text-2xl">Your email draft is ready.</h4>
      <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-bark/75">
        Please send the pre-filled email to complete your enquiry.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <a
          href={href}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#174638] px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-[#12382E]"
        >
          <Mail size={16} aria-hidden="true" /> Open email again
        </a>
        <button
          type="button"
          onClick={onEdit}
          className="rounded-full border border-[#174638] px-6 py-3 text-sm font-medium text-[#174638] transition-colors hover:bg-cream"
        >
          Edit details
        </button>
      </div>
      <p className="mt-6 text-sm text-bark-soft">
        No email app on this device?{' '}
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-medium text-[#174638] underline underline-offset-4">
          Message us on WhatsApp
        </a>{' '}
        or call{' '}
        <a href={`tel:${CONTACT.phoneDial}`} className="font-medium text-[#174638] underline underline-offset-4">
          {CONTACT.phoneDisplay}
        </a>
        .
      </p>
    </div>
  )
}
