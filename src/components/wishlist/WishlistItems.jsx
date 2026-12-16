import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductCard from '../products/ProductCard'
import { products } from '../../data/products'
import { useWishlist } from '../../lib/wishlist'

export default function WishlistItems() {
  const { items } = useWishlist()
  const savedProducts = items
    .map((slug) => products.find((product) => product.slug === slug))
    .filter(Boolean)

  if (savedProducts.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-sand bg-cream/50 px-6 py-16 text-center sm:py-20">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ivory text-[#800000] shadow-soft">
          <Heart size={25} strokeWidth={1.7} />
        </span>
        <h2 className="mt-5 font-serif text-2xl text-[#800000] sm:text-3xl">Your liked products will appear here</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-bark-soft sm:text-base">
          Save products you are interested in and come back to them whenever you need.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex rounded-full bg-[#800000] px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-[#660000]"
        >
          Browse products
        </Link>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
      {savedProducts.map((product) => <ProductCard key={product.slug} product={product} />)}
    </div>
  )
}
