
import { motion } from 'framer-motion'
import { clients } from '../../../data/site'
import { fadeUp, stagger, viewport } from '../../../lib/motion'

import manufacturingBg from '../../../assets/factory/manufacturing-bg.png'

export default function ClientsSection() {
  return (
    <section
      className="bg-[#F5F1E8] px-3 py-4 sm:px-5 sm:py-6 lg:px-6"
      aria-label="Our esteemed clients"
    >
      <div className="mx-auto grid max-w-[1800px] overflow-hidden rounded-2xl shadow-xl lg:grid-cols-2">

        {/* LEFT: DARK PATTERNED CONTENT */}
        <div
          className="relative overflow-hidden bg-[#171612] px-6 py-10 text-[#F8F2E5] sm:px-9 sm:py-12 lg:px-10 xl:px-12"
          style={{
            backgroundImage: `url(${manufacturingBg})`,
            backgroundSize: '1000px auto',
            backgroundPosition: 'center center',
            backgroundRepeat: 'repeat',
          }}
        >
          <motion.div
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <motion.span
              variants={fadeUp}
              className="inline-flex rounded-full bg-[#B94728] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white"
            >
              Social Proof
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-6 max-w-2xl font-serif text-[1.8rem] leading-tight tracking-tight text-[#F8F2E5] sm:text-4xl lg:text-5xl"
            >
              <span className="italic text-[#D6AD72]">A Strong Foundation Of Trust,</span>{' '}
              A Future of Excellence.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-2xl text-sm leading-7 text-[#E8E1D5] sm:text-base"
            >
              Building long-term partnerships through quality, reliability
              and dependable packaging solutions for businesses.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 border-t border-[#C4A56C]/40 pt-7"
            >
              <p className="font-serif text-2xl text-[#E3C58F] sm:text-3xl">
                Trusted Business Partnerships
              </p>
              <p className="mt-3 max-w-lg text-sm leading-7 text-[#E8E1D5]/80 sm:text-base">
                We value every relationship and aim to deliver consistent
                service to hotels, restaurants, cafes and other businesses.
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* RIGHT: CLIENT LOGO GALLERY */}
        <div className="flex flex-col justify-center bg-[#F8F1DE] px-5 py-10 sm:px-8 sm:py-12 lg:px-8 xl:px-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-8 text-center font-serif text-[1.8rem] leading-tight tracking-tight text-[#191714] sm:text-4xl lg:text-5xl"
          >
            <span className="italic text-[#C49A43]">Esteemed</span>{' '}
            Customers
          </motion.h2>

          <motion.div
            variants={stagger(0.07)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-3 gap-2 sm:gap-4 xl:grid-cols-4"
          >
            {clients.map((client) => (
              <motion.div
                key={client.name}
                variants={fadeUp}
                className="flex aspect-[1.2/1] items-center justify-center overflow-hidden rounded-lg border border-[#DCCDAE] bg-white p-2 shadow-[0_3px_10px_rgba(65,43,20,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_18px_rgba(65,43,20,0.12)] sm:rounded-xl sm:p-4"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-105"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  )
}
