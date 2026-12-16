
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fadeUp } from '../../../lib/motion'

export default function CategoryCard({ category }) {
  return (
    <motion.div variants={fadeUp} className="min-w-0">
      <Link
        to={`/products#${category.slug}`}
        aria-label={`Explore ${category.name}`}
        className="
          group flex h-full flex-col overflow-hidden
          rounded-xl border border-[#EAE5DC]
          bg-white
          shadow-[0_2px_8px_rgba(40,30,15,0.07)]
          transition-all duration-300
          hover:-translate-y-1
          hover:shadow-[0_8px_20px_rgba(40,30,15,0.12)]
          sm:rounded-2xl
        "
      >
        {/* Image */}
        <div className="relative aspect-square w-full overflow-hidden bg-[#F1EDE4]">
          <img
            src={category.image}
            alt={category.name}
            loading="lazy"
            className="
              h-full w-full object-cover
              transition-transform duration-700 ease-out
              group-hover:scale-110
            "
          />
        </div>

        {/* Category Name */}
        <div className="flex min-h-[42px] flex-1 items-center justify-center px-1.5 py-2 text-center sm:min-h-[54px] sm:px-3 sm:py-3">
          <h3 className="
            font-serif text-[10px] leading-snug
            text-[#29231D]
            transition-colors duration-300
            group-hover:text-[#941B1B]
            sm:text-sm
            lg:text-base
          ">
            {category.name}
          </h3>
        </div>
      </Link>
    </motion.div>
  )
}
