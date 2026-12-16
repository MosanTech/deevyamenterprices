
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import customizationBg from '../../../assets/customization/customization-bg.png'

const cards = [
  { id: 1 },
  { id: 2 },
  { id: 3 },
  { id: 4 },
  { id: 5 },
  { id: 6 },
  { id: 7 },
  { id: 8 },
  { id: 9 },
]

export default function CustomizationSection() {
  const [activeIndex, setActiveIndex] = useState(4)
  const [paused, setPaused] = useState(false)
  const [screenWidth, setScreenWidth] = useState(1024)

  const total = cards.length

  // Responsive screen width
  useEffect(() => {
    const updateWidth = () => {
      setScreenWidth(window.innerWidth)
    }

    updateWidth()
    window.addEventListener('resize', updateWidth)

    return () => window.removeEventListener('resize', updateWidth)
  }, [])

  // Carousel navigation
  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % total)
  }

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }

  // Automatic slide
  useEffect(() => {
    if (paused) return

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, 3500)

    return () => clearInterval(timer)
  }, [paused, total])

  // Circular offset calculation
  const getOffset = (index) => {
    let offset = index - activeIndex

    if (offset > total / 2) offset -= total
    if (offset < -total / 2) offset += total

    return offset
  }

  // Responsive carousel settings
  const isMobile = screenWidth < 640
  const isTablet = screenWidth >= 640 && screenWidth < 1024

  const spacing = isMobile ? 76 : isTablet ? 115 : 150
  const maxVisible = isMobile ? 2 : 3

  return (
    <section
      className="relative isolate mx-3 overflow-hidden rounded-[24px] bg-[#F8F6EF] bg-cover bg-center bg-no-repeat px-3 py-12 sm:mx-5 sm:rounded-[30px] sm:px-6 sm:py-16 lg:mx-8 lg:rounded-[36px] lg:px-8 lg:py-20"
      style={{
        backgroundImage: `url(${customizationBg})`,
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      aria-label="Explore our customization"
    >
      {/* Soft background overlay */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[#FFF9ED]/15" />

      <div className="relative z-10 mx-auto max-w-[1600px]">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-8 text-center sm:mb-12 lg:mb-14"
        >
          <span className="inline-block font-serif text-sm font-bold uppercase tracking-[0.13em] text-[#941B1B] sm:text-base lg:text-xl">
            Explore Our Products
          </span>

          <div className="mx-auto mt-3 h-[2px] w-20 bg-[#C49A43] sm:w-28" />
        </motion.div>

        {/* Carousel */}
        <div className="relative mx-auto max-w-[1150px]">

          <div
            className="relative mx-auto h-[300px] w-full select-none sm:h-[410px] lg:h-[510px]"
            style={{
              perspective: '1400px',
              touchAction: 'pan-y',
            }}
          >
            {cards.map((card, index) => {
              const offset = getOffset(index)
              const distance = Math.abs(offset)
              const isActive = offset === 0
              const visible = distance <= maxVisible

              const translateX = offset * spacing
              const translateY = distance * (isMobile ? 5 : 12)

              const scale = Math.max(
                isMobile ? 0.63 : 0.58,
                1 - distance * (isMobile ? 0.15 : 0.13)
              )

              const rotateY = offset * (isMobile ? -9 : -11)

              return (
                <motion.div
                  key={card.id}
                  initial={false}
                  animate={{
                    x: translateX,
                    y: translateY,
                    scale,
                    rotateY,
                    opacity: visible ? 1 : 0,
                    zIndex: 20 - distance,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 100,
                    damping: 20,
                    mass: 0.8,
                  }}
                  onClick={() => setActiveIndex(index)}
                  className="absolute left-1/2 top-1/2 cursor-pointer"
                  style={{
                    width: 'clamp(132px, 22vw, 280px)',
                    height: 'clamp(220px, 38vw, 470px)',
                    marginLeft: 'calc(clamp(132px, 22vw, 280px) / -2)',
                    marginTop: 'calc(clamp(220px, 38vw, 470px) / -2)',
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'hidden',
                    pointerEvents: visible ? 'auto' : 'none',
                  }}
                >
                  <div
                    className={`relative h-full w-full overflow-hidden rounded-[17px] border transition-colors duration-500 sm:rounded-[23px] ${
                      isActive
                        ? 'border-[#C49A43] bg-[#DCCDBA] shadow-[0_25px_65px_rgba(48,26,18,0.22)]'
                        : 'border-[#DCCDAE]/70 bg-[#EAE1D4] shadow-[0_12px_35px_rgba(48,26,18,0.12)]'
                    }`}
                  >
                    {/* Temporary Media Placeholder */}
                    <div
                      className={`absolute inset-0 ${
                        isActive
                          ? 'bg-gradient-to-br from-[#E8D8C2] via-[#CDB99F] to-[#A99178]'
                          : 'bg-gradient-to-br from-[#F1E8D8] via-[#DCCDBA] to-[#B9A58D]'
                      }`}
                    />

                    {isActive && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <span className="font-serif text-5xl italic text-[#941B1B]/55 sm:text-7xl">
                            {String(card.id).padStart(2, '0')}
                          </span>

                          <p className="mt-2 text-[8px] font-semibold uppercase tracking-[0.2em] text-[#49352A]/65 sm:text-[10px]">
                            Media Coming Soon
                          </p>
                        </div>
                      </div>
                    )}

                    {!isActive && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-serif text-3xl italic text-[#49352A]/35 sm:text-5xl">
                          {String(card.id).padStart(2, '0')}
                        </span>
                      </div>
                    )}

                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#211812]/25 to-transparent" />
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Carousel Controls */}
          <div className="relative z-30 mt-3 flex items-center justify-center gap-3 sm:mt-5 sm:gap-6">

            {/* Previous */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous card"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C49A43]/80 bg-white/30 text-[#A47A36] transition-all duration-300 hover:bg-[#941B1B] hover:text-white sm:h-12 sm:w-12"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex items-center justify-center gap-1.5 sm:gap-2">
              {cards.map((card, index) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to card ${index + 1}`}
                  aria-current={activeIndex === index ? 'true' : undefined}
                  className={`rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? 'h-2.5 w-2.5 bg-[#941B1B]'
                      : 'h-2 w-2 border border-[#C49A43] bg-transparent hover:bg-[#C49A43]'
                  }`}
                />
              ))}
            </div>

            {/* Next */}
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next card"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C49A43]/80 bg-white/30 text-[#A47A36] transition-all duration-300 hover:bg-[#941B1B] hover:text-white sm:h-12 sm:w-12"
            >
              <ChevronRight size={18} />
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}
