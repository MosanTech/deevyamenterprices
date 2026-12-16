import { Link } from 'react-router-dom'
import WishlistItems from '../../components/wishlist/WishlistItems'
import CategoriesSection from '../../components/home/categories/CategoriesSection'
import { useWishlist } from '../../lib/wishlist'
import wishlistBanner from '../../assets/wishlist/wishlist-banner.png'

export default function Wishlist() {
  const { count } = useWishlist()

  return (
    <>
      <section className="w-full px-2 pb-4 pt-2 sm:px-3 lg:px-4" aria-label="Liked products">
        <div className="relative aspect-[2/1] w-full overflow-hidden rounded-xl shadow-[0_8px_30px_rgba(91,48,20,0.10)] sm:rounded-2xl">
          <img
            src={wishlistBanner}
            alt="Liked Products — keep the packaging products you are interested in together in one place"
            className="absolute inset-0 block h-full w-full object-cover"
          />
        </div>
      </section>
      <section className="container-x section-y">
        <h1 className="mb-5 font-serif text-3xl font-semibold text-[#800000] sm:text-4xl">My Wishlist</h1>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-bark-soft" aria-live="polite">
            {count} {count === 1 ? 'product' : 'products'} saved
          </p>
          {count > 0 && (
            <Link to="/products" className="text-sm font-medium text-[#800000] underline decoration-gold underline-offset-4">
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
