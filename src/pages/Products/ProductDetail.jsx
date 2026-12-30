import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check, ChevronRight } from 'lucide-react'
import ProductGallery from '../../components/products/ProductGallery'
import OrderForm from '../../components/products/OrderForm'
import ProductCard from '../../components/products/ProductCard'
import { SITE_CONFIG } from '../../data/siteConfig'
import SEO from '../../components/common/SEO'
import { useWishlist } from '../../lib/wishlist'
import LiquidHeart from '../../components/wishlist/LiquidHeart'
import MagneticButton from '../../components/common/MagneticButton'
import {
  formatNumber,
  formatPrice,
  getCategory,
  getProductBySlug,
  getProductImages,
  getRelatedProducts,
  getShortDescription,
  getVariants,
} from '../../lib/products'

function NotFound() {
  return (
    <section className="container-x section-y text-center">
      <h1 className="font-serif text-3xl text-forest">Product not found</h1>
      <p className="mt-3 text-bark-soft">This product may have been removed or the link is incorrect.</p>
      <Link to="/products" className="mt-6 inline-block rounded-full bg-forest px-6 py-3 text-sm font-medium text-ivory hover:bg-forest-soft">
        View all products
      </Link>
    </section>
  )
}

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)
  const { has, toggle } = useWishlist()
  const [variantIndex, setVariantIndex] = useState(0)

  // new product -> start from top, first size, correct page title
  useEffect(() => {
    setVariantIndex(0)
  }, [slug])

  if (!product) return <NotFound />

  const category = getCategory(product.category)
  const images = getProductImages(product)
  const variants = getVariants(product)
  const variant = variants[variantIndex]
  const price = variant?.price ?? product.price
  const liked = has(product.slug)
  const specs = product.specs ? Object.entries(product.specs) : []
  const features = product.features || []
  const related = getRelatedProducts(product)
  const [productTitleAccent, ...productTitleRest] = product.name.split(/\s+/)

  return (
    <>
      <SEO title={`${product.name} | ${category?.name || 'Food Packaging'}`} description={getShortDescription(product)} type="product" image={images[0]} />
      <div className="container-x pt-6 sm:pt-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-bark-soft">
          <Link to="/" className="hover:text-forest">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <Link to="/products" className="hover:text-forest">Products</Link>
          {category && (
            <>
              <ChevronRight size={14} aria-hidden="true" />
              <Link to={`/products?category=${category.slug}`} className="hover:text-forest">{category.name}</Link>
            </>
          )}
        </nav>
      </div>

      <section className="container-x grid gap-8 py-6 sm:py-8 lg:grid-cols-2 lg:gap-12 lg:py-10">
        <div className="lg:sticky lg:top-40 lg:self-start">
          <ProductGallery key={product.slug} images={images} name={product.name} />
        </div>

        <div>
          {category && <p className="text-sm font-medium text-gold-deep">{category.name}</p>}
          <div className="mt-1 flex items-start justify-between gap-4">
            <h1 className="font-serif text-[1.8rem] leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl">
              <span className="italic text-[#826638]">{productTitleAccent}</span>{' '}
              {productTitleRest.join(' ')}
            </h1>
            <MagneticButton
              type="button"
              onClick={() => toggle(product.slug)}
              aria-pressed={liked}
              aria-label={liked ? 'Remove from liked products' : 'Add to liked products'}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/55 text-[#671C29] shadow-soft backdrop-blur-md transition-transform duration-200 hover:scale-105 hover:bg-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-forest"
            >
              <LiquidHeart active={liked} size={20} />
            </MagneticButton>
          </div>

          {product.sku && <p className="mt-1 text-xs text-bark-soft">SKU: {product.sku}</p>}

          <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            {SITE_CONFIG.showPrices && typeof price === 'number' ? (
              <p className="text-3xl font-medium text-bark">
                {formatPrice(price)}
                <span className="text-base font-normal text-bark-soft"> / {product.priceUnit || 'piece'}</span>
              </p>
            ) : (
              <p className="text-xl font-medium text-bark">Price on request</p>
            )}
            {product.moq && (
              <p className="text-sm text-bark-soft">
                Minimum order: {formatNumber(product.moq)} {product.moqUnit || 'pieces'}
              </p>
            )}
          </div>

          <p className="mt-4 leading-relaxed text-bark/80">{getShortDescription(product)}</p>

          {variants.length > 0 && (
            <fieldset className="mt-6">
              <legend className="mb-2 text-sm font-medium text-bark">Size / option</legend>
              <div className="flex flex-wrap gap-2">
                {variants.map((v, i) => (
                  <label
                    key={v.label}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-forest ${
                      i === variantIndex
                        ? 'border-forest bg-forest text-ivory'
                        : 'border-sand bg-ivory text-bark hover:border-forest'
                    }`}
                  >
                    <input
                      type="radio"
                      name="variant"
                      className="sr-only"
                      checked={i === variantIndex}
                      onChange={() => setVariantIndex(i)}
                    />
                    {v.label}
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          <div className="mt-8">
            <OrderForm key={product.slug} product={product} variant={variant} />
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="container-x grid gap-10 pb-12 lg:grid-cols-[1.4fr_1fr] lg:gap-12 lg:pb-16">
        <div>
          <h2 className="font-serif text-2xl text-forest">Description</h2>
          <p className="mt-3 max-w-prose leading-relaxed text-bark/80">{product.description}</p>

          {features.length > 0 && (
            <>
              <h2 className="mt-8 font-serif text-2xl text-forest">Features</h2>
              <ul className="mt-3 space-y-2">
                {features.map((f) => (
                  <li key={f} className="flex gap-3 text-bark/80">
                    <Check size={18} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {specs.length > 0 && (
          <div>
            <h2 className="font-serif text-2xl text-forest">Specifications</h2>
            <dl className="mt-3 divide-y divide-sand overflow-hidden rounded-2xl border border-sand/80 bg-ivory">
              {specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[2fr_3fr] gap-3 px-4 py-3 text-sm">
                  <dt className="font-medium text-bark">{k}</dt>
                  <dd className="text-bark/80">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </section>

      {related.length > 0 && (
        <section className="border-t border-sand bg-cream/50 py-12 lg:py-16">
          <div className="container-x">
            <h2 className="font-serif text-2xl text-forest">You may also need</h2>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
