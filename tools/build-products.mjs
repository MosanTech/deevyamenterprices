#!/usr/bin/env node
/**
 * build-products.mjs
 * Reads  tools/products.xlsx  and writes  src/data/products.js
 *
 * Usage (from the project root):
 *   node tools/build-products.mjs
 *   node tools/build-products.mjs path/to/other-file.xlsx
 *
 * First time only:  npm install --save-dev xlsx
 */
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import * as XLSX from 'xlsx'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const INPUT = path.resolve(process.argv[2] || path.join(ROOT, 'tools', 'products.xlsx'))
const OUTPUT = path.join(ROOT, 'src', 'data', 'products.js')
const CATEGORIES_FILE = path.join(ROOT, 'src', 'data', 'categories.js')
const IMAGES_DIR = path.join(ROOT, 'src', 'assets', 'products')

const errors = []
const warnings = []

/* ---------- helpers ---------- */
const slugify = (t) =>
  String(t).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

const text = (v) => (v === undefined || v === null ? '' : String(v).trim())

function toNumber(v) {
  if (typeof v === 'number') return v
  const cleaned = text(v).replace(/[^0-9.]/g, '')
  return cleaned === '' ? NaN : parseFloat(cleaned)
}

const splitList = (v) =>
  text(v).split(/\r?\n|\|/).map((s) => s.trim()).filter(Boolean)

/* ---------- read categories.js (single source of truth) ---------- */
if (!existsSync(CATEGORIES_FILE)) {
  console.error(`Cannot find ${CATEGORIES_FILE}`)
  process.exit(1)
}
const catSource = readFileSync(CATEGORIES_FILE, 'utf8')
const categories = [
  ...catSource.matchAll(/slug:\s*(['"])(.+?)\1\s*,\s*name:\s*(['"])(.+?)\3/g),
].map((m) => ({ slug: m[2], name: m[4] }))
if (categories.length === 0) {
  console.error('Could not read any categories from src/data/categories.js')
  process.exit(1)
}
const categoryLookup = new Map()
for (const c of categories) {
  categoryLookup.set(c.name.toLowerCase(), c.slug)
  categoryLookup.set(c.slug.toLowerCase(), c.slug)
}

/* ---------- read workbook ---------- */
if (!existsSync(INPUT)) {
  console.error(`Excel file not found: ${INPUT}`)
  process.exit(1)
}
const workbook = XLSX.read(readFileSync(INPUT))
const sheet = workbook.Sheets['Products']
if (!sheet) {
  console.error('The Excel file has no sheet named "Products".')
  process.exit(1)
}
const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' })

const HEADER_KEYS = {
  'sku': 'sku',
  'product name': 'name',
  'category': 'category',
  'price (rs)': 'price',
  'price unit': 'priceUnit',
  'moq (min order qty)': 'moq',
  'moq unit': 'moqUnit',
  'sizes / options': 'variants',
  'description': 'description',
  'short description': 'shortDescription',
  'specifications': 'specs',
  'features': 'features',
  'show on site? (yes/no)': 'active',
  'page link name (optional)': 'slug',
}
const columnKey = rows[0].map((h) => HEADER_KEYS[text(h).replace(/\*/g, '').trim().toLowerCase()] || null)
for (const required of ['name', 'category', 'moq', 'description']) {
  if (!columnKey.includes(required)) {
    console.error(`Column for "${required}" not found in the header row. Do not rename the header cells.`)
    process.exit(1)
  }
}

/* ---------- parse rows ---------- */
const products = []
const seenSlugs = new Map()

rows.slice(1).forEach((cells, i) => {
  const rowNumber = i + 2
  const r = {}
  cells.forEach((value, ci) => {
    if (columnKey[ci]) r[columnKey[ci]] = value
  })
  if (Object.values(r).every((v) => text(v) === '')) return // empty row

  const active = text(r.active).toLowerCase()
  if (['no', 'n', 'false', '0', 'hide'].includes(active)) return

  const where = `Row ${rowNumber}`
  const name = text(r.name)
  if (!name) { errors.push(`${where}: Product name is missing.`); return }

  const label = `${where} (${name})`
  const description = text(r.description)
  if (!description) errors.push(`${label}: Description is missing.`)

  const categorySlug = categoryLookup.get(text(r.category).toLowerCase())
  if (!categorySlug) {
    errors.push(`${label}: Category "${text(r.category)}" is not valid. Pick one from the dropdown.`)
  }

  const moq = toNumber(r.moq)
  if (!Number.isFinite(moq) || moq <= 0) errors.push(`${label}: MOQ must be a number greater than 0.`)

  let price
  if (text(r.price) !== '') {
    price = toNumber(r.price)
    if (!Number.isFinite(price) || price < 0) {
      errors.push(`${label}: Price must be a number.`)
      price = undefined
    }
  } else {
    warnings.push(`${label}: no price given, the site will show "Price on request" for this product.`)
  }

  const slug = slugify(text(r.slug) || name)
  if (!slug) errors.push(`${label}: could not make a link name.`)
  if (seenSlugs.has(slug)) {
    errors.push(`${label}: link name "${slug}" is already used by row ${seenSlugs.get(slug)}. Change the product name or fill "Page link name".`)
  }
  seenSlugs.set(slug, rowNumber)

  // sizes: "Small, Medium"  or  "Small=2, Medium=3"
  const variants = text(r.variants)
    .split(/,|\r?\n|\|/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((item) => {
      if (!item.includes('=')) return item
      const [labelPart, pricePart] = item.split('=')
      const p = toNumber(pricePart)
      if (!Number.isFinite(p)) {
        errors.push(`${label}: size price in "${item}" is not a number.`)
        return labelPart.trim()
      }
      return { label: labelPart.trim(), price: p }
    })

  // specs: "Name: value" per line
  const specs = {}
  for (const line of splitList(r.specs)) {
    const idx = line.indexOf(':')
    if (idx < 1) { errors.push(`${label}: specification "${line}" must look like  Name: value`); continue }
    specs[line.slice(0, idx).trim()] = line.slice(idx + 1).trim()
  }

  const product = {
    sku: text(r.sku) || undefined,
    slug,
    name,
    category: categorySlug,
    price,
    priceUnit: text(r.priceUnit) || 'piece',
    moq: Number.isFinite(moq) ? moq : undefined,
    moqUnit: text(r.moqUnit) || 'pieces',
    variants: variants.length ? variants : undefined,
    shortDescription: text(r.shortDescription) || undefined,
    description,
    specs: Object.keys(specs).length ? specs : undefined,
    features: splitList(r.features).length ? splitList(r.features) : undefined,
  }
  products.push(JSON.parse(JSON.stringify(product))) // drops undefined keys
})

if (products.length === 0 && errors.length === 0) errors.push('No products found in the Products sheet.')

/* ---------- stop on errors ---------- */
if (errors.length) {
  console.error('\nFound problems. products.js was NOT changed.\n')
  errors.forEach((e) => console.error('  x ' + e))
  console.error(`\nFix the ${errors.length} problem(s) in the Excel file and run the command again.\n`)
  process.exit(1)
}

/* ---------- write products.js ---------- */
const header = `// AUTO-GENERATED from tools/products.xlsx by tools/build-products.mjs
// Do not edit by hand. Change the Excel file and run:  node tools/build-products.mjs
// (Hand-editing is fine if you stop using the Excel file.)

`
writeFileSync(OUTPUT, `${header}export const products = ${JSON.stringify(products, null, 2)}\n`)

/* ---------- report ---------- */
const imageFiles = existsSync(IMAGES_DIR) ? readdirSync(IMAGES_DIR) : []
console.log(`\nDone. ${products.length} product(s) written to src/data/products.js\n`)
const missing = []
for (const p of products) {
  const found = imageFiles.filter((f) => new RegExp(`^${p.slug}-\\d+\\.(webp|jpe?g|png)$`, 'i').test(f))
  if (found.length === 0) missing.push(p.slug)
  console.log(`  ${found.length ? 'OK     ' : 'NO IMG '} ${p.name}  ->  ${found.length ? found.join(', ') : `${p.slug}-1.webp`}`)
}
if (missing.length) {
  console.log(`\n${missing.length} product(s) have no image yet. Add files to src/assets/products/ with the names shown above.`)
  console.log('(A placeholder image is shown on the site until then.)')
}
if (warnings.length) {
  console.log('\nWarnings:')
  warnings.forEach((w) => console.log('  ! ' + w))
}
console.log('')
