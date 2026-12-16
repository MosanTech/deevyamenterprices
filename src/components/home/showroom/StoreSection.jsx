import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Button from '../../../components/common/Button'
import { fadeUp, stagger, viewport, imageReveal } from '../../../lib/motion'
import store from '../../../assets/showroom/divyam-supply-store.webp'
import showroom from '../../../assets/showroom/divyam-showroom-interior.webp'
import showcase from '../../../assets/showroom/divyam-packaging-showcase.webp'

const range = [
  'Food packing materials',
  'Bio-degradable products',
  'Disposable products',
  'Garbage bags',
  'Aluminium foils & containers',
  'Paper containers & bags',
  'Cling wrap',
  'Bakery products',
  'Housekeeping & bath amenities',
  'Wooden cutlery',
]

export default function StoreSection() {
  return (
    <section className="section-y" aria-labelledby="store-heading">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewport} className="order-2 lg:order-1">
          <motion.h2 variants={fadeUp} id="store-heading" className="text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">
            The Hospitality Supply Store
          </motion.h2>
          <motion.span variants={fadeUp} className="mt-5 block h-px w-16 bg-gold" aria-hidden="true" />
          <motion.p variants={fadeUp} className="mt-5 max-w-xl text-base leading-relaxed text-bark-soft sm:text-lg">
            Divyam Enterprises is a wholesale supply store for hospitality and food businesses. Walk in, or enquire, for everything from food packaging to housekeeping essentials, stocked under one roof.
          </motion.p>
          <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {range.map((r) => (
              <motion.li key={r} variants={fadeUp} className="flex items-start gap-3 text-[15px] text-bark">
                <Check size={18} className="mt-0.5 shrink-0 text-gold-deep" />
                {r}
              </motion.li>
            ))}
          </ul>
          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/products" arrow>Browse the range</Button>
            <Button to="/contact" variant="outline">Contact the store</Button>
          </motion.div>
        </motion.div>

        <motion.div variants={stagger(0.18)} initial="hidden" whileInView="show" viewport={viewport} className="order-1 grid grid-cols-2 gap-3 sm:gap-4 lg:order-2">
          <motion.div variants={imageReveal} className="col-span-2 overflow-hidden rounded-3xl">
            <img src={store} alt="Divyam Enterprises hospitality supply store counter and shelves" loading="lazy" className="aspect-[16/10] w-full object-cover" />
          </motion.div>
          <motion.div variants={imageReveal} className="overflow-hidden rounded-2xl">
            <img src={showroom} alt="Showroom aisle stocked with packaging products" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </motion.div>
          <motion.div variants={imageReveal} className="overflow-hidden rounded-2xl">
            <img src={showcase} alt="Divyam Enterprises packaging showcase wall" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
