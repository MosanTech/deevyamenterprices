import { motion } from 'framer-motion'
import SectionHeading from '../../../components/common/SectionHeading'
import { whyChoose } from '../../../data/site'
import { fadeUp, stagger } from '../../../lib/motion'

export default function WhyChooseUsSection() {
  return (
    <section className="section-y bg-cream" aria-label="Why choose us">
      <div className="container-x">
        <SectionHeading title="Why Choose Us" />
        <motion.div variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {whyChoose.map(({ title, text, icon: Icon }) => (
            <motion.div key={title} variants={fadeUp} className="group flex gap-5">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold/60 text-forest transition-all duration-300 group-hover:rotate-6 group-hover:bg-forest group-hover:text-gold-light">
                <Icon size={24} strokeWidth={1.5} />
              </span>
              <div>
                <h3 className="font-serif text-xl">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-bark-soft">{text}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
