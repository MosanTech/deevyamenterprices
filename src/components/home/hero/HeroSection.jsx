
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import storeBanner from '../../../assets/hero/divyam-store-banner.webp'
import heroBanner from '../../../assets/hero/hero banner img.png'
import packagingBanner from '../../../assets/hero/Packaging & Disposable Solutions.png'
import { ease } from '../../../lib/motion'

const banners = [
  { src: heroBanner, alt: 'Food packaging and disposable supplies for business service' },
  { src: storeBanner, alt: 'Divyam Enterprises packaging and hospitality supply store' },
  { src: packagingBanner, alt: 'Commercial packaging and disposable product range' },
]

export default function HeroSection() {
  const [activeBanner, setActiveBanner] = useState(0)

  useEffect(() => {
    banners.forEach(({ src }) => {
      const image = new Image()
      image.src = src
    })

    const timer = window.setInterval(() => {
      setActiveBanner((current) => (current + 1) % banners.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <section
      className="w-full px-2 pb-4 pt-2 sm:px-3 lg:px-4"
      aria-label="Introduction"
    >
      <h1 className="sr-only">Packaging Excellence. Built for Business.</h1>
      <div className="relative aspect-[2/1] w-full overflow-hidden rounded-xl shadow-[0_8px_30px_rgba(91,48,20,0.10)] sm:rounded-2xl">
        <AnimatePresence initial={false}>
          <motion.img
            key={banners[activeBanner].src}
            src={banners[activeBanner].src}
            alt={banners[activeBanner].alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.8, ease } }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease } }}
            className="absolute inset-0 block h-full w-full object-cover"
            fetchpriority={activeBanner === 0 ? 'high' : 'auto'}
          />
        </AnimatePresence>
      </div>
    </section>
  )
}
