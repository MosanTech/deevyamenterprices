
import { motion } from 'framer-motion'
import {
  Cog,
  Warehouse,
  PackageCheck,
  BadgeCheck,
} from 'lucide-react'
import Button from '../../../components/common/Button'
import {
  fadeUp,
  stagger,
  viewport,
  imageReveal,
} from '../../../lib/motion'

import adpsLogo from '../../../assets/logos/adps-logo.webp'
import machine from '../../../assets/factory/paper-cup-manufacturing.webp'
import exterior from '../../../assets/factory/adps-facility-exterior.webp'
import manufacturingBg from '../../../assets/factory/manufacturing-bg.png'

const points = [
  {
    icon: Cog,
    title: 'Paper cup manufacturing',
    text: 'Paper cups and paper glasses produced in-house.',
  },
  {
    icon: Warehouse,
    title: 'Factory infrastructure',
    text: 'A dedicated manufacturing facility in the village.',
  },
  {
    icon: PackageCheck,
    title: 'Production and packaging',
    text: 'From the production line to packed, ready-to-ship stock.',
  },
  {
    icon: BadgeCheck,
    title: 'Quality-focused manufacturing',
    text: 'Made with the needs of food and beverage service in mind.',
  },
]

export default function ManufacturingSection() {
  return (
    <section
      id="manufacturing"
      className="bg-[#F5F2E9] px-3 py-4 sm:px-4 sm:py-5 lg:px-5"
      aria-labelledby="mfg-heading"
    >
      <div
        className="relative mx-auto max-w-[1800px] overflow-hidden rounded-2xl bg-[#191814] px-5 py-8 text-[#F8F4E9] shadow-xl sm:rounded-[1.5rem] sm:px-8 sm:py-10 lg:px-14 lg:py-14 xl:px-16"
        style={{
          backgroundImage: `url(${manufacturingBg})`,
          backgroundSize: '1000px auto',
          backgroundPosition: 'center',
          backgroundRepeat: 'repeat',
        }}
      >
        {/* Dark Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-black/10" />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 xl:gap-16">

          {/* LEFT CONTENT */}
          <motion.div
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="min-w-0"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex rounded-full bg-[#A72C27] px-4 py-2 text-xs font-medium text-white sm:text-sm">
                About ADPS Packaging Co.
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              id="mfg-heading"
              className="mt-5 max-w-2xl font-serif text-3xl font-medium leading-[1.12] tracking-tight text-[#F8F4E9] sm:mt-6 sm:text-4xl lg:text-[2.8rem] xl:text-5xl"
            >
              Manufacturing Excellence at{' '}
              <span className="italic text-[#D6AD62]">
                ADPS Packaging Co.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-2xl text-sm leading-7 text-[#E5E0D5]/90 sm:mt-6 sm:text-base sm:leading-8"
            >
              ADPS Packaging Co. is our manufacturing company, specializing in
              paper glasses and paper cups. Divyam Enterprises handles wholesale
              and distribution, so what we make reaches your business directly.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-5 sm:mt-6">
              <a
                href="#manufacturing"
                className="group inline-flex items-center gap-2 border-b border-[#B99A62]/50 pb-2 text-sm font-medium text-[#E8D6AE] transition-colors hover:text-white"
              >
                Discover Our Manufacturing
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="my-7 h-px w-full bg-[#C4A56C]/35 sm:my-8"
            />

            {/* Manufacturing Highlights */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-6 xl:grid-cols-4">
              {points.map(({ icon: Icon, title, text }) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  className="min-w-0"
                >
                  <Icon
                    size={22}
                    strokeWidth={1.5}
                    className="mb-3 text-[#D6AD62]"
                  />

                  <h3 className="font-serif text-base leading-snug text-[#F8F0DE] sm:text-lg">
                    {title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[#D8D1C3]/75 sm:text-sm">
                    {text}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div variants={fadeUp} className="mt-8 sm:mt-9">
              <Button to="/contact" variant="gold" arrow>
                Enquire About Paper Cups
              </Button>
            </motion.div>
          </motion.div>

          {/* RIGHT IMAGE COLLAGE */}
          <motion.div
            variants={stagger(0.16)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="
              grid
              h-[370px] grid-cols-[1.12fr_0.88fr]
              gap-2.5
              min-[400px]:h-[410px]
              sm:h-[500px] sm:gap-4
              lg:h-[570px]
            "
          >
            {/* LEFT: TALL VERTICAL IMAGE */}
            <motion.div
              variants={imageReveal}
              className="group relative min-h-0 overflow-hidden rounded-xl border border-[#C49A43]/25 bg-[#2A2119] sm:rounded-2xl"
            >
              <img
                src={machine}
                alt="Paper cup manufacturing machine at ADPS Packaging Co."
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>

            {/* RIGHT: TWO SEPARATE BOXES */}
            <div className="grid min-h-0 grid-rows-2 gap-2.5 sm:gap-4">

              {/* TOP: FACTORY IMAGE */}
              <motion.div
                variants={imageReveal}
                className="group relative min-h-0 overflow-hidden rounded-xl border border-[#C49A43]/25 bg-[#2A2119] sm:rounded-2xl"
              >
                <img
                  src={exterior}
                  alt="ADPS Packaging Co. manufacturing facility"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>

              {/* BOTTOM: LOGO CARD */}
              <motion.div
                variants={fadeUp}
                className="flex min-h-0 flex-col items-center justify-center overflow-hidden rounded-xl border border-[#DCCDAE] bg-[#F5F0E5] px-2 py-3 text-center sm:rounded-2xl sm:px-5 sm:py-6"
              >
                <img
                  src={adpsLogo}
                  alt="ADPS Packaging Co. logo"
                  className="max-h-12 w-full max-w-[125px] object-contain sm:max-h-20 sm:max-w-[190px]"
                />

                <div className="mt-3 h-px w-9 shrink-0 bg-[#B99A62] sm:mt-5 sm:w-12" />

                <p className="mt-3 font-serif text-sm leading-snug text-[#392719] sm:mt-4 sm:text-xl">
                  ADPS Packaging Co.
                </p>

                <p className="mt-1.5 max-w-[170px] text-[9px] leading-relaxed text-[#786B5B] sm:mt-2 sm:text-xs">
                  Manufacturing Paper Cups & Paper Glasses
                </p>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
