
import { motion } from 'framer-motion'
import {
  Factory,
  Package,
  ChartNoAxesCombined,
  Award,
  Leaf,
} from 'lucide-react'

const milestones = [
  {
    icon: Factory,
    title: 'ADPS',
    description: 'Manufacturing',
    detail: 'Unit Established',
  },
  {
    icon: Package,
    title: 'Divyam',
    description: 'Enterprises',
    detail: 'Distribution Started',
  },
  {
    icon: ChartNoAxesCombined,
    title: 'Expanded',
    description: 'Product Range',
    detail: '& Client Base',
  },
  {
    icon: Award,
    title: 'Continuing',
    description: 'with Quality',
    detail: '& Service',
  },
]

export default function JourneySection() {
  return (
    <section className="overflow-hidden bg-[#FAF8F3] px-4 py-10 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <div className="mx-auto grid max-w-[1800px] items-center gap-8 sm:gap-12 lg:grid-cols-[0.85fr_1.65fr] lg:gap-14">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2
            className="font-serif text-[1.8rem] font-normal leading-tight tracking-tight text-[#182D28] sm:text-4xl lg:text-5xl"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
          >
            <span className="italic text-[#826638]">Our</span>{' '}
            Business Journey
          </h2>

          <p className="mt-4 max-w-md text-sm leading-7 text-bark sm:mt-5 sm:text-base sm:leading-8">
            Our work brings paper cup manufacturing together with wholesale distribution of packaging and hospitality essentials for business buyers.
          </p>

          {/* Decorative Divider */}
          <div className="mt-6 flex max-w-[240px] items-center gap-3 sm:mt-7">
            <span className="h-px flex-1 bg-[#826638]" />
            <Leaf
              size={23}
              strokeWidth={1.5}
              className="fill-[#174638] text-[#174638]"
            />
            <span className="h-px flex-1 bg-[#826638]" />
          </div>
        </motion.div>

        {/* RIGHT TIMELINE */}
        <div className="relative">

          {/* Desktop connecting dotted line */}
          <div className="absolute left-[12.5%] right-[12.5%] top-[32px] hidden border-t border-dotted border-[#826638] md:block" />

          <div className="grid grid-cols-2 gap-3 sm:gap-x-5 sm:gap-y-6 md:grid-cols-4 md:gap-3">
            {milestones.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  className="relative z-10 flex min-w-0 flex-col items-start gap-2 rounded-2xl border border-[#E5DFD2] bg-white/70 p-3 shadow-[0_8px_24px_rgba(24,45,40,0.04)] sm:flex-row sm:items-center sm:gap-3 sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none md:flex-col md:gap-0 md:text-center"
                >
                  {/* Icon circle */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest text-gold-light shadow-soft transition-transform duration-300 hover:scale-110 sm:h-14 sm:w-14 md:h-16 md:w-16">
                    <Icon size={20} strokeWidth={1.7} className="sm:h-[25px] sm:w-[25px]" />
                  </div>

                  {/* Text */}
                  <div className="min-w-0 md:mt-4">
                    <h3 className="font-sans text-[13px] font-semibold leading-5 text-[#182D28] sm:text-base md:text-lg">
                      {item.title}
                    </h3>

                    <p className="text-[12px] leading-[1.45rem] text-[#182D28] sm:text-sm md:text-base">
                      {item.description}
                    </p>

                    <p className="text-[12px] leading-[1.45rem] text-[#182D28] sm:text-sm md:text-base">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}
