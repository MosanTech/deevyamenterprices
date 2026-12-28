
import ProductCard from './ProductCard'
import Button from '../../../components/common/Button'

import bowls from '../../../assets/products/kraft-food-bowls.webp'
import cups from '../../../assets/products/paper-cups.webp'
import pizza from '../../../assets/products/pizza-boxes.webp'
import bags from '../../../assets/products/paper-carry-bags.webp'
import bakery from '../../../assets/products/bakery-boxes.webp'
import foil from '../../../assets/products/aluminium-containers.webp'
import straws from '../../../assets/products/paper-straws.webp'
import napkins from '../../../assets/products/paper-napkins.webp'

const products = [
  { title: 'Kraft Food Bowls', category: 'Food Containers', description: 'Ideal for serving salads, meals, and takeaway portions.', image: bowls },
  { title: 'Paper Cups', category: 'Beverage Packaging', description: 'Convenient cups for cafés, hot drinks, and takeaway service.', image: cups },
  { title: 'Pizza Boxes', category: 'Pizza Packaging', description: 'Reliable packaging for pizza takeaway and delivery orders.', image: pizza },
  { title: 'Paper Carry Bags', category: 'Paper Bags', description: 'A practical way to pack purchases and takeaway orders.', image: bags },
  { title: 'Bakery Boxes', category: 'Cake & Pastry', description: 'Present and carry cakes, pastries, and bakery treats.', image: bakery },
  { title: 'Aluminium Containers', category: 'Aluminium', description: 'Useful for packing, storing, and serving prepared meals.', image: foil },
  { title: 'Paper Straws', category: 'Straws', description: 'A colorful finishing touch for drinks and party service.', image: straws },
  { title: 'Paper Napkins', category: 'Napkins', description: 'Everyday napkins for dining, catering, and events.', image: napkins },
]

export default function FeaturedProductsSection() {
  return (
    <section
      className="bg-[#FAF8F3] px-3 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      aria-label="Featured products"
    >
      <div className="mx-auto max-w-[1500px]">

        {/* Section Heading */}
        <div className="mb-8 sm:mb-10 lg:mb-12">
          <span
            className="mb-4 inline-flex rounded-full bg-[#174638] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white sm:text-xs"
          >
            Hospitality Supply Range
          </span>

          <h2
            className="font-serif text-[1.8rem] leading-tight tracking-tight text-[#182D28] sm:text-4xl lg:text-5xl"
          >
            <span className="italic text-[#826638]">Essentials</span>{' '}
            for Modern Hospitality
          </h2>

          <p
            className="mt-4 max-w-2xl text-sm leading-relaxed text-bark-soft sm:text-base"
          >
            Explore food packaging and service essentials selected for hospitality, takeaway and food service businesses. Ask us about sizes, quantities and availability.
          </p>
        </div>

        {/* Responsive Editorial Grid */}
        <div
          className="
            grid grid-cols-2 items-stretch gap-2
            sm:gap-3
            lg:grid-cols-3 lg:auto-rows-[260px]
            xl:auto-rows-[285px]
            2xl:auto-rows-[300px]
          "
        >
          {products.map((product, index) => (
            <ProductCard
              key={product.title}
              product={product}
              mobileWide={index === 2}
              desktopWide={index === 7}
            />
          ))}
        </div>

        {/* View All */}
        <div className="mt-10 text-center sm:mt-14">
          <Button to="/products" variant="outline" arrow>
            Explore the Full Range
          </Button>
        </div>

      </div>
    </section>
  )
}
