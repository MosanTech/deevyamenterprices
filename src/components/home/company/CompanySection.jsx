import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '../../../components/common/SectionHeading'
import { fadeUp, stagger, viewport, imageReveal } from '../../../lib/motion'
import divyamLogo from '../../../assets/logos/divyam-logo.webp'
import adpsLogo from '../../../assets/logos/adps-logo.webp'
import shopFront from '../../../assets/showroom/divyam-shop-front.webp'
import factory from '../../../assets/factory/adps-facility-exterior.webp'

const identities = [
  {
    name: 'Divyam Enterprises',
    role: 'Wholesale & Distribution',
    text: 'Wholesale supplier of disposable products, food packaging and hospitality supplies.',
    image: shopFront,
    logo: divyamLogo,
    logoBg: 'bg-white',
    to: '/about',
    cta: 'About Divyam Enterprises',
    alt: 'Divyam Enterprises shop front with packaging products on display',
  },
  {
    name: 'ADPS Packaging Co.',
    role: 'Manufacturing Unit',
    text: 'Our manufacturing unit, specializing in paper glasses and paper cups, with its factory in the village.',
    image: factory,
    logo: adpsLogo,
    logoBg: 'bg-white',
    to: '/#manufacturing',
    cta: 'Manufacturing at ADPS',
    alt: 'ADPS Packaging Co. factory building',
  },
]

export default function CompanySection() {
  return (
    <section className="section-y" aria-labelledby="company-heading">
      <div className="container-x">
        <SectionHeading
          title="Two businesses, one dependable supply chain"
          text="We make paper cups and glasses ourselves and supply a full range of packaging and hospitality products to businesses."
        />
        <motion.div variants={stagger(0.15)} initial="hidden" whileInView="show" viewport={viewport} className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
          {identities.map((c) => (
            <motion.article key={c.name} variants={fadeUp} className="group overflow-hidden rounded-3xl border border-sand/80 bg-white shadow-soft">
              <div className="relative aspect-[16/10] overflow-hidden">
                <motion.img variants={imageReveal} src={c.image} alt={c.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className={`absolute left-4 top-4 flex h-14 items-center rounded-xl px-3 shadow-soft sm:h-16 ${c.logoBg}`}>
                  <img src={c.logo} alt={`${c.name} logo`} className="h-9 w-auto object-contain sm:h-11" />
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-sm font-medium text-gold-deep">{c.role}</p>
                <h3 id={c.name === 'Divyam Enterprises' ? 'company-heading' : undefined} className="mt-1 text-2xl sm:text-3xl">{c.name}</h3>
                <p className="mt-3 leading-relaxed text-bark-soft">{c.text}</p>
                <Link to={c.to} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-forest">
                  <span className="border-b border-gold pb-0.5">{c.cta}</span>
                  <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
