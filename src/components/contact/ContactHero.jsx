import { motion } from 'framer-motion'
import contactBannerImage from '../../assets/contact/divyam-contact-hero.webp'

export default function ContactHero() {
  return (
    <section
      aria-label="Divyam Enterprises contact banner"
      className="relative isolate w-full max-h-[680px] overflow-hidden rounded-[2rem] bg-[#F7F4EC] sm:rounded-[3rem]"
      style={{ aspectRatio: '2 / 1' }}
    >
      <motion.img
        src={contactBannerImage}
        alt="Divyam Enterprises contact banner with packaging products"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.7 } }}
        className="absolute inset-0 h-full w-full rounded-[2rem] object-contain object-center sm:rounded-[3rem]"
      />
    </section>
  )
}
