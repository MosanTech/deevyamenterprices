
import { motion } from 'framer-motion'
import {
  Leaf,
  ShieldCheck,
  Handshake,
  Quote,
} from 'lucide-react'

import founderImage from '../../assets/about/founder.png'

const FOUNDER = {
  name: 'Founder Name',
  designation: 'Founder & Proprietor',
  company: 'Divyam Enterprises & ADPS Packaging Co.',

  description:
    'Add the founder’s professional background, industry experience, entrepreneurial journey and contribution to the packaging industry here.',

  message:
    'Add the founder’s personal vision and message for customers and business partners here.',
}

const VALUES = [
  {
    icon: Leaf,
    title: 'Responsible',
    subtitle: 'Packaging Solutions',
  },
  {
    icon: ShieldCheck,
    title: 'Commitment',
    subtitle: 'To Quality',
  },
  {
    icon: Handshake,
    title: 'Long-Term',
    subtitle: 'Business Partnerships',
  },
]

export default function FounderSection() {
  return (
    <section
      id="founder"
      className="relative overflow-hidden bg-[#F5F3EB] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">

        <div className="grid min-w-0 items-center gap-8 sm:gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          {/* Founder Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="relative mx-auto w-[calc(100%-28px)] max-w-[360px] sm:w-full sm:max-w-[480px]"
          >
            {/* Decorative Border */}
            <div
              aria-hidden="true"
              className="absolute -bottom-2 -right-2 h-full w-full rounded-[20px] border border-[#B59A62]/60 sm:-bottom-3 sm:-right-3 sm:rounded-[24px]"
            />

            <div className="group relative overflow-hidden rounded-[20px] bg-[#E8E3D6] sm:rounded-[24px]">

              <img
                src={founderImage}
                alt={FOUNDER.name}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Name Plate */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pb-4 pt-16 sm:px-6 sm:pb-6 sm:pt-24">

                <h3 className="font-serif text-2xl text-white sm:text-3xl">
                  {FOUNDER.name}
                </h3>

                <p className="mt-1 text-sm tracking-wide text-[#DCC99E]">
                  {FOUNDER.designation}
                </p>

              </div>
            </div>
          </motion.div>

          {/* Founder Information */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.12 }}
          >

            {/* Section Label */}
            <div className="mb-5 flex items-center gap-4">

              <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#967B45]">
                Our Founder
              </span>

              <span className="h-px w-16 bg-[#B59A62]" />

            </div>

            {/* Heading */}
            <h2 className="max-w-[15ch] font-serif text-[clamp(1.9rem,8vw,2.5rem)] leading-[1.08] text-[#163F34] sm:max-w-none sm:text-5xl sm:leading-[1.12] lg:text-[54px]">

              The Vision Behind{' '}

              <span className="italic text-[#967B45]">
                Divyam
              </span>

            </h2>

            <p className="mt-3 text-sm leading-6 text-[#6B746C] sm:mt-4 sm:text-base sm:leading-relaxed">
              The leadership behind Divyam Enterprises
              &amp; ADPS Packaging Co.
            </p>

            {/* Founder Details */}
            <div className="mt-6 sm:mt-7">

              <h3 className="font-serif text-2xl text-[#163F34] sm:text-3xl">
                {FOUNDER.name}
              </h3>

              <p className="mt-2 text-sm font-medium text-[#967B45]">
                {FOUNDER.designation}
              </p>

              <p className="mt-5 text-[15px] leading-[1.9] text-[#5C665E] sm:text-base">
                {FOUNDER.description}
              </p>

            </div>

            {/* Founder's Message */}
            <div className="relative mt-6 rounded-2xl border border-[#B59A62]/25 bg-[#EBE7DB] p-4 sm:mt-7 sm:p-7">

              <Quote
                aria-hidden="true"
                className="mb-3 h-8 w-8 text-[#967B45]"
                strokeWidth={1.5}
              />

              <p className="font-serif text-lg italic leading-relaxed text-[#163F34] sm:text-xl">
                {FOUNDER.message}
              </p>

              <div className="mt-5 flex items-center gap-3">

                <span className="h-px w-8 bg-[#B59A62]" />

                <span className="text-xs font-medium uppercase tracking-wider text-[#967B45]">
                  Founder's Message
                </span>

              </div>
            </div>

            {/* Leadership Values */}
            <div className="mt-6 grid grid-cols-1 gap-2 border-t border-[#D8D2C2] pt-5 sm:mt-8 sm:grid-cols-3 sm:gap-5 sm:pt-7">

              {VALUES.map(
                ({ icon: Icon, title, subtitle }) => (
                  <div
                    key={title}
                    className="flex items-center gap-3 rounded-xl px-2 py-2.5 sm:rounded-none sm:px-0 sm:py-0 sm:flex-col sm:items-start xl:flex-row xl:items-center"
                  >

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#163F34] text-[#E7D7AE]">

                      <Icon
                        size={22}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />

                    </div>

                    <div>

                      <p className="text-sm font-semibold text-[#163F34]">
                        {title}
                      </p>

                      <p className="mt-1 text-xs leading-relaxed text-[#6B746C]">
                        {subtitle}
                      </p>

                    </div>
                  </div>
                )
              )}

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
