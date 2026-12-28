
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import CategoryCard from './CategoryCard'
import { categories } from '../../../data/categories'
import { fadeUp, stagger, viewport } from '../../../lib/motion'

export default function CategoriesSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [itemsPerPage, setItemsPerPage] = useState(3)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const updateItems = () => {
      if (window.innerWidth < 640) {
        setItemsPerPage(3)
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(3)
      } else {
        setItemsPerPage(5)
      }
    }

    updateItems()
    window.addEventListener('resize', updateItems)
    return () => window.removeEventListener('resize', updateItems)
  }, [])

  const totalPages = Math.ceil(categories.length / itemsPerPage)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages)
  }

  useEffect(() => {
    if (paused || totalPages <= 1) return

    const interval = setInterval(() => {
      nextSlide()
    }, 3500)

    return () => clearInterval(interval)
  }, [paused, currentIndex, totalPages])

  const visibleCategories = Array.from(
    { length: itemsPerPage },
    (_, index) => {
      const actualIndex =
        (currentIndex * itemsPerPage + index) % categories.length

      return categories[actualIndex]
    }
  )

  return (
    <section
      className="overflow-hidden bg-[#FAF8F3] px-3 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      aria-labelledby="categories-heading"
    >
      <div className="mx-auto max-w-[1800px]">

        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          variants={stagger(0.08)}
          className="mb-7 sm:mb-10"
        >
          <motion.span
            variants={fadeUp}
            className="mb-3 inline-flex rounded-full bg-[#174638] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-white sm:px-4 sm:py-2 sm:text-xs"
          >
            Packaging for Business
          </motion.span>

          <motion.h2
            variants={fadeUp}
            id="categories-heading"
            className="font-serif text-[1.8rem] leading-tight tracking-tight text-[#182D28] sm:text-4xl lg:text-5xl"
          >
            <span className="italic text-[#826638]">
              The Packaging
            </span>{' '}
            Portfolio
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-3 max-w-2xl text-xs leading-relaxed text-bark-soft sm:mt-4 sm:text-base"
          >
            Explore commercial food packaging, beverage essentials and hospitality supplies for hotels, restaurants, cafes and food businesses.
          </motion.p>
        </motion.div>

        {/* Swapping Category Cards */}
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <div className="overflow-hidden">
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-5">
              {visibleCategories.map((category) => (
                <CategoryCard key={category.slug} category={category} />
              ))}
            </div>
          </div>

          {/* Navigation */}
          {totalPages > 1 && (
            <div className="mt-5 flex items-center justify-center gap-4 sm:mt-7">
              <button
                onClick={prevSlide}
                aria-label="Previous categories"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#826638] text-[#182D28] transition hover:bg-[#174638] hover:text-white"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Go to category page ${index + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentIndex === index
                        ? 'w-7 bg-[#174638]'
                        : 'w-2 bg-[#826638]/50'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                aria-label="Next categories"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#826638] text-[#182D28] transition hover:bg-[#174638] hover:text-white"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  )
}
