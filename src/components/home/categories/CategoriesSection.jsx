import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../../../components/common/SectionHeading'
import CategoryCard from './CategoryCard'
import { categories } from '../../../data/categories'
import { fadeUp, stagger, viewport } from '../../../lib/motion'

export default function CategoriesSection() {
  return (
    <section className="section-y bg-cream" aria-labelledby="categories-heading">
      <div className="container-x">
        <SectionHeading
          title="Our Product Categories"
          text="Packaging, disposables and supplies for hotels, restaurants, cafes, caterers and food businesses."
        />
        <span id="categories-heading" className="sr-only">Product categories</span>
        <motion.div
          variants={stagger(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:mt-16 lg:grid-cols-5"
        >
          {categories.map((c) => <CategoryCard key={c.slug} category={c} />)}
          <motion.div variants={fadeUp} className="col-span-2 sm:col-span-1">
            <Link
              to="/products"
              className="group flex h-full min-h-[8rem] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-gold bg-ivory p-6 text-center transition-colors hover:bg-forest hover:text-ivory sm:aspect-[4/5]"
            >
              <span className="font-serif text-lg text-forest transition-colors group-hover:text-ivory">View all products</span>
              <ArrowRight size={20} className="text-gold transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
