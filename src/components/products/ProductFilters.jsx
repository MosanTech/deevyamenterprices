import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import { categories, categoryGroups } from '../../data/categories'
import { countByCategory, groupToSlug } from '../../lib/products'

// Build a /products?... link. Empty values are left out.
function url({ group, category, q }) {
  const params = new URLSearchParams()
  if (category) params.set('category', category)
  else if (group) params.set('group', groupToSlug(group))
  if (q) params.set('q', q)
  const s = params.toString()
  return s ? `/products?${s}` : '/products'
}

const chip = (active) =>
  `shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest lg:w-full lg:whitespace-normal lg:rounded-lg lg:text-left ${
    active
      ? 'border-forest bg-forest text-ivory'
      : 'border-sand bg-ivory text-bark hover:border-forest hover:text-forest'
  }`

const row = 'flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0 lg:flex-col lg:flex-nowrap lg:gap-2'

export default function ProductFilters({ activeGroup, activeCategory, q }) {
  const groupCategories = activeGroup ? categories.filter((c) => c.group === activeGroup) : []

  return (
    <div className="space-y-4 lg:rounded-2xl lg:border lg:border-sand/80 lg:bg-white/80 lg:p-5 lg:shadow-sm">
      <p className="hidden border-b border-sand/80 pb-3 text-xs font-semibold uppercase tracking-[0.14em] text-bark-soft lg:block">
        Browse products
      </p>
      {/* Level 1: groups */}
      <nav aria-label="Product groups" className={row}>
        <Link to={url({ q })} className={chip(!activeGroup)} aria-current={!activeGroup ? 'true' : undefined}>
          All products
        </Link>
        {categoryGroups.map((g) => (
          <Link
            key={g}
            to={url({ group: g, q })}
            className={chip(activeGroup === g)}
            aria-current={activeGroup === g ? 'true' : undefined}
          >
            {g}
          </Link>
        ))}
      </nav>

      {/* Level 2: categories of the chosen group */}
      {activeGroup && (
        <nav aria-label={`${activeGroup} categories`} className={row}>
          <Link
            to={url({ group: activeGroup, q })}
            className={chip(!activeCategory)}
            aria-current={!activeCategory ? 'true' : undefined}
          >
            All {activeGroup}
          </Link>
          {groupCategories.map((c) => {
            const n = countByCategory(c.slug)
            return (
              <Link
                key={c.slug}
                to={url({ category: c.slug, q })}
                className={`${chip(activeCategory === c.slug)} ${n === 0 && activeCategory !== c.slug ? 'text-bark-soft' : ''}`}
                aria-current={activeCategory === c.slug ? 'true' : undefined}
              >
                {c.name} <span className="opacity-70">({n})</span>
              </Link>
            )
          })}
        </nav>
      )}

      {/* Active search */}
      {q && (
        <p className="flex flex-wrap items-center gap-2 text-sm text-bark-soft">
          Search results for
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1 font-medium text-forest">
            {q}
            <Link
              to={url({ group: activeGroup, category: activeCategory })}
              aria-label="Clear search"
              className="rounded-full p-0.5 hover:bg-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-forest"
            >
              <X size={14} />
            </Link>
          </span>
        </p>
      )}
    </div>
  )
}
