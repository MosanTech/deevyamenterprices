import { motion } from 'framer-motion'
import Button from '../../../components/common/Button'
import hero from '../../../assets/hero/hero-banner-kraft.webp'
import { ease } from '../../../lib/motion'

const item = (i) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease, delay: 0.25 + i * 0.12 } },
})

export default function HeroSection() {
  return (
    <section className="container-x pb-6 pt-3 sm:pt-5" aria-label="Introduction">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-cream shadow-soft sm:rounded-[2.25rem]">
        {/* Image: full-bleed on desktop, stacked below text on mobile */}
        <motion.div
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, transition: { duration: 1.6, ease } }}
          className="absolute inset-y-0 right-0 hidden w-[68%] md:block"
        >
          <img
            src={hero}
            alt="Kraft food boxes, bowls, cups and straws arranged on a stone surface"
            className="h-full w-full object-cover object-right"
            style={{ WebkitMaskImage: 'linear-gradient(to right, transparent 0%, #000 22%)', maskImage: 'linear-gradient(to right, transparent 0%, #000 22%)' }}
            fetchPriority="high"
          />
        </motion.div>

        <div className="relative grid md:min-h-[34rem] md:grid-cols-[0.95fr_1fr] lg:min-h-[40rem]">
          <div className="flex flex-col justify-center px-6 pb-8 pt-10 sm:px-10 md:py-16 lg:px-16">
            <motion.p {...item(0)} className="mb-5 inline-flex w-fit items-center gap-3 text-sm font-medium text-gold-deep">
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
              Divyam Enterprises
            </motion.p>
            <motion.h1 {...item(1)} className="max-w-[26rem] md:max-w-[22rem] lg:max-w-[28rem] xl:max-w-[31rem] text-[2.35rem] leading-[1.08] sm:text-5xl md:text-[2.6rem] lg:text-[3.3rem] xl:text-[3.6rem]">
              Complete Packaging Solutions for Every Business
            </motion.h1>
            <motion.p {...item(2)} className="mt-6 max-w-md text-base leading-relaxed text-bark sm:text-lg">
              Your trusted partner for quality disposable products, food packaging and hospitality supplies.
            </motion.p>
            <motion.div {...item(3)} className="mt-9 flex flex-col gap-3 sm:flex-row md:flex-col md:items-start lg:flex-row">
              <Button to="/products" arrow>Explore Products</Button>
              <Button to="/contact" variant="outline">Contact Us</Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 1.2, delay: 0.3 } }}
            className="md:hidden"
          >
            <img src={hero} alt="" className="aspect-[4/3] w-full object-cover object-[78%_center]" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
