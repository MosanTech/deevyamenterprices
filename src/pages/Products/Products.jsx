import { Link, useSearchParams } from 'react-router-dom'
import PageIntro from '../../components/common/PageIntro'
import ProductCard from '../../components/products/ProductCard'
import ProductFilters from '../../components/products/ProductFilters'
import { filterProducts, getCategory, getGroupFromSlug } from '../../lib/products'

export default function Products() {
  const [params] = useSearchParams()
  const q = (params.get('q') || '').trim()

  const category = getCategory(params.get('category'))
  const activeGroup = category ? category.group : getGroupFromSlug(params.get('group'))
  const results = filterProducts({ group: activeGroup, category: category?.slug, q })

  const title = category ? category.name : activeGroup || 'Our Products'
  const intro = 'Packaging, disposables and hospitality supplies for food and hospitality businesses.'

  return (
    <>
      <PageIntro title={title} text={intro} />
      <section className="container-x section-y">
        <ProductFilters activeGroup={activeGroup} activeCategory={category?.slug} q={q} />

        <p className="mb-5 mt-6 text-sm text-bark-soft" aria-live="polite">
          {results.length} {results.length === 1 ? 'product' : 'products'}
        </p>

        {results.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {results.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-sand bg-cream/50 px-6 py-14 text-center">
            <h2 className="font-serif text-2xl text-forest">
              {q ? `No products found for "${q}"` : 'Products coming soon'}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-bark-soft">
              {q
                ? 'Try a different word, or browse all products.'
                : 'We are adding products to this category. Send us your requirement and we will get back to you.'}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/products" className="rounded-full border border-forest px-6 py-3 text-sm font-medium text-forest hover:bg-cream">
                View all products
              </Link>
              <Link to="/contact" className="rounded-full bg-forest px-6 py-3 text-sm font-medium text-ivory hover:bg-forest-soft">
                Send your requirement
              </Link>
            </div>
          </div>
        )}

        <p className="mt-12 text-center text-bark-soft">
          Need custom sizes or bulk quantities?{' '}
          <Link to="/contact" className="font-medium text-forest underline decoration-gold underline-offset-4">
            Contact us
          </Link>
          .
        </p>
      </section>
    </>
  )
}
