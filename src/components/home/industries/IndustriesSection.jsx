import { motion } from 'framer-motion'
import SectionHeading from '../../../components/common/SectionHeading'
import { industries } from '../../../data/site'
import { fadeUp, stagger, viewport } from '../../../lib/motion'

export default function IndustriesSection() {
  return (
    <section className="section-y bg-cream" aria-label="Industries we serve">
      <div className="container-x">
        <SectionHeading title="Industries We Serve" text="Packaging and supplies for the businesses that feed, host and look after people." />
        <motion.ul variants={stagger(0.07)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:mt-16 lg:grid-cols-4">
          {industries.map(({ name, icon: Icon }) => (
            <motion.li
              key={name}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="group flex flex-col items-center rounded-2xl border border-sand/80 bg-ivory px-4 py-8 text-center transition-colors duration-300 hover:border-gold hover:bg-forest sm:py-10"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream text-forest transition-colors duration-300 group-hover:bg-gold group-hover:text-forest-deep">
                <Icon size={26} strokeWidth={1.5} />
              </span>
              <h3 className="mt-5 font-serif text-lg text-forest transition-colors duration-300 group-hover:text-ivory sm:text-xl">{name}</h3>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
