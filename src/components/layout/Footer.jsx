import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'
import logo from '../../assets/logos/divyam-logo.webp'
import adpsLogo from '../../assets/logos/adps-logo.webp'
import { navLinks } from '../../data/site'
import { categories } from '../../data/categories'
import { company } from '../../data/company'

const linkCls = 'text-[15px] text-ivory/75 transition-colors hover:text-gold-light'

export default function Footer() {
  const hasContact = company.address || company.phone || company.email
  return (
    <footer className="bg-forest-deep text-ivory">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1.2fr_1.1fr] lg:py-20">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-xl bg-white px-3 py-2"><img src={logo} alt="Divyam Enterprises" className="h-12 w-auto object-contain" /></span>
            <span className="rounded-xl bg-white px-3 py-2"><img src={adpsLogo} alt="ADPS Packaging Co." className="h-12 w-auto object-contain" /></span>
          </div>
          <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-ivory/70">
            Wholesale disposable products, food packaging and hospitality supplies. Paper cups and glasses manufactured by ADPS Packaging Co.
          </p>
        </div>

        <nav aria-label="Footer">
          <h3 className="font-serif text-lg text-gold-light">Navigate</h3>
          <ul className="mt-4 space-y-3">
            {navLinks.map((l) => <li key={l.label}><Link to={l.to} className={linkCls}>{l.label}</Link></li>)}
          </ul>
        </nav>

        <nav aria-label="Product categories">
          <h3 className="font-serif text-lg text-gold-light">Products</h3>
          <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {categories.map((c) => <li key={c.slug}><Link to={`/products#${c.slug}`} className={linkCls}>{c.name}</Link></li>)}
          </ul>
        </nav>

        <div>
          <h3 className="font-serif text-lg text-gold-light">Contact</h3>
          {hasContact ? (
            <ul className="mt-4 space-y-4 text-[15px] text-ivory/75">
              {company.address && <li className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-gold" />{company.address}</li>}
              {company.phone && <li className="flex gap-3"><Phone size={18} className="mt-0.5 shrink-0 text-gold" /><a href={`tel:${company.phone.replace(/\s/g, '')}`} className="hover:text-gold-light">{company.phone}</a></li>}
              {company.email && <li className="flex gap-3"><Mail size={18} className="mt-0.5 shrink-0 text-gold" /><a href={`mailto:${company.email}`} className="break-all hover:text-gold-light">{company.email}</a></li>}
            </ul>
          ) : (
            <p className="mt-4 text-[15px] leading-relaxed text-ivory/70">
              Visit our <Link to="/contact" className="underline decoration-gold underline-offset-4 hover:text-gold-light">contact page</Link> to enquire about your requirements.
            </p>
          )}
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <p className="container-x py-6 text-center text-sm text-ivory/55">© {new Date().getFullYear()} Divyam Enterprises. All rights reserved.</p>
      </div>
    </footer>
  )
}
