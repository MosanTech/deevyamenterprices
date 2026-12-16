import { motion } from 'framer-motion'
import Button from '../../../components/common/Button'
import { fadeUp, stagger, viewport } from '../../../lib/motion'
import bg from '../../../assets/hero/hero-banner-kraft.webp'

export default function CTASection() {
  return (
    <section className="container-x section-y" aria-label="Contact call to action">
      <motion.div
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="relative overflow-hidden rounded-[1.75rem] bg-forest px-6 py-14 text-center sm:rounded-[2.25rem] sm:px-12 sm:py-20"
      >
        <img src={bg} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-[0.12] mix-blend-luminosity" />
        <div className="relative mx-auto max-w-2xl">
          <motion.h2 variants={fadeUp} className="text-3xl leading-tight text-ivory sm:text-4xl lg:text-5xl">
            Looking for Reliable Packaging Solutions?
          </motion.h2>
          <motion.p variants={fadeUp} className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-ivory/80 sm:text-lg">
            Connect with Divyam Enterprises for your hospitality and packaging requirements.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/contact" variant="gold">Contact Us</Button>
            <Button to="/products" variant="outlineLight" arrow>Explore Products</Button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
