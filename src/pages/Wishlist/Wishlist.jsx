import { Link } from 'react-router-dom'
import WishlistItems from '../../components/wishlist/WishlistItems'
import CategoriesSection from '../../components/home/categories/CategoriesSection'
import { useWishlist } from '../../lib/wishlist'

export default function Wishlist() {
  const { count } = useWishlist()

  return (
    <>
      <section className="container-x section-y">
        <h1 className="mb-5 font-serif text-[1.8rem] leading-tight tracking-tight text-[#182D28] sm:text-4xl lg:text-5xl">
          <span className="italic text-[#826638]">My</span>{' '}
          Wishlist
        </h1>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-bark-soft" aria-live="polite">
            {count} {count === 1 ? 'product' : 'products'} saved
          </p>
          {count > 0 && (
            <Link to="/products" className="text-sm font-medium text-[#174638] underline decoration-gold underline-offset-4">
              Continue browsing
            </Link>
          )}
        </div>
        <WishlistItems />
      </section>
      <CategoriesSection />
    </>
  )
}
