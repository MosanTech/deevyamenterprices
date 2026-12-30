
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import MagneticButton from '../common/MagneticButton'

import aboutHeroBg from '../../assets/hero/about-hero-bg.png'

export default function AboutHero() {
  return (
    <section className="w-full px-2 pb-4 pt-2 sm:px-3 lg:px-4">
      <div
        className="relative flex min-h-[430px] w-full items-center overflow-hidden rounded-xl bg-forest-deep bg-cover bg-center sm:min-h-[500px] sm:rounded-2xl lg:aspect-[2/1] lg:min-h-0 lg:rounded-2xl"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(15, 9, 7, 0.88) 0%, rgba(15, 9, 7, 0.65) 42%, rgba(15, 9, 7, 0.05) 100%), url(${aboutHeroBg})`,
        }}
      >
        <div className="relative z-10 w-full max-w-3xl px-6 py-14 sm:px-10 lg:px-14 lg:py-20">

          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex items-center gap-3 text-sm text-white/75"
          >
            <Link to="/" className="transition-colors hover:text-[#D9C89F]">
              Home
            </Link>
            <span className="text-[#D9C89F]">/</span>
            <span className="text-white">Manufacturing Meets Distribution</span>
          </motion.div>

          {/* Label */}
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-gold-light sm:text-sm"
          >
            About Us
            <span aria-hidden="true" className="h-px w-14 bg-[#D9C89F] sm:w-20" />
          </motion.span>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 max-w-3xl font-serif text-[2.55rem] font-normal leading-[0.98] tracking-[-0.035em] text-[#FAF8F3] sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            <span className="block">Divyam Enterprises</span>
            <span className="mt-1 block text-[#D9C89F]">&amp; ADPS Packaging Co.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg sm:leading-8"
          >
            A combined strength of manufacturing and distribution,
            delivering reliable packaging solutions for the food
            and hospitality industry.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <MagneticButton
              as={Link}
              to="/about#manufacturing"
              className="inline-flex items-center gap-3 rounded-full bg-[#D9C89F] px-7 py-3 text-sm font-semibold text-[#182D28] transition-all duration-300 hover:bg-[#826638]"
            >
              Our Story
              <ArrowRight size={17} />
            </MagneticButton>

            <MagneticButton
              as={Link}
              to="/contact"
              className="inline-flex items-center rounded-full bg-[#D9C89F] px-7 py-3 text-sm font-semibold text-[#182D28] transition-all duration-300 hover:bg-[#826638]"
            >
              Contact Us
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
