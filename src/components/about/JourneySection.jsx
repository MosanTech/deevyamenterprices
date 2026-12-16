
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
    <section className="overflow-hidden bg-[#FBF5EB] px-4 py-10 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <div className="mx-auto grid max-w-[1800px] items-center gap-8 sm:gap-12 lg:grid-cols-[0.85fr_1.65fr] lg:gap-14">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2
            className="text-[2rem] font-medium leading-[1.12] tracking-[-0.045em] text-[#351018] sm:text-[2.6rem]"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
          >
            <span className="font-normal italic text-[#B58A3C]">Our</span>{' '}
            <span className="font-normal">Journey</span>
          </h2>

          <p className="mt-4 max-w-md text-sm leading-7 text-[#29231E] sm:mt-5 sm:text-base sm:leading-8">
            From manufacturing to wholesale distribution, we have
            grown with a clear vision — to provide quality, reliable
            and sustainable packaging solutions for businesses.
          </p>

          {/* Decorative Divider */}
          <div className="mt-6 flex max-w-[240px] items-center gap-3 sm:mt-7">
            <span className="h-px flex-1 bg-[#B58A3C]" />
            <Leaf
              size={23}
              strokeWidth={1.5}
              className="fill-[#641A25] text-[#641A25]"
            />
            <span className="h-px flex-1 bg-[#B58A3C]" />
          </div>
        </motion.div>

        {/* RIGHT TIMELINE */}
        <div className="relative">

          {/* Desktop connecting dotted line */}
          <div className="absolute left-[12.5%] right-[12.5%] top-[32px] hidden border-t border-dotted border-[#B58A3C] md:block" />

          <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 md:grid-cols-4 md:gap-3">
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
                  className="relative z-10 flex min-w-0 items-center gap-2.5 sm:gap-3 md:flex-col md:gap-0 md:text-center"
                >
                  {/* Icon circle */}
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#58121F] text-[#D8AD57] shadow-[0_4px_12px_rgba(64,15,25,0.15)] transition-transform duration-300 hover:scale-110 sm:h-14 sm:w-14 md:h-16 md:w-16">
                    <Icon size={22} strokeWidth={1.7} className="sm:h-[25px] sm:w-[25px]" />
                  </div>

                  {/* Text */}
                  <div className="min-w-0 md:mt-4">
                    <h3 className="font-sans text-[13px] font-semibold leading-5 text-[#241D18] sm:text-base md:text-lg">
                      {item.title}
                    </h3>

                    <p className="text-[12px] leading-[1.45rem] text-[#241D18] sm:text-sm md:text-base">
                      {item.description}
                    </p>

                    <p className="text-[12px] leading-[1.45rem] text-[#241D18] sm:text-sm md:text-base">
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
