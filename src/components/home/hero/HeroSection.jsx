
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import storeBanner from '../../../assets/hero/divyam-store-banner.webp'
import heroBanner from '../../../assets/hero/hero banner img.png'
import packagingBanner from '../../../assets/hero/Packaging & Disposable Solutions.png'
import { ease } from '../../../lib/motion'

const banners = [
  { src: heroBanner, alt: 'Kraft packaging products and disposable food containers' },
  { src: storeBanner, alt: 'Divyam Enterprises store banner' },
  { src: packagingBanner, alt: 'Packaging and disposable solutions' },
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
            fetchPriority={activeBanner === 0 ? 'high' : 'auto'}
          />
        </AnimatePresence>
      </div>
    </section>
  )
}
