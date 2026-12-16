import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { fadeUp } from '../../../lib/motion'

export default function ProductCard({ product }) {
  return (
    <motion.article variants={fadeUp} className="group flex flex-col">
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-sand/70 bg-cream">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-ivory/90 px-3 py-1 text-xs font-medium text-forest backdrop-blur">
          {product.category}
        </span>
      </div>
      <h3 className="mt-4 font-serif text-lg leading-snug text-forest">{product.title}</h3>
      <Link
        to="/contact"
        className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-gold-deep transition-colors hover:text-forest"
      >
        Enquire
        <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </motion.article>
  )
}
