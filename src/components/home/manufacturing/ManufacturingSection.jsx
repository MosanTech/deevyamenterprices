import { motion } from 'framer-motion'
import { Cog, Warehouse, PackageCheck, BadgeCheck } from 'lucide-react'
import Button from '../../../components/common/Button'
import { fadeUp, stagger, viewport, imageReveal } from '../../../lib/motion'
import adpsLogo from '../../../assets/logos/adps-logo.webp'
import machine from '../../../assets/factory/paper-cup-manufacturing.webp'
import exterior from '../../../assets/factory/adps-facility-exterior.webp'

const points = [
  { icon: Cog, title: 'Paper cup manufacturing', text: 'Paper cups and paper glasses produced in-house.' },
  { icon: Warehouse, title: 'Factory infrastructure', text: 'A dedicated manufacturing facility in the village.' },
  { icon: PackageCheck, title: 'Production and packaging', text: 'From the production line to packed, ready-to-ship stock.' },
  { icon: BadgeCheck, title: 'Quality-focused manufacturing', text: 'Made with the needs of food and beverage service in mind.' },
]

export default function ManufacturingSection() {
  return (
    <section id="manufacturing" className="section-y scroll-mt-20 bg-forest text-ivory" aria-labelledby="mfg-heading">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <motion.div variants={stagger(0.2)} initial="hidden" whileInView="show" viewport={viewport} className="relative pb-10 sm:pb-14 lg:pb-16">
          <motion.div variants={imageReveal} className="overflow-hidden rounded-3xl">
            <img src={machine} alt="Paper cup manufacturing machine with stacked paper cups in the ADPS factory" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </motion.div>
          <motion.div variants={fadeUp} className="absolute -bottom-0 right-3 w-[48%] overflow-hidden rounded-2xl border-4 border-forest shadow-lift sm:right-6">
            <img src={exterior} alt="ADPS Packaging Co. factory exterior" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </motion.div>
        </motion.div>

        <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewport}>
          <motion.div variants={fadeUp} className="mb-6 inline-flex rounded-xl bg-white px-4 py-2">
            <img src={adpsLogo} alt="ADPS Packaging Co." className="h-10 w-auto object-contain sm:h-12" />
          </motion.div>
          <motion.h2 variants={fadeUp} id="mfg-heading" className="text-3xl leading-tight text-ivory sm:text-4xl lg:text-[2.75rem]">
            Manufacturing Excellence at ADPS Packaging Co.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">
            ADPS Packaging Co. is our manufacturing company, specializing in paper glasses and paper cups. Divyam Enterprises handles wholesale and distribution, so what we make reaches your business directly.
          </motion.p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {points.map(({ icon: Icon, title, text }) => (
              <motion.li key={title} variants={fadeUp} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold-light"><Icon size={20} /></span>
                <div>
                  <h3 className="font-serif text-lg text-ivory">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ivory/70">{text}</p>
                </div>
              </motion.li>
            ))}
          </ul>
          <motion.div variants={fadeUp} className="mt-9">
            <Button to="/contact" variant="gold" arrow>Enquire about paper cups</Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
