import { Link, useSearchParams } from 'react-router-dom'
import { Download } from 'lucide-react'
import ProductCard from '../../components/products/ProductCard'
import ProductFilters from '../../components/products/ProductFilters'
import productPageBanner from '../../assets/productpagebanner/Eco-Friendly Packaging Showcase.png'
import catalogPdf from '../../assets/catalog/Updated_Logo_Document.pdf'
import { filterProducts, getCategory, getGroupFromSlug } from '../../lib/products'
import SEO from '../../components/common/SEO'

export default function Products() {
  const [params] = useSearchParams()
  const q = (params.get('q') || '').trim()

  const category = getCategory(params.get('category'))
  const activeGroup = category ? category.group : getGroupFromSlug(params.get('group'))
  const results = filterProducts({ group: activeGroup, category: category?.slug, q })

  const title = category ? category.name : activeGroup || 'Our Products'
  const intro = 'Packaging, disposables and hospitality supplies for food and hospitality businesses.'
  const seoDescription = category
    ? `Explore ${category.name.toLowerCase()} for restaurants, hotels, cafes and food service businesses from Divyam Enterprises.`
    : 'Browse commercial food packaging, disposable products and hospitality supplies for hotels, restaurants, cafes and food businesses.'

  return (
    <>
      <SEO title={`${title} | Commercial Packaging Supplies`} description={seoDescription} image={productPageBanner} />
      <div className="w-full px-2 pb-4 pt-2 sm:px-3 lg:px-4">
        <div className="relative aspect-[2/1] w-full overflow-hidden rounded-xl shadow-[0_8px_30px_rgba(91,48,20,0.10)] sm:rounded-2xl lg:aspect-[3/1]">
          <img src={productPageBanner} alt="Food packaging and disposable supplies for hospitality businesses" className="absolute inset-0 block h-full w-full object-cover" />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-forest/35 px-4 text-center">
          <h1 className="font-serif text-[1.8rem] leading-tight tracking-tight text-white drop-shadow-md sm:text-4xl lg:text-5xl">
            <span className="italic text-[#D9C89F]">{title.split(' ')[0]}</span>{' '}
            {title.split(' ').slice(1).join(' ')}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white drop-shadow sm:mt-4 sm:text-lg">{intro}</p>
          <a
            href={catalogPdf}
            download="Divyam-Product-Catalog.pdf"
            className="mt-3 inline-flex min-h-8 items-center justify-center gap-1 rounded-full border border-[#D9C89F] bg-[#D9C89F] px-3 py-1.5 text-[11px] font-semibold text-[#182D28] shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#E8D9B6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:mt-6 sm:min-h-11 sm:gap-2 sm:px-7 sm:py-2.5 sm:text-base"
          >
            <Download size={13} className="sm:h-[17px] sm:w-[17px]" aria-hidden="true" />
            Download Catalog
          </a>
        </div>
        </div>
      </div>
      <section className="container-x section-y lg:pt-12">
        <div className="lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-8">
          <aside className="lg:sticky lg:top-24 lg:-translate-x-6">
            <ProductFilters activeGroup={activeGroup} activeCategory={category?.slug} q={q} />
          </aside>

        <div>
        <p className="mb-5 mt-6 text-sm text-bark-soft lg:mt-0" aria-live="polite">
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
        </div>
        </div>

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
