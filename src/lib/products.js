// Helper functions for products. Components import from here
// so that no component needs to know how the data is stored.

import { categories, categoryGroups } from '../data/categories'
import { products } from '../data/products'
import { SITE_CONFIG } from '../data/siteConfig'
import placeholder from '../assets/products/placeholder.svg'

/* ------------------------------------------------------------------
   IMAGES
   Put images in  src/assets/products/  and name them  <slug>-1.webp,
   <slug>-2.webp ...  They are found automatically, no imports needed.
------------------------------------------------------------------- */
const imageModules = import.meta.glob('../assets/products/*.{webp,jpg,jpeg,png}', { eager: true })
const imageByName = {}
for (const [path, mod] of Object.entries(imageModules)) {
  const name = path.split('/').pop().replace(/\.[^.]+$/, '')
  imageByName[name] = mod.default
}

export const PLACEHOLDER_IMAGE = placeholder

export function getProductImages(product) {
  let names = product.images
  if (!names || names.length === 0) {
    const prefix = `${product.slug}-`
    names = Object.keys(imageByName)
      .filter((n) => n.startsWith(prefix) && /^\d+$/.test(n.slice(prefix.length)))
      .sort((a, b) => parseInt(a.slice(prefix.length), 10) - parseInt(b.slice(prefix.length), 10))
  }
  const urls = names.map((n) => imageByName[n]).filter(Boolean)
  return urls.length ? urls : [PLACEHOLDER_IMAGE]
}

/* ------------------------------------------------------------------
   CATEGORIES AND GROUPS
------------------------------------------------------------------- */
export const slugify = (text) =>
  String(text)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const categoryBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]))

export const getCategory = (slug) => categoryBySlug[slug]
export const groupToSlug = (group) => slugify(group)
export const getGroupFromSlug = (slug) => categoryGroups.find((g) => slugify(g) === slug)

/* ------------------------------------------------------------------
   PRODUCTS
------------------------------------------------------------------- */
export const getProductBySlug = (slug) => products.find((p) => p.slug === slug)

export function countByCategory(slug) {
  return products.filter((p) => p.category === slug).length
}

export function filterProducts({ group, category, q } = {}) {
  const term = (q || '').trim().toLowerCase()
  return products.filter((p) => {
    if (category && p.category !== category) return false
    if (group && !category && getCategory(p.category)?.group !== group) return false
    if (term) {
      const hay = `${p.name} ${p.sku || ''} ${p.description} ${getCategory(p.category)?.name || ''}`.toLowerCase()
      if (!hay.includes(term)) return false
    }
    return true
  })
}

export function getRelatedProducts(product, limit = 4) {
  const same = products.filter((p) => p.category === product.category && p.slug !== product.slug)
  if (same.length >= limit) return same.slice(0, limit)
  const sameGroup = products.filter(
    (p) =>
      p.slug !== product.slug &&
      p.category !== product.category &&
      getCategory(p.category)?.group === getCategory(product.category)?.group,
  )
  return [...same, ...sameGroup].slice(0, limit)
}

// variants can be  'Large'  or  { label: 'Large', price: 2.5 }
export function getVariants(product) {
  return (product.variants || []).map((v) =>
    typeof v === 'string'
      ? { label: v, price: product.price }
      : { label: v.label, price: v.price ?? product.price },
  )
}

export function getShortDescription(product) {
  if (product.shortDescription) return product.shortDescription
  return product.description.split(/(?<=[.!?])\s/)[0]
}

/* ------------------------------------------------------------------
   PRICE FORMATTING
------------------------------------------------------------------- */
const money = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const plain = new Intl.NumberFormat('en-IN')

export const formatPrice = (n) => `${SITE_CONFIG.currency}${money.format(n)}`
export const formatNumber = (n) => plain.format(n)

// Lowest price across variants (used on cards: "From ₹2.00")
export function getStartingPrice(product) {
  const prices = getVariants(product).map((v) => v.price).filter((p) => typeof p === 'number')
  if (typeof product.price === 'number') prices.push(product.price)
  if (prices.length === 0) return { price: null, isFrom: false }
  const min = Math.min(...prices)
  return { price: min, isFrom: Math.max(...prices) !== min }
}

/* ------------------------------------------------------------------
   WHATSAPP ORDER MESSAGE
------------------------------------------------------------------- */
export function buildWhatsAppLink({ product, variant, quantity, name, phone, city, notes }) {
  const unit = product.moqUnit || 'pieces'
  const price = variant?.price ?? product.price
  const lines = [
    `Hello ${SITE_CONFIG.businessName}, I want to order:`,
    '',
    `Product: ${product.name}${variant ? ` (${variant.label})` : ''}`,
    product.sku ? `SKU: ${product.sku}` : null,
    `Quantity: ${formatNumber(quantity)} ${unit}`,
    SITE_CONFIG.showPrices && typeof price === 'number'
      ? `Listed price: ${formatPrice(price)} / ${product.priceUnit || 'piece'}`
      : null,
    '',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `City: ${city}`,
    notes ? `Notes: ${notes}` : null,
    '',
    `Product link: ${window.location.origin}/products/${product.slug}`,
  ].filter((line) => line !== null)

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`
}
