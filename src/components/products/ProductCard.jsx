import { Link } from 'react-router-dom'
import LiquidHeart from '../wishlist/LiquidHeart'
import MagneticButton from '../common/MagneticButton'
import { SITE_CONFIG } from '../../data/siteConfig'
import { useWishlist } from '../../lib/wishlist'
import { formatNumber, formatPrice, getCategory, getProductImages, getStartingPrice } from '../../lib/products'

export default function ProductCard({ product }) {
  const { has, toggle } = useWishlist()
  const liked = has(product.slug)
  const image = getProductImages(product)[0]
  const category = getCategory(product.category)
  const { price, isFrom } = getStartingPrice(product)

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-sand/80 bg-white transition-shadow duration-300 hover:shadow-lift">
      <Link
        to={`/products/${product.slug}`}
        className="flex flex-1 flex-col focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-forest"
      >
        <div className="aspect-square overflow-hidden bg-cream">
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-3 sm:p-4">
          {category && <p className="text-xs text-bark-soft">{category.name}</p>}
          <h3 className="mt-1 font-serif text-base leading-snug text-forest sm:text-lg">{product.name}</h3>
          <div className="mt-auto pt-3">
            <p className="text-[15px] font-medium text-bark">
              {SITE_CONFIG.showPrices && price !== null ? (
                <>
                  {isFrom && <span className="mr-1 text-xs font-normal text-bark-soft">From</span>}
                  {formatPrice(price)}
                  <span className="text-xs font-normal text-bark-soft"> / {product.priceUnit || 'piece'}</span>
                </>
              ) : (
                <span className="text-sm">Price on request</span>
              )}
            </p>
            {product.moq && (
              <p className="mt-0.5 text-xs text-bark-soft">
                MOQ: {formatNumber(product.moq)} {product.moqUnit || 'pieces'}
              </p>
            )}
          </div>
        </div>
      </Link>

      <MagneticButton
        type="button"
        onClick={() => toggle(product.slug)}
        aria-pressed={liked}
        aria-label={liked ? `Remove ${product.name} from liked products` : `Add ${product.name} to liked products`}
        className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-white/65 text-[#671C29] shadow-soft backdrop-blur-md transition-transform duration-200 hover:scale-105 hover:bg-white/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-forest"
      >
        <LiquidHeart active={liked} size={18} />
      </MagneticButton>
    </article>
  )
}
