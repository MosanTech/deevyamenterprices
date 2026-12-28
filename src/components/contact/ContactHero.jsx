import { motion } from 'framer-motion'
import contactBannerImage from '../../assets/contact/divyam-contact-hero.webp'

export default function ContactHero() {
  return (
    <section
      aria-label="Divyam Enterprises contact banner"
      className="w-full px-2 pb-4 pt-2 sm:px-3 lg:px-4"
    >
      <h1 className="sr-only">Let’s Build a Partnership</h1>
      <div className="relative aspect-[2/1] w-full overflow-hidden rounded-xl shadow-[0_8px_30px_rgba(91,48,20,0.10)] sm:rounded-2xl">
        <motion.img
          src={contactBannerImage}
          alt="Divyam Enterprises contact banner with packaging products"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.7 } }}
          className="absolute inset-0 block h-full w-full object-cover"
        />
      </div>
    </section>
  )
}
