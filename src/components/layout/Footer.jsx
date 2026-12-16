// import { Link } from 'react-router-dom'
// import { ArrowUp, Clock, ExternalLink, Factory, MapPin, MessageCircle, Navigation, Phone, Mail, Store } from 'lucide-react'
// import logo from '../../assets/logos/divyam-logo.webp'
// import adpsLogo from '../../assets/logos/adps-logo.webp'
// import footerBg from '../../assets/backgrounds/footer-bg.webp'
// import { categories, categoryGroups } from '../../data/categories'

// /* ---------- Easy settings: edit details here ---------- */
// const INFO = {
//   shopAddress: 'Mahatma Fule Building, opposite Post Office & Vikas Frozen, Cotton Market, Empress City, Nagpur, Maharashtra 440018',
//   factoryAddress: '468, Salodkar Layout, Isapur, Post-Pipla, Taluka Saoner, District Nagpur – 441113',
//   phoneDisplay: '+91 95525 36394',
//   phoneDial: '+919552536394',
//   whatsapp: '919552536394', // country code + number, no + or spaces
//   email: 'amolsalodkar@gmail.com',
//   hours: 'Open 24/7',
//   lat: 21.1461271,
//   lng: 79.0907612,
// }

// // MosanTech credit: baad mein link dalna ho to sirf href mein URL daal dena
// const DEVELOPER = { name: 'MosanTech', href: '' }

// const SOCIALS = [
//   { label: 'IndiaMART', href: 'https://www.indiamart.com/divyam-enterprises-delhi/testimonial.html' },
//   { label: 'Justdial', href: 'https://www.justdial.com/Nagpur/Divyam-Enterprises-OLD-BUILDING-COTTON-MARKET-Cotton-Market/0712PX712-X712-170829230040-M5C5_BZDET' },
// ]

// const ROUTES = {
//   home: '/',
//   products: '/products',
//   customize: '/contact', // Customize your order page
//   wishlist: '/wishlist',
// }

// const MAP_EMBED = `https://www.google.com/maps?q=${INFO.lat},${INFO.lng}&z=16&output=embed`
// const MAP_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${INFO.lat},${INFO.lng}`
// const WA_LINK = `https://wa.me/${INFO.whatsapp}?text=${encodeURIComponent('Hello Divyam Enterprises, I want to enquire about packaging products.')}`

// const linkCls =
//   'inline-block py-0.5 text-[15px] text-black transition-colors hover:text-black focus-visible:text-black focus-visible:outline-none focus-visible:underline underline-offset-4'
// const headCls = 'font-serif text-lg text-[#800000]'
// const labelCls = 'block text-xs font-medium uppercase tracking-wider text-[#800000]'

// export default function Footer() {
//   return (
//     <footer className="relative isolate overflow-hidden border-t border-sand bg-cream pb-20 lg:pb-0">
//       {/* Pattern background + soft overlay so text stays readable */}
//       <div
//         aria-hidden="true"
//         className="absolute inset-0 -z-20"
//         style={{ backgroundImage: `url(${footerBg})`, backgroundSize: '400px', backgroundRepeat: 'repeat' }}
//       />
//       <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ivory/65" />

//       <div className="container-x pt-12 sm:pt-14 lg:pt-16">
//         {/* Main columns */}
//         <div className="grid gap-10 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-[1.05fr_0.6fr_1.1fr_1.5fr] lg:gap-x-12">
//           {/* Brand */}
//           <div>
//             <div className="flex flex-wrap items-center gap-3">
//               <span className="rounded-xl bg-white px-3 py-2 shadow-soft">
//                 <img src={logo} alt="Divyam Enterprises" className="h-10 w-auto object-contain" />
//               </span>
//               <span className="rounded-xl bg-white px-3 py-2.5 shadow-soft">
//                 <img src={adpsLogo} alt="ADPS Packaging Co." className="h-7 w-auto object-contain" />
//               </span>
//             </div>
//             <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-black">
//               Wholesale disposable products, food packaging and hospitality supplies. Paper cups and glasses manufactured by ADPS Packaging Co.
//             </p>
//             <div className="mt-5">
//               <p className={`${labelCls} mb-3`}>Find us on</p>
//               <ul className="flex flex-wrap gap-2">
//                 {SOCIALS.map((s) => (
//                   <li key={s.label}>
//                     <a
//                       href={s.href}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-ivory px-4 py-2 text-sm text-black transition-colors hover:border-sand hover:bg-cream hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
//                     >
//                       {s.label}
//                       <ExternalLink size={13} aria-hidden="true" />
//                       <span className="sr-only">(opens in a new tab)</span>
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>

//           {/* Quick links */}
//           <nav aria-label="Quick links">
//             <h3 className={headCls}>Quick links</h3>
//             <ul className="mt-3 space-y-1.5">
//               <li><Link to={ROUTES.home} className={linkCls}>Home</Link></li>
//               <li><Link to={ROUTES.products} className={linkCls}>All products</Link></li>
//               <li><Link to={ROUTES.customize} className={linkCls}>Customize your order</Link></li>
//               <li><Link to={ROUTES.wishlist} className={linkCls}>Liked products</Link></li>
//             </ul>
//           </nav>

//           {/* Products by group (2x2 on phones, stacked on larger screens) */}
//           <nav aria-label="Product categories">
//             <h3 className={headCls}>Products</h3>
//             <div className="mt-3 grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-1">
//               {categoryGroups.map((group) => (
//                 <div key={group}>
//                   <p className="mb-1.5 text-xs font-medium uppercase tracking-wider text-[#800000]">{group}</p>
//                   <ul className="space-y-1">
//                     {categories.filter((c) => c.group === group).map((c) => (
//                       <li key={c.slug}>
//                         <Link to={`${ROUTES.products}#${c.slug}`} className={`${linkCls} text-sm sm:text-[15px]`}>{c.name}</Link>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               ))}
//             </div>
//           </nav>

//           {/* Contact + small map */}
//           <div className="sm:col-span-2 lg:col-span-1">
//             <h3 className={headCls}>Contact</h3>
//             <ul className="mt-3 space-y-4 text-[15px] text-black">
//               <li className="flex gap-3">
//                 <Store size={18} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
//                 <span>
//                   <span className={labelCls}>Shop</span>
//                   {INFO.shopAddress}
//                 </span>
//               </li>
//               <li className="flex gap-3">
//                 <Factory size={18} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
//                 <span>
//                   <span className={labelCls}>Manufacturing unit, ADPS Packaging Co.</span>
//                   {INFO.factoryAddress}
//                 </span>
//               </li>
//               <li className="flex gap-3">
//                 <Phone size={18} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
//                 <a href={`tel:${INFO.phoneDial}`} className="py-0.5 hover:text-black">{INFO.phoneDisplay}</a>
//               </li>
//               <li className="flex gap-3">
//                 <MessageCircle size={18} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
//                 <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="py-0.5 hover:text-black">
//                   Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
//                 </a>
//               </li>
//               <li className="flex gap-3">
//                 <Mail size={18} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
//                 <a href={`mailto:${INFO.email}`} className="break-all py-0.5 hover:text-black">{INFO.email}</a>
//               </li>
//               <li className="flex gap-3">
//                 <Clock size={18} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
//                 <span>{INFO.hours}</span>
//               </li>
//             </ul>

//             <div className="mt-5 overflow-hidden rounded-xl border border-sand bg-ivory shadow-soft">
//               <iframe
//                 title="Divyam Enterprises shop location on Google Maps"
//                 src={MAP_EMBED}
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//                 allowFullScreen
//                 className="block h-40 w-full border-0 sm:h-44"
//               />
//               <a
//                 href={MAP_DIRECTIONS}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex items-center justify-center gap-2 border-t border-sand bg-ivory px-4 py-2.5 text-sm font-medium text-black transition-colors hover:bg-cream hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-black"
//               >
//                 <Navigation size={15} aria-hidden="true" /> Get directions
//                 <span className="sr-only">(opens in a new tab)</span>
//               </a>
//             </div>
//           </div>
//         </div>

//         {/* Bottom bar: compact */}
//         <div className="mt-10 flex flex-col items-center gap-2 border-t border-sand/80 py-4 text-center text-xs text-black sm:flex-row sm:justify-between sm:text-left sm:text-[13px]">
//           <p>© {new Date().getFullYear()} Divyam Enterprises. All rights reserved.</p>
//           <p>
//             Designed and developed by{' '}
//             {DEVELOPER.href ? (
//               <a
//                 href={DEVELOPER.href}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="font-medium text-black underline-offset-4 hover:underline"
//               >
//                 {DEVELOPER.name}
//               </a>
//             ) : (
//               <span className="font-medium text-black">{DEVELOPER.name}</span>
//             )}
//           </p>
//           <button
//             type="button"
//             onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
//             aria-label="Back to top"
//             className="inline-flex items-center gap-1.5 rounded-full border border-sand px-3 py-1.5 text-black transition-colors hover:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-black"
//           >
//             Back to top <ArrowUp size={13} aria-hidden="true" />
//           </button>
//         </div>
//       </div>
//     </footer>
//   )
// }
import { Link } from 'react-router-dom'
import { ArrowUp, Clock, ExternalLink, Factory, MapPin, MessageCircle, Navigation, Phone, Mail, Store } from 'lucide-react'
import logo from '../../assets/logos/divyam-logo.webp'
import adpsLogo from '../../assets/logos/adps-logo.webp'
import footerBg from '../../assets/Backgrounds/footer-bg.webp'
import { categories, categoryGroups } from '../../data/categories'

/* ---------- Easy settings: edit details here ---------- */
const INFO = {
  shopAddress: 'Mahatma Fule Building, opposite Post Office & Vikas Frozen, Cotton Market, Empress City, Nagpur, Maharashtra 440018',
  factoryAddress: '468, Salodkar Layout, Isapur, Post-Pipla, Taluka Saoner, District Nagpur – 441113',
  phoneDisplay: '+91 95525 36394',
  phoneDial: '+919552536394',
  whatsapp: '919552536394', // country code + number, no + or spaces
  email: 'amolsalodkar@gmail.com',
  hours: 'Open 24/7',
  lat: 21.1461271,
  lng: 79.0907612,
}

// MosanTech credit: baad mein link dalna ho to sirf href mein URL daal dena
const DEVELOPER = { name: 'MosanTech', href: '' }

const SOCIALS = [
  { label: 'IndiaMART', href: 'https://www.indiamart.com/divyam-enterprises-delhi/testimonial.html' },
  { label: 'Justdial', href: 'https://www.justdial.com/Nagpur/Divyam-Enterprises-OLD-BUILDING-COTTON-MARKET-Cotton-Market/0712PX712-X712-170829230040-M5C5_BZDET' },
]

const ROUTES = {
  home: '/',
  products: '/products',
  customize: '/contact', // Customize your order page
  wishlist: '/wishlist',
}

const MAP_EMBED = `https://www.google.com/maps?q=${INFO.lat},${INFO.lng}&z=16&output=embed`
const MAP_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${INFO.lat},${INFO.lng}`
const WA_LINK = `https://wa.me/${INFO.whatsapp}?text=${encodeURIComponent('Hello Divyam Enterprises, I want to enquire about packaging products.')}`

const linkCls =
  'inline-block py-0.5 text-[15px] text-bark/80 transition-colors hover:text-forest focus-visible:text-forest focus-visible:outline-none focus-visible:underline underline-offset-4'
const headCls = 'font-serif text-lg text-forest'
const labelCls = 'block text-xs font-medium uppercase tracking-wider text-bark-soft'

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-sand bg-cream">
      {/* Pattern background + soft overlay so text stays readable */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
        style={{ backgroundImage: `url(${footerBg})`, backgroundSize: '400px', backgroundRepeat: 'repeat' }}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ivory/65" />

      <div className="container-x pt-12 sm:pt-14 lg:pt-16">
        {/* Main columns */}
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-[1.05fr_0.6fr_1.1fr_1.5fr] lg:gap-x-12">
          {/* Brand */}
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-xl bg-white px-3 py-2 shadow-soft">
                <img src={logo} alt="Divyam Enterprises" className="h-10 w-auto object-contain" />
              </span>
              <span className="rounded-xl bg-white px-3 py-2.5 shadow-soft">
                <img src={adpsLogo} alt="ADPS Packaging Co." className="h-7 w-auto object-contain" />
              </span>
            </div>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-bark/75">
              Wholesale disposable products, food packaging and hospitality supplies. Paper cups and glasses manufactured by ADPS Packaging Co.
            </p>
            <div className="mt-5">
              <p className={`${labelCls} mb-3`}>Find us on</p>
              <ul className="flex flex-wrap gap-2">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-ivory px-4 py-2 text-sm text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                    >
                      {s.label}
                      <ExternalLink size={13} aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Quick links">
            <h3 className={headCls}>Quick links</h3>
            <ul className="mt-3 space-y-1.5">
              <li><Link to={ROUTES.home} className={linkCls}>Home</Link></li>
              <li><Link to={ROUTES.products} className={linkCls}>All products</Link></li>
              <li><Link to={ROUTES.customize} className={linkCls}>Customize your order</Link></li>
              <li><Link to={ROUTES.wishlist} className={linkCls}>Liked products</Link></li>
            </ul>
          </nav>

          {/* Products by group (2x2 on phones, stacked on larger screens) */}
          <nav aria-label="Product categories">
            <h3 className={headCls}>Products</h3>
            <div className="mt-3 grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-1">
              {categoryGroups.map((group) => (
                <div key={group}>
                  <p className="mb-1.5 text-xs font-medium uppercase tracking-wider text-gold-deep">{group}</p>
                  <ul className="space-y-1">
                    {categories.filter((c) => c.group === group).map((c) => (
                      <li key={c.slug}>
                        <Link to={`${ROUTES.products}?category=${c.slug}`} className={`${linkCls} text-sm sm:text-[15px]`}>{c.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>

          {/* Contact + small map */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className={headCls}>Contact</h3>
            <ul className="mt-3 space-y-4 text-[15px] text-bark/80">
              <li className="flex gap-3">
                <Store size={18} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                <span>
                  <span className={labelCls}>Shop</span>
                  {INFO.shopAddress}
                </span>
              </li>
              <li className="flex gap-3">
                <Factory size={18} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                <span>
                  <span className={labelCls}>Manufacturing unit, ADPS Packaging Co.</span>
                  {INFO.factoryAddress}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                <a href={`tel:${INFO.phoneDial}`} className="py-0.5 hover:text-forest">{INFO.phoneDisplay}</a>
              </li>
              <li className="flex gap-3">
                <MessageCircle size={18} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="py-0.5 hover:text-forest">
                  Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                <a href={`mailto:${INFO.email}`} className="break-all py-0.5 hover:text-forest">{INFO.email}</a>
              </li>
              <li className="flex gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                <span>{INFO.hours}</span>
              </li>
            </ul>

            <div className="mt-5 overflow-hidden rounded-xl border border-sand bg-ivory shadow-soft">
              <iframe
                title="Divyam Enterprises shop location on Google Maps"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-40 w-full border-0 sm:h-44"
              />
              <a
                href={MAP_DIRECTIONS}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border-t border-sand bg-ivory px-4 py-2.5 text-sm font-medium text-forest transition-colors hover:bg-forest hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-forest"
              >
                <Navigation size={15} aria-hidden="true" /> Get directions
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar: compact */}
        <div className="mt-10 flex flex-col items-center gap-2 border-t border-sand/80 py-4 text-center text-xs text-bark/70 sm:flex-row sm:justify-between sm:text-left sm:text-[13px]">
          <p>© {new Date().getFullYear()} Divyam Enterprises. All rights reserved.</p>
          <p>
            Designed and developed by{' '}
            {DEVELOPER.href ? (
              <a
                href={DEVELOPER.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-forest underline-offset-4 hover:underline"
              >
                {DEVELOPER.name}
              </a>
            ) : (
              <span className="font-medium text-forest">{DEVELOPER.name}</span>
            )}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-full border border-sand px-3 py-1.5 text-forest transition-colors hover:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-forest"
          >
            Back to top <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
