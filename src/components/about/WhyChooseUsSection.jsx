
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
    <section className="bg-[#FBF5EB] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-[1800px]">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center sm:mb-12"
        >
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#351018] sm:text-4xl lg:text-5xl">
            <span className="italic text-[#B58A3C]">
              Why
            </span>{' '}
            Choose Us
          </h2>

          {/* Decorative Divider */}
          <div className="mx-auto mt-5 flex max-w-[230px] items-center gap-3">
            <span className="h-px flex-1 bg-[#B58A3C]" />
            <Leaf
              size={21}
              className="fill-[#641A25] text-[#641A25]"
            />
            <span className="h-px flex-1 bg-[#B58A3C]" />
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
                className="group flex min-h-[180px] flex-col items-center justify-center rounded-2xl border border-[#E9DFD0] bg-[#FFFDF8] px-3 py-6 text-center shadow-[0_3px_10px_rgba(62,39,19,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D6B77D] hover:shadow-[0_10px_24px_rgba(62,39,19,0.10)] sm:min-h-[195px] sm:px-4 sm:py-7"
              >
                {/* Icon */}
                <div className="mb-4 flex h-12 w-12 items-center justify-center text-[#B58A3C] transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14">
                  <Icon
                    size={43}
                    strokeWidth={1.6}
                    className="h-10 w-10 sm:h-12 sm:w-12"
                  />
                </div>

                {/* Title */}
                <h3 className="font-serif text-base font-bold leading-snug text-[#201B17] sm:text-lg">
                  {reason.title}
                </h3>

                {/* Description */}
                <p className="mt-2 max-w-[220px] text-xs leading-relaxed text-[#403A33] sm:text-sm">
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
