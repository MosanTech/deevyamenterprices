
import { motion } from 'framer-motion'
import {
  Factory,
  ShieldCheck,
  Layers3,
  Package,
  Truck,
  Users,
} from 'lucide-react'

import adpsFactory from '../../assets/factory/adps-facility-exterior.webp'
import divyamWarehouse from '../../assets/showroom/divyam-showroom-interior.webp'

const companies = [
  {
    id: 'adps',
    name: 'ADPS',
    subName: 'Packaging Co.',
    label: 'MANUFACTURING UNIT',
      description:
      'ADPS Packaging Co. is the manufacturing arm, producing paper cups and paper glasses for food and beverage service. Its manufacturing role complements Divyam Enterprises’ wholesale and distribution offering.',
    image: adpsFactory,
    imageAlt: 'Paper cup manufacturing machinery at ADPS Packaging Co.',
    features: [
      { icon: Factory, text: 'In-house Manufacturing' },
      { icon: ShieldCheck, text: 'Quality & Hygiene Focus' },
      { icon: Layers3, text: 'Bulk Production Capacity' },
    ],
  },
  {
    id: 'divyam',
    name: 'Divyam',
    subName: 'Enterprises',
    label: 'WHOLESALE & DISTRIBUTION',
      description:
      'Divyam Enterprises supplies food packaging, disposables and hospitality essentials to hotels, restaurants, cafes, caterers and other businesses through wholesale distribution.',
    image: divyamWarehouse,
    imageAlt: 'Divyam Enterprises wholesale packaging warehouse',
    features: [
      { icon: Package, text: 'Wide Product Range' },
      { icon: Truck, text: 'Reliable & Timely Supply' },
      { icon: Users, text: 'Business-Focused Service' },
    ],
  },
]

function CompanyCard({ company, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="group grid h-full grid-cols-1 gap-6 rounded-2xl border border-[#E8DDCC] bg-[#FBF8F1] p-5 shadow-[0_5px_18px_rgba(65,42,20,0.07)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(65,42,20,0.12)] sm:p-7 md:grid-cols-[1fr_0.72fr] md:gap-5 lg:p-8"
    >
      {/* Text content */}
      <div className="flex min-w-0 flex-col justify-center">
        {/* Brand name */}
        <div className="mb-5">
          <h3 className="font-serif text-3xl font-bold leading-none tracking-tight text-[#4A171A] sm:text-4xl">
            {company.name}
          </h3>
          <p className="mt-1 font-serif text-xl font-semibold text-[#4A171A] sm:text-2xl">
            {company.subName}
          </p>
        </div>

        {/* Company type */}
        <span className="mb-5 inline-flex w-fit rounded-full bg-[#D9A844] px-4 py-2 text-[10px] font-bold tracking-wide text-[#28190D] sm:text-xs">
          {company.label}
        </span>

        {/* Description */}
        <p className="text-sm leading-6 text-[#39332C] sm:text-[15px] sm:leading-7">
          {company.description}
        </p>

        {/* Highlights */}
        <ul className="mt-6 space-y-4">
          {company.features.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3">
              <Icon
                size={24}
                strokeWidth={1.7}
                className="shrink-0 text-[#A77A32]"
              />
              <span className="text-sm font-medium text-[#302A24] sm:text-base">
                {text}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: index * 0.15 + 0.15 }}
        className="relative min-h-[260px] overflow-hidden rounded-xl md:min-h-[390px]"
      >
        <img
          src={company.image}
          alt={company.imageAlt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </motion.div>
    </motion.article>
  )
}

export default function CompanyOverviewSection() {
  return (
    <section aria-label="Manufacturing Meets Distribution" className="bg-[#F8F5ED] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <h2 className="sr-only">Manufacturing Meets Distribution</h2>
      <div className="mx-auto grid max-w-[1800px] grid-cols-1 items-stretch gap-5 lg:grid-cols-2 lg:gap-7">
        {companies.map((company, index) => (
          <CompanyCard
            key={company.id}
            company={company}
            index={index}
          />
        ))}
      </div>
    </section>
  )
}
