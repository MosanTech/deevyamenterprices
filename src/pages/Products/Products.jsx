import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import CategoryCard from '../../components/home/categories/CategoryCard'
import { categories } from '../../data/categories'
import { stagger } from '../../lib/motion'

export default function Products() {
  return <>
    <section className="container-x section-y">
      <motion.div variants={stagger(0.05)} initial="hidden" animate="show" className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {categories.map((category) => <div key={category.slug} id={category.slug} className="scroll-mt-28"><CategoryCard category={category} /></div>)}
      </motion.div>
      <p className="mt-12 text-center text-bark-soft">Need sizes, quantities or availability? <Link to="/contact" className="font-medium text-forest underline decoration-gold underline-offset-4">Contact us</Link>.</p>
    </section>
  </>
}
