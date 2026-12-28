
import { motion } from 'framer-motion'
import {
  Factory,
  Award,
  Package,
  Truck,
  Sprout,
  Leaf,
} from 'lucide-react'

const reasons = [
  {
    icon: Factory,
    title: 'Integrated Strength',
    description: 'Manufacturing (ADPS) + Distribution (Divyam)',
  },
  {
    icon: Award,
    title: 'Assured Quality',
    description: 'Reliable, safe and industry-grade products',
  },
  {
    icon: Package,
    title: 'Wide Range',
    description: 'Complete packaging and disposable solutions',
  },
  {
    icon: Truck,
    title: 'Bulk Supply',
    description: 'Ready stock and timely delivery',
  },
  {
    icon: Sprout,
    title: 'Sustainable Choice',
    description: 'Eco-friendly and responsible packaging',
  },
]

export default function WhyChooseUsSection() {
  return (
    <section className="bg-[#FAF8F3] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-[1800px]">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center sm:mb-12"
        >
          <h2 className="font-serif text-[1.8rem] leading-tight tracking-tight text-[#182D28] sm:text-4xl lg:text-5xl">
            <span className="italic text-[#826638]">The Divyam</span>{' '}
            Advantage
          </h2>

          {/* Decorative Divider */}
          <div className="mx-auto mt-5 flex max-w-[230px] items-center gap-3">
            <span className="h-px flex-1 bg-[#826638]" />
            <Leaf
              size={21}
              className="fill-[#174638] text-[#174638]"
            />
            <span className="h-px flex-1 bg-[#826638]" />
          </div>
        </motion.div>

        {/* Reason Cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-4">
          {reasons.map((reason, index) => {
            const Icon = reason.icon

            return (
              <motion.article
                key={reason.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                }}
                className="group flex min-h-[180px] flex-col items-center justify-center rounded-2xl border border-sand bg-white px-3 py-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-soft sm:min-h-[195px] sm:px-4 sm:py-7"
              >
                {/* Icon */}
                <div className="mb-4 flex h-12 w-12 items-center justify-center text-[#826638] transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14">
                  <Icon
                    size={43}
                    strokeWidth={1.6}
                    className="h-10 w-10 sm:h-12 sm:w-12"
                  />
                </div>

                {/* Title */}
                <h3 className="font-serif text-base font-bold leading-snug text-heading sm:text-lg">
                  {reason.title}
                </h3>

                {/* Description */}
                <p className="mt-2 max-w-[220px] text-xs leading-relaxed text-[#53655F] sm:text-sm">
                  {reason.description}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
