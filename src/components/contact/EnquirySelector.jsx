import { Check, Handshake, PackageCheck } from 'lucide-react'

// The two enquiry types. The page uses the same list for the form heading.
export const ENQUIRY_TYPES = [
  {
    id: 'collaboration',
    icon: Handshake,
    title: 'Business collaboration',
    audience: 'Hotels, hostels, restaurants, cafés and caterers',
    description: 'Looking for a dependable supply partner for regular needs.',
    heading: 'Let’s build a lasting partnership.',
    intro: 'Tell us about your hospitality business and regular supply requirements.',
  },
  {
    id: 'bulk',
    icon: PackageCheck,
    title: 'Bulk order enquiry',
    audience: 'Wholesale and large requirements',
    description: 'Need packaging in quantity, with options for sizes and custom printing.',
    heading: 'Let’s get your bulk order moving.',
    intro: 'Share your product specifications, quantity and customisation requirements.',
  },
]

export default function EnquirySelector({ selected, onSelect }) {
  return (
    <fieldset>
      <legend className="sr-only">Type of enquiry</legend>
      <div className="space-y-3">
        {ENQUIRY_TYPES.map((type) => {
          const Icon = type.icon
          const checked = selected === type.id
          return (
            <label
              key={type.id}
              className={`relative flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold sm:p-5 ${
                checked
                  ? 'border-[#800000] bg-[#800000] text-ivory shadow-lift'
                  : 'border-sand bg-ivory text-bark hover:border-[#800000]'
              }`}
            >
              <input
                type="checkbox"
                name="enquiry-type"
                value={type.id}
                checked={checked}
                onChange={() => onSelect(type.id)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                  checked ? 'bg-ivory/12 text-gold-light' : 'bg-cream text-[#800000]'
                }`}
              >
                <Icon size={22} strokeWidth={1.6} />
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block font-serif text-xl leading-snug ${checked ? 'text-ivory' : 'text-[#800000]'}`}>
                  {type.title}
                </span>
                <span className={`mt-0.5 block text-sm ${checked ? 'text-gold-light' : 'text-gold-deep'}`}>
                  {type.audience}
                </span>
                <span className={`mt-2 block text-sm leading-relaxed ${checked ? 'text-ivory/75' : 'text-bark/70'}`}>
                  {type.description}
                </span>
              </span>
              <span
                aria-hidden="true"
                className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                  checked ? 'border-gold-light bg-gold-light text-[#4d0000]' : 'border-sand bg-white'
                }`}
              >
                {checked && <Check size={13} strokeWidth={3} />}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
