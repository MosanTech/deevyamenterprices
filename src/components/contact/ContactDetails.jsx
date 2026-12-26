import { ArrowUpRight, Clock, Factory, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import manufacturingBg from '../../assets/factory/manufacturing-bg.png'
import { CONTACT, directionsUrl, mapEmbedUrl, whatsappLink } from './contactInfo'

const rows = [
  { icon: Phone, label: 'Call our team', value: CONTACT.phoneDisplay, href: `tel:${CONTACT.phoneDial}` },
  { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', href: whatsappLink(), external: true },
  { icon: Mail, label: 'Write to us', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: MapPin, label: 'Visit our shop', value: CONTACT.shopAddress, href: directionsUrl(), external: true },
  { icon: Clock, label: 'Working hours', value: CONTACT.hours },
]

export default function ContactDetails() {
  return (
    <section
      aria-labelledby="direct-contact-heading"
      className="mx-2 mb-2 overflow-hidden rounded-2xl text-ivory sm:mx-3 sm:mb-3 sm:rounded-3xl lg:mx-4 lg:mb-4"
      style={{
        backgroundImage: `linear-gradient(rgba(20, 10, 8, 0.42), rgba(20, 10, 8, 0.42)), url(${manufacturingBg})`,
        backgroundSize: 'cover, 125% auto',
        backgroundPosition: 'center',
      }}
    >
      <div className="container-x grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:py-24">
        <div>
          <h2 id="direct-contact-heading" className="font-serif text-[1.8rem] leading-tight tracking-tight text-ivory sm:text-4xl lg:text-5xl">
            <span className="italic text-[#D6AD62]">Prefer a direct</span>{' '}
            conversation?
          </h2>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ivory/75">
            Call or visit us for product information, supply discussions or help choosing the right packaging.
          </p>

          <ul className="mt-8 divide-y divide-ivory/15 border-y border-ivory/15">
            {rows.map(({ icon: Icon, label, value, href, external }) => {
              const inner = (
                <>
                  <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory/10 text-gold-light">
                    <Icon size={18} strokeWidth={1.7} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-ivory/60">{label}</span>
                    <span className="mt-0.5 block break-words text-[15px] leading-snug text-ivory">{value}</span>
                  </span>
                  {href && <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-gold-light transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
                </>
              )
              return (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="group flex items-center gap-4 px-1 py-4 transition-colors hover:bg-ivory/5 focus-visible:bg-ivory/5"
                    >
                      {inner}
                      {external && <span className="sr-only">(opens in a new tab)</span>}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 px-1 py-4">{inner}</div>
                  )}
                </li>
              )
            })}
          </ul>

          <p className="mt-6 flex gap-3 text-sm leading-relaxed text-ivory/70">
            <Factory size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-gold-light" />
            <span>
              <span className="font-medium text-ivory">Manufacturing unit:</span> {CONTACT.factoryAddress}
            </span>
          </p>
        </div>

        <div className="flex flex-col overflow-hidden rounded-2xl bg-ivory ring-1 ring-ivory/15">
          <iframe
            title="Divyam Enterprises shop location on Google Maps"
            src={mapEmbedUrl()}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-72 w-full flex-1 border-0 sm:h-96 lg:min-h-[26rem]"
          />
          <a
            href={directionsUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 border-t border-sand px-4 py-3.5 text-sm font-medium text-[#800000] transition-colors hover:bg-[#800000] hover:text-ivory"
          >
            <Navigation size={16} aria-hidden="true" /> Get directions
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
