import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUp, Boxes, Home, MessageCircle, PackageSearch, X } from 'lucide-react'
import { categories, categoryGroups } from '../../data/categories'

const quickLinks = [
  { label: 'Home', to: '/', Icon: Home },
  { label: 'Products', to: '/products', Icon: PackageSearch },
  { label: 'Enquiry', to: '/contact', Icon: MessageCircle },
]

export default function MobileQuickNav() {
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    setCategoriesOpen(false)
  }, [pathname, hash])

  useEffect(() => {
    const update = () => setShowTop(window.scrollY > 280)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <>
      {categoriesOpen && (
        <>
          <button
            type="button"
            aria-label="Close categories"
            onClick={() => setCategoriesOpen(false)}
            className="fixed inset-0 z-[80] bg-black/35 lg:hidden"
          />
          <section
            aria-label="Browse product categories"
            className="fixed inset-y-0 left-0 z-[90] h-dvh w-[86%] max-w-sm overflow-y-auto rounded-r-2xl border-r border-sand bg-ivory px-4 pb-6 pt-[calc(env(safe-area-inset-top)+1rem)] shadow-lift lg:hidden"
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-serif text-lg text-[#800000]">Browse categories</h2>
              <button
                type="button"
                onClick={() => setCategoriesOpen(false)}
                aria-label="Close categories"
                className="flex h-9 w-9 items-center justify-center rounded-full text-bark hover:bg-cream"
              >
                <X size={19} />
              </button>
            </div>
            <div className="space-y-4">
              {categoryGroups.map((group) => (
                <div key={group}>
                  <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-[#800000]">{group}</h3>
                  <ul className="grid grid-cols-1 gap-1 min-[390px]:grid-cols-2">
                    {categories.filter((category) => category.group === group).map((category) => (
                      <li key={category.slug}>
                        <Link
                          to={`/products#${category.slug}`}
                          onClick={() => setCategoriesOpen(false)}
                          className="block rounded-lg px-2 py-2 text-sm text-bark hover:bg-cream focus-visible:bg-cream"
                        >
                          {category.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-[5.25rem] right-4 z-[70] flex h-11 w-11 items-center justify-center rounded-full bg-[#800000] text-white shadow-lg transition hover:bg-[#660000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800000] lg:bottom-6"
        >
          <ArrowUp size={20} />
        </button>
      )}

      <nav aria-label="Quick navigation" className="fixed inset-x-0 bottom-0 z-[75] border-t border-sand bg-ivory/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_20px_rgba(58,42,30,.08)] backdrop-blur lg:hidden">
        <ul className="mx-auto grid h-16 max-w-lg grid-cols-4">
          {quickLinks.slice(0, 1).map(({ label, to, Icon }) => (
            <li key={label}>
              <Link to={to} className="flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium text-bark transition-colors hover:text-[#800000]">
                <Icon size={20} strokeWidth={1.8} />{label}
              </Link>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={() => setCategoriesOpen((open) => !open)}
              aria-expanded={categoriesOpen}
              className={`flex h-full w-full flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${categoriesOpen ? 'text-[#800000]' : 'text-bark hover:text-[#800000]'}`}
            >
              <Boxes size={20} strokeWidth={1.8} />Categories
            </button>
          </li>
          {quickLinks.slice(1).map(({ label, to, Icon }) => (
            <li key={label}>
              <Link to={to} className="flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium text-bark transition-colors hover:text-[#800000]">
                <Icon size={20} strokeWidth={1.8} />{label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
