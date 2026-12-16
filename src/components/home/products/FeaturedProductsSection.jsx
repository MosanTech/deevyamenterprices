import { motion } from 'framer-motion'
import SectionHeading from '../../../components/common/SectionHeading'
import ProductCard from './ProductCard'
import Button from '../../../components/common/Button'
import { stagger, viewport } from '../../../lib/motion'
import bowls from '../../../assets/products/kraft-food-bowls.webp'
import cups from '../../../assets/products/paper-cups.webp'
import pizza from '../../../assets/products/pizza-boxes.webp'
import bags from '../../../assets/products/paper-carry-bags.webp'
import bakery from '../../../assets/products/bakery-boxes.webp'
import foil from '../../../assets/products/aluminium-containers.webp'
import straws from '../../../assets/products/paper-straws.webp'
import napkins from '../../../assets/products/paper-napkins.webp'

// Representative images only. No prices, stock or specifications are shown.
const products = [
  { title: 'Kraft Food Bowls', category: 'Food Containers', image: bowls },
  { title: 'Paper Cups', category: 'Beverage Packaging', image: cups },
  { title: 'Pizza Boxes', category: 'Pizza Packaging', image: pizza },
  { title: 'Paper Carry Bags', category: 'Paper Bags', image: bags },
  { title: 'Bakery Boxes', category: 'Cake & Pastry', image: bakery },
  { title: 'Aluminium Containers', category: 'Aluminium', image: foil },
  { title: 'Paper Straws', category: 'Straws', image: straws },
  { title: 'Paper Napkins', category: 'Napkins', image: napkins },
]

export default function FeaturedProductsSection() {
  return (
    <section className="section-y" aria-label="Featured products">
      <div className="container-x">
        <SectionHeading title="Featured Products" text="A selection from our range. Ask us about sizes, quantities and availability." />
        <motion.div variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} className="mt-12 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 lg:mt-16 lg:grid-cols-4">
          {products.map((p) => <ProductCard key={p.title} product={p} />)}
        </motion.div>
        <div className="mt-14 text-center">
          <Button to="/products" variant="outline" arrow>See all categories</Button>
        </div>
      </div>
    </section>
  )
}
