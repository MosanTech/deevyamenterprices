import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import ContactHero from '../../components/contact/ContactHero'
import EnquirySelector, { ENQUIRY_TYPES } from '../../components/contact/EnquirySelector'
import EnquiryPlaceholder from '../../components/contact/EnquiryPlaceholder'
import CollaborationForm from '../../components/contact/CollaborationForm'
import BulkOrderForm from '../../components/contact/BulkOrderForm'
import ContactDetails from '../../components/contact/ContactDetails'
import SEO from '../../components/common/SEO'
import MagneticButton from '../../components/common/MagneticButton'

export default function ContactPage() {
  const [selected, setSelected] = useState(null)
  const panelRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const active = ENQUIRY_TYPES.find((t) => t.id === selected)

  function choose(type) {
    const nextType = selected === type ? null : type
    setSelected(nextType)
    // On phones the form opens below the options, so bring it into view.
    if (nextType && window.matchMedia('(max-width: 1023px)').matches) {
      window.setTimeout(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120)
    }
  }

  return (
    <main className="bg-ivory text-bark">
      <SEO title="Business, Bulk and Packaging Enquiries" description="Contact Divyam Enterprises for wholesale packaging supplies, bulk product enquiries and hospitality business requirements." />
      <ContactHero />

      <section id="enquiry-options" className="scroll-mt-24 bg-cream/60 py-14 sm:py-20 lg:py-24">
        <div className="container-x">
          <header className="max-w-2xl">
            <h2 className="font-serif text-[1.8rem] leading-tight tracking-tight text-[#182D28] sm:text-4xl lg:text-5xl">
              <span className="italic text-[#826638]">Let’s Build</span>{' '}
              a Partnership
            </h2>
            <p className="mt-4 text-base leading-relaxed text-bark/75">
              Share your wholesale, bulk packaging or business supply enquiry. We’ll respond using the contact details you provide.
            </p>
          </header>

          <div className="mt-10 grid items-start gap-6 lg:mt-12 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[24rem_minmax(0,1fr)]">
            <div className="lg:sticky lg:top-40">
              <EnquirySelector selected={selected} onSelect={choose} />
            </div>

            <div ref={panelRef} className="scroll-mt-32">
              <AnimatePresence mode="wait" initial={false}>
                {active ? (
                  <motion.div
                    key={active.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.3 } }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, transition: { duration: 0.15 } }}
                    className="rounded-2xl border border-sand bg-ivory p-5 shadow-soft sm:p-8 lg:p-10"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-sand pb-6">
                      <div>
                        <h3 className="font-serif text-2xl leading-snug sm:text-3xl">{active.heading}</h3>
                        <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-bark/75">{active.intro}</p>
                      </div>
                      <MagneticButton
                        type="button"
                        onClick={() => setSelected(null)}
                        className="shrink-0 rounded-full border border-sand px-4 py-2 text-sm text-bark transition-colors hover:border-[#174638] hover:text-[#174638]"
                      >
                        Change enquiry
                      </MagneticButton>
                    </div>
                    <p className="mb-6 mt-5 text-sm text-bark-soft">
                      Fields marked <span aria-hidden="true" className="text-gold-deep">*</span>
                      <span className="sr-only">with an asterisk</span> are required.
                    </p>
                    {active.id === 'collaboration' ? <CollaborationForm /> : <BulkOrderForm />}
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={reduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1, transition: { duration: 0.25 } }}
                    exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  >
                    <EnquiryPlaceholder />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <ContactDetails />
    </main>
  )
}
