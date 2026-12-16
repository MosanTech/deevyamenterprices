
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import aboutHeroBg from '../../assets/hero/about-hero-bg.png'

export default function AboutHero() {
  return (
    <section className="w-full px-2 pb-4 pt-2 sm:px-3 lg:px-4">
      <div
        className="relative flex min-h-[430px] w-full items-center overflow-hidden rounded-xl bg-[#17100D] bg-cover bg-center sm:min-h-[500px] sm:rounded-2xl lg:aspect-[2/1] lg:min-h-0 lg:rounded-2xl"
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
            <Link to="/" className="transition-colors hover:text-[#D6AD62]">
              Home
            </Link>
            <span className="text-[#D6AD62]">/</span>
            <span className="text-white">About Us</span>
          </motion.div>

          {/* Label */}
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex rounded-full bg-[#941B1B] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white"
          >
            About Us
          </motion.span>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 font-serif text-4xl font-medium leading-[1.12] text-[#F8F4E9] sm:text-5xl lg:text-6xl"
          >
            Divyam Enterprises
            <span className="text-[#D6AD62]"> & </span>
            <br />
            ADPS Packaging Co.
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-2xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8"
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
            <Link
              to="/about#manufacturing"
              className="inline-flex items-center gap-3 rounded-full bg-[#941B1B] px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-[#741414]"
            >
              Our Story
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center rounded-full border border-[#D6AD62] px-7 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-[#D6AD62] hover:text-[#21150E]"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
