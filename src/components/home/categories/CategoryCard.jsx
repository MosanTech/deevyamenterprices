import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { fadeUp } from '../../../lib/motion'

export default function CategoryCard({ category }) {
  return (
    <motion.div variants={fadeUp}>
      <Link
        to={`/products#${category.slug}`}
        className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-cream shadow-soft"
        aria-label={`Explore ${category.name}`}
      >
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/25 to-transparent transition-opacity duration-500 group-hover:from-forest-deep/95" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
          <h3 className="font-serif text-base leading-snug text-ivory sm:text-lg" style={{ color: '#FBF7EF' }}>{category.name}</h3>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/50 text-ivory transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-forest-deep">
            <ArrowUpRight size={16} />
          </span>
        </div>
      </Link>
    </motion.div>
  )
}
