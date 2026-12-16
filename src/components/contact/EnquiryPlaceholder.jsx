import { MessageCircle, Phone } from 'lucide-react'
import { CONTACT, whatsappLink } from './contactInfo'

// Shown in the form area until an enquiry type is chosen.
export default function EnquiryPlaceholder() {
  return (
    <div className="flex min-h-[18rem] flex-col items-center justify-center rounded-2xl border border-dashed border-sand bg-ivory/70 px-6 py-12 text-center sm:px-10">
      <h3 className="font-serif text-2xl sm:text-3xl">Choose an enquiry to begin</h3>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-bark/75">
        The form opens here. If you would rather talk, call or message us directly.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={`tel:${CONTACT.phoneDial}`}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#800000] px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-[#660000]"
        >
          <Phone size={16} aria-hidden="true" /> {CONTACT.phoneDisplay}
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#800000] px-6 py-3 text-sm font-medium text-[#800000] transition-colors hover:bg-cream"
        >
          <MessageCircle size={16} aria-hidden="true" /> WhatsApp
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  )
}
