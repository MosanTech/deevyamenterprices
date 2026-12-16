import SectionHeading from '../../../components/common/SectionHeading'
import ClientLogo from './ClientLogo'
import { clients } from '../../../data/site'

export default function ClientsSection() {
  return (
    <section className="section-y overflow-hidden" aria-label="Our esteemed clients">
      <div className="container-x">
        <SectionHeading title="Our Esteemed Clients" text="Hotels, restaurants and cafes that rely on Divyam Enterprises." />
      </div>
      <div className="marquee relative mt-12 lg:mt-16" role="list" aria-label="Client logos">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-ivory to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-ivory to-transparent sm:w-28" />
        <div className="marquee-track flex gap-4 sm:gap-6">
          {[...clients, ...clients].map((c, i) => (
            <div key={`${c.name}-${i}`} role="listitem" aria-hidden={i >= clients.length}>
              <ClientLogo client={c} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
