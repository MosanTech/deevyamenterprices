// import { useEffect, useRef, useState } from 'react'
// import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
// import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
// import { ChevronDown, Heart, Menu, Search, X } from 'lucide-react'
// import divyamLogo from '../../assets/logos/divyam-logo.webp'
// import adpsLogo from '../../assets/logos/adps-logo.webp'
// import { categories, categoryGroups } from '../../data/categories'
// import { useWishlist } from '../../lib/wishlist'
// import { ease } from '../../lib/motion'

// /* ---------- Easy settings: change routes / text here ---------- */
// const ROUTES = {
//   home: '/',
//   about: '/about',
//   products: '/products',
//   enquiry: '/contact', // Customize Order page route
//   wishlist: '/wishlist', // Like / wishlist page route (page banana baaki hai)
// }

// const ANNOUNCEMENTS = [
//   'Wholesale packaging for hotels, cafes and restaurants',
//   'Bulk orders open: send an enquiry for the best rate',
//   'Divyam Enterprises x ADPS Packaging Co',
// ]

// /* ---------- Announcement bar (scrolls away with the page) ---------- */
// function AnnouncementBar() {
//   const reduce = useReducedMotion()
//   const row = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS]
//   return (
//     <div className="overflow-hidden bg-[#174638] text-ivory" role="region" aria-label="Announcements">
//       <div className="flex h-9 items-center">
//         {reduce ? (
//           <p className="container-x w-full truncate text-center text-[13px] font-medium">{ANNOUNCEMENTS[0]}</p>
//         ) : (
//           <motion.div
//             className="flex shrink-0 whitespace-nowrap"
//             animate={{ x: ['0%', '-50%'] }}
//             transition={{ duration: 38, ease: 'linear', repeat: Infinity }}
//           >
//             {row.map((text, i) => (
//               <span key={i} className="flex items-center text-[13px] font-medium">
//                 <span className="px-10">{text}</span>
//                 <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold" />
//               </span>
//             ))}
//           </motion.div>
//         )}
//       </div>
//     </div>
//   )
// }

// /* ---------- Both logos together ---------- */
// function Logos({ compact = false }) {
//   const h = compact ? 'h-8 sm:h-10' : 'h-11 xl:h-14'
//   const adpsHeight = compact ? 'h-6 sm:h-7' : 'h-8 xl:h-10'
//   return (
//     <Link to={ROUTES.home} aria-label="Divyam Enterprises and ADPS Packaging Co, home" className="flex shrink-0 items-center gap-3">
//       <img
//         src={divyamLogo}
//         alt="Divyam Enterprises, Total Solution of Hospitality Industry"
//         className={`${h} w-auto object-contain mix-blend-multiply transition-all duration-500`}
//       />
//       <span aria-hidden="true" className="h-8 w-px bg-sand" />
//       <img
//         src={adpsLogo}
//         alt="ADPS Packaging Co"
//         className={`${adpsHeight} w-auto object-contain transition-all duration-500`}
//       />
//     </Link>
//   )
// }

// /* ---------- Search ---------- */
// function SearchBar({ className = '', autoFocus = false, onDone }) {
//   const [q, setQ] = useState('')
//   const navigate = useNavigate()

//   const submit = (e) => {
//     e.preventDefault()
//     const term = q.trim()
//     if (!term) return
//     navigate(`${ROUTES.products}?q=${encodeURIComponent(term)}`)
//     setQ('')
//     onDone?.()
//   }

//   return (
//     <form onSubmit={submit} role="search" className={`relative ${className}`}>
//       <label htmlFor="site-search" className="sr-only">Search products</label>
//       <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-bark-soft" aria-hidden="true" />
//       <input
//         id="site-search"
//         type="search"
//         value={q}
//         onChange={(e) => setQ(e.target.value)}
//         autoFocus={autoFocus}
//         placeholder="Search paper cups, bags, containers..."
//         className="h-11 w-full rounded-full border border-sand bg-cream pl-11 pr-24 text-sm text-bark outline-none transition focus:border-[#174638] focus:bg-ivory focus:ring-2 focus:ring-[#174638]/15"
//       />
//       <button
//         type="submit"
//         className="absolute right-1.5 top-1/2 h-8 -translate-y-1/2 rounded-full bg-[#174638] px-4 text-xs font-medium text-ivory transition-colors hover:bg-[#12382E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174638]"
//       >
//         Search
//       </button>
//     </form>
//   )
// }

// /* ---------- Like (wishlist) button ---------- */
// function LikeButton({ className = '' }) {
//   const { count } = useWishlist()
//   return (
//     <Link
//       to={ROUTES.wishlist}
//       aria-label={count ? `Liked products, ${count} saved` : 'Liked products'}
//       className={`relative flex h-11 w-11 items-center justify-center rounded-full text-[#174638] transition-colors hover:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#174638] ${className}`}
//     >
//       <Heart size={22} strokeWidth={1.8} className={count ? 'fill-gold/30' : ''} />
//       <AnimatePresence>
//         {count > 0 && (
//           <motion.span
//             key={count}
//             initial={{ scale: 0.4, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             exit={{ scale: 0.4, opacity: 0 }}
//             className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold-deep px-1 text-[10px] font-semibold leading-none text-ivory"
//           >
//             {count > 99 ? '99+' : count}
//           </motion.span>
//         )}
//       </AnimatePresence>
//     </Link>
//   )
// }

// /* ---------- One category dropdown (desktop) ---------- */
// function CategoryDropdown({ group, open, onOpen, onClose, onToggle, align }) {
//   const items = categories.filter((c) => c.group === group)
//   const panelId = `menu-${group.replace(/\W+/g, '-').toLowerCase()}`

//   return (
//     <div className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
//       <button
//         type="button"
//         onClick={onToggle}
//         aria-haspopup="true"
//         aria-expanded={open}
//         aria-controls={panelId}
//         className={`group relative inline-flex items-center gap-1 py-3 text-[15px] font-medium transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174638] ${
//           open ? 'text-[#174638]' : 'text-bark hover:text-[#174638]'
//         }`}
//       >
//         {group}
//         <ChevronDown size={15} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
//         <span
//           aria-hidden="true"
//           className={`absolute inset-x-0 bottom-1.5 h-px origin-left bg-[#174638] transition-transform duration-300 ${open ? 'scale-x-100' : 'scale-x-0'}`}
//         />
//       </button>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             id={panelId}
//             initial={{ opacity: 0, y: 8 }}
//             animate={{ opacity: 1, y: 0, transition: { duration: 0.22, ease } }}
//             exit={{ opacity: 0, y: 6, transition: { duration: 0.14 } }}
//             className={`absolute top-full z-50 w-[19rem] pt-0.5 ${align === 'right' ? 'right-0' : 'left-0'}`}
//           >
//             <div className="rounded-2xl border border-sand/80 bg-ivory p-3 shadow-lift">
//               <ul>
//                 {items.map((c) => (
//                   <li key={c.slug}>
//                     <Link
//                       to={`${ROUTES.products}#${c.slug}`}
//                       onClick={onClose}
//                       className="group/item flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-cream focus-visible:bg-cream focus-visible:outline-none"
//                     >
//                       <img src={c.image} alt="" loading="lazy" className="h-11 w-11 shrink-0 rounded-lg object-cover" />
//                       <span className="text-sm leading-snug text-bark transition-colors group-hover/item:text-[#174638]">{c.name}</span>
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//               <div className="mt-2 border-t border-sand px-2 pt-3">
//                 <Link
//                   to={ROUTES.products}
//                   onClick={onClose}
//                   className="text-sm font-medium text-[#174638] underline-offset-4 hover:underline"
//                 >
//                   View all products
//                 </Link>
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   )
// }

// /* ---------- Mobile drawer ---------- */
// function MobileDrawer({ open, onClose }) {
//   const [openGroup, setOpenGroup] = useState(null)
//   const { count } = useWishlist()

//   const rowCls = ({ isActive }) =>
//     `block rounded-lg px-3 py-3 font-serif text-lg ${isActive ? 'bg-cream text-[#174638]' : 'text-[#174638]'}`

//   return (
//     <AnimatePresence>
//       {open && (
//         <>
//           <motion.button
//             type="button"
//             aria-label="Close menu"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={onClose}
//             className="fixed inset-0 z-[60] bg-bark/50 lg:hidden"
//           />
//           <motion.aside
//             role="dialog"
//             aria-modal="true"
//             aria-label="Menu"
//             initial={{ x: '-100%' }}
//             animate={{ x: 0, transition: { duration: 0.35, ease } }}
//             exit={{ x: '-100%', transition: { duration: 0.25 } }}
//             className="fixed inset-y-0 left-0 z-[70] flex w-[88%] max-w-sm flex-col bg-ivory shadow-lift lg:hidden"
//           >
//             <div className="flex items-center justify-between border-b border-sand px-4 py-3">
//               <Logos compact />
//               <button
//                 type="button"
//                 onClick={onClose}
//                 aria-label="Close menu"
//                 className="flex h-10 w-10 items-center justify-center rounded-full border border-sand text-[#174638]"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <div className="flex-1 overflow-y-auto px-4 py-4">
//               <SearchBar onDone={onClose} />

//               <ul className="mt-4 space-y-1">
//                 <li>
//                   <NavLink to={ROUTES.home} end onClick={onClose} className={rowCls}>Home</NavLink>
//                 </li>
//                 <li>
//                   <NavLink to={ROUTES.about} onClick={onClose} className={rowCls}>About Us</NavLink>
//                 </li>

//                 {categoryGroups.map((group) => {
//                   const isOpen = openGroup === group
//                   return (
//                     <li key={group}>
//                       <button
//                         type="button"
//                         onClick={() => setOpenGroup(isOpen ? null : group)}
//                         aria-expanded={isOpen}
//                         className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left font-serif text-lg text-[#174638]"
//                       >
//                         {group}
//                         <ChevronDown size={20} className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
//                       </button>
//                       <AnimatePresence initial={false}>
//                         {isOpen && (
//                           <motion.div
//                             initial={{ height: 0, opacity: 0 }}
//                             animate={{ height: 'auto', opacity: 1, transition: { duration: 0.28, ease } }}
//                             exit={{ height: 0, opacity: 0, transition: { duration: 0.18 } }}
//                             className="overflow-hidden"
//                           >
//                             <div className="space-y-0.5 pb-2 pl-3">
//                               {categories.filter((c) => c.group === group).map((c) => (
//                                 <Link
//                                   key={c.slug}
//                                   to={`${ROUTES.products}#${c.slug}`}
//                                   onClick={onClose}
//                                   className="flex items-center gap-3 rounded-lg p-1.5 active:bg-cream"
//                                 >
//                                   <img src={c.image} alt="" className="h-10 w-10 rounded-md object-cover" />
//                                   <span className="text-[15px] text-bark">{c.name}</span>
//                                 </Link>
//                               ))}
//                             </div>
//                           </motion.div>
//                         )}
//                       </AnimatePresence>
//                     </li>
//                   )
//                 })}

//                 <li>
//                   <NavLink to={ROUTES.enquiry} onClick={onClose} className={rowCls}>Customize Order</NavLink>
//                 </li>
//                 <li>
//                   <NavLink to={ROUTES.wishlist} onClick={onClose} className={rowCls}>
//                     <span className="flex items-center justify-between">
//                       Liked products
//                       {count > 0 && (
//                         <span className="rounded-full bg-gold-deep px-2 py-0.5 font-sans text-xs font-semibold text-ivory">{count}</span>
//                       )}
//                     </span>
//                   </NavLink>
//                 </li>
//               </ul>
//             </div>

//             <div className="border-t border-sand p-4">
//               <Link
//                 to={ROUTES.enquiry}
//                 onClick={onClose}
//                 className="block rounded-full bg-[#174638] px-6 py-3.5 text-center text-sm font-medium text-ivory transition-colors hover:bg-[#12382E]"
//               >
//                 Customize your order
//               </Link>
//             </div>
//           </motion.aside>
//         </>
//       )}
//     </AnimatePresence>
//   )
// }

// /* ---------- Navbar ---------- */
// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false)
//   const [active, setActive] = useState(null) // which category dropdown is open
//   const [mobileOpen, setMobileOpen] = useState(false)
//   const [mobileSearch, setMobileSearch] = useState(false)
//   const closeTimer = useRef(null)
//   const { pathname } = useLocation()

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 12)
//     onScroll()
//     window.addEventListener('scroll', onScroll, { passive: true })
//     return () => window.removeEventListener('scroll', onScroll)
//   }, [])

//   // close everything on page change
//   useEffect(() => {
//     setActive(null)
//     setMobileOpen(false)
//     setMobileSearch(false)
//   }, [pathname])

//   // lock body scroll when drawer is open + Escape key
//   useEffect(() => {
//     document.body.style.overflow = mobileOpen ? 'hidden' : ''
//     const onKey = (e) => {
//       if (e.key === 'Escape') {
//         setActive(null)
//         setMobileOpen(false)
//         setMobileSearch(false)
//       }
//     }
//     window.addEventListener('keydown', onKey)
//     return () => {
//       window.removeEventListener('keydown', onKey)
//       document.body.style.overflow = ''
//     }
//   }, [mobileOpen])

//   // close dropdown when clicking outside (touch laptops / tablets)
//   useEffect(() => {
//     if (!active) return
//     const onDown = (e) => {
//       if (!e.target.closest('[data-category-nav]')) setActive(null)
//     }
//     document.addEventListener('pointerdown', onDown)
//     return () => document.removeEventListener('pointerdown', onDown)
//   }, [active])

//   const open = (group) => {
//     clearTimeout(closeTimer.current)
//     setActive(group)
//   }
//   const close = () => {
//     clearTimeout(closeTimer.current)
//     closeTimer.current = setTimeout(() => setActive(null), 140)
//   }

//   const linkCls = ({ isActive }) =>
//     `relative py-3 text-[15px] font-medium transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:bg-[#174638] after:transition-transform after:duration-300 ${
//       isActive ? 'text-[#174638] after:scale-x-100' : 'text-bark hover:text-[#174638] after:scale-x-0 hover:after:scale-x-100'
//     }`

//   return (
//     <>
//       <AnnouncementBar />

//       <header className={`sticky top-0 z-50 w-full bg-ivory transition-shadow duration-300 ${scrolled ? 'shadow-soft' : ''}`}>
//         {/* Main row */}
//         <div className={`container-x flex items-center gap-4 transition-all duration-500 lg:gap-8 ${scrolled ? 'h-16' : 'h-[4.5rem] lg:h-20'}`}>
//           {/* Mobile: menu button */}
//           <button
//             type="button"
//             onClick={() => setMobileOpen(true)}
//             aria-label="Open menu"
//             aria-expanded={mobileOpen}
//             className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-[#174638] transition-colors hover:bg-cream lg:hidden"
//           >
//             <Menu size={24} />
//           </button>

//           {/* Logos: centered on mobile, left on desktop */}
//           <div className="mx-auto lg:mx-0">
//             <Logos compact={scrolled} />
//           </div>

//           {/* Desktop search */}
//           <SearchBar className="hidden max-w-2xl flex-1 lg:block" />

//           {/* Right actions */}
//           <div className="flex items-center gap-1 lg:ml-0">
//             <button
//               type="button"
//               onClick={() => setMobileSearch((v) => !v)}
//               aria-label={mobileSearch ? 'Close search' : 'Open search'}
//               aria-expanded={mobileSearch}
//               className="flex h-11 w-11 items-center justify-center rounded-full text-[#174638] transition-colors hover:bg-cream lg:hidden"
//             >
//               {mobileSearch ? <X size={22} /> : <Search size={22} strokeWidth={1.8} />}
//             </button>
//             <LikeButton />
//             <Link
//               to={ROUTES.enquiry}
//               className="ml-2 hidden rounded-full bg-[#174638] px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-[#12382E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174638] xl:inline-block"
//             >
//               Order Enquiry
//             </Link>
//           </div>
//         </div>

//         {/* Mobile search row */}
//         <AnimatePresence initial={false}>
//           {mobileSearch && (
//             <motion.div
//               initial={{ height: 0, opacity: 0 }}
//               animate={{ height: 'auto', opacity: 1, transition: { duration: 0.25, ease } }}
//               exit={{ height: 0, opacity: 0, transition: { duration: 0.18 } }}
//               className="overflow-hidden lg:hidden"
//             >
//               <div className="container-x pb-3">
//                 <SearchBar autoFocus onDone={() => setMobileSearch(false)} />
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* Category row (desktop) */}
//         <nav className="hidden border-t border-sand/70 lg:block" aria-label="Primary" data-category-nav>
//           <div className="container-x flex items-center justify-center gap-8 xl:gap-11">
//             <NavLink to={ROUTES.home} end className={linkCls}>Home</NavLink>
//             <NavLink to={ROUTES.about} className={linkCls}>About Us</NavLink>

//             {categoryGroups.map((group, i) => (
//               <CategoryDropdown
//                 key={group}
//                 group={group}
//                 open={active === group}
//                 onOpen={() => open(group)}
//                 onClose={close}
//                 onToggle={() => setActive(active === group ? null : group)}
//                 align={i >= categoryGroups.length - 1 ? 'right' : 'left'}
//               />
//             ))}

//             <NavLink to={ROUTES.enquiry} className={linkCls}>Customize Order</NavLink>
//           </div>
//         </nav>

//         <div className="border-b border-sand/70 lg:hidden" aria-hidden="true" />
//       </header>

//       <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
//     </>
//   )
// }












 
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, Heart, Menu, Search, X } from 'lucide-react'
import divyamLogo from '../../assets/logos/divyam-logo.webp'
import adpsLogo from '../../assets/logos/adps-logo.webp'
import { categories, categoryGroups } from '../../data/categories'
import { useWishlist } from '../../lib/wishlist'
import LiquidHeart from '../wishlist/LiquidHeart'
import MagneticButton from '../common/MagneticButton'
import { ease } from '../../lib/motion'

/* ---------- Easy settings: change routes / text here ---------- */
const ROUTES = {
  home: '/',
  about: '/about',
  products: '/products',
  customize: '/contact', // Customize your order page route (abhi contact page)
  wishlist: '/wishlist', // Like / wishlist page route (page banana baaki hai)
}

const ANNOUNCEMENTS = [
  'Wholesale packaging for hotels, cafes and restaurants',
  'Bulk orders open: send an enquiry for the best rate',
  'Divyam Enterprises x ADPS Packaging Co',
]

/* ---------- Announcement bar (scrolls away with the page) ---------- */
function AnnouncementBar() {
  const reduce = useReducedMotion()
  const row = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS]
  return (
    <div className="overflow-hidden bg-[#174638] text-ivory" role="region" aria-label="Announcements">
      <div className="flex h-9 items-center">
        {reduce ? (
          <p className="container-x w-full truncate text-center text-[13px] font-medium">{ANNOUNCEMENTS[0]}</p>
        ) : (
          <motion.div
            className="flex shrink-0 whitespace-nowrap"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 38, ease: 'linear', repeat: Infinity }}
          >
            {row.map((text, i) => (
              <span key={i} className="flex items-center text-[13px] font-medium">
                <span className="px-5">{text}</span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold" />
              </span>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  )
}

/* ---------- Both logos together ---------- */
function Logos({ compact = false }) {
  const h = compact ? 'h-8 sm:h-10' : 'h-11 xl:h-14'
  return (
    <Link to={ROUTES.home} aria-label="Divyam Enterprises and ADPS Packaging Co, home" className="flex shrink-0 items-center gap-0 sm:gap-3">
      <img
        src={divyamLogo}
        alt="Divyam Enterprises, Total Solution of Hospitality Industry"
        className={`${h} w-auto object-contain mix-blend-multiply transition-all duration-500`}
      />
      <span aria-hidden="true" className="h-8 w-px bg-sand" />
      <img
        src={adpsLogo}
        alt="ADPS Packaging Co"
        className={`${h} -ml-4 w-auto object-contain transition-all duration-500 sm:ml-0`}
      />
    </Link>
  )
}

/* ---------- Search ---------- */
function SearchBar({ className = '', autoFocus = false, onDone }) {
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    const term = q.trim()
    if (!term) return
    navigate(`${ROUTES.products}?q=${encodeURIComponent(term)}`)
    setQ('')
    onDone?.()
  }

  return (
    <form onSubmit={submit} role="search" className={`relative ${className}`}>
      <label htmlFor="site-search" className="sr-only">Search products</label>
      <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-bark-soft" aria-hidden="true" />
      <input
        id="site-search"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        autoFocus={autoFocus}
        placeholder="Search paper cups, bags, containers..."
        className="h-11 w-full rounded-full border border-sand bg-cream pl-11 pr-24 text-sm text-bark outline-none transition focus:border-[#174638] focus:bg-ivory focus:ring-2 focus:ring-[#174638]/15"
      />
      <MagneticButton
        type="submit"
        className="absolute right-1.5 top-[calc(50%-1rem)] h-8 rounded-full bg-[#174638] px-4 text-xs font-medium text-ivory transition-colors hover:bg-[#12382E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174638]"
      >
        Search
      </MagneticButton>
    </form>
  )
}

/* ---------- Like (wishlist) button ---------- */
function LikeButton({ className = '' }) {
  const { count } = useWishlist()
  return (
    <MagneticButton
      as={Link}
      to={ROUTES.wishlist}
      aria-label={count ? `Liked products, ${count} saved` : 'Liked products'}
      className={`relative flex h-11 w-11 items-center justify-center rounded-full text-[#174638] transition-colors hover:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#174638] ${className}`}
    >
      <LiquidHeart active={count > 0} size={22} />
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold-deep px-1 text-[10px] font-semibold leading-none text-ivory"
          >
            {count > 99 ? '99+' : count}
          </motion.span>
        )}
      </AnimatePresence>
    </MagneticButton>
  )
}

/* ---------- One category dropdown (desktop) ---------- */
function CategoryDropdown({ group, open, onOpen, onClose, onToggle, align }) {
  const items = categories.filter((c) => c.group === group)
  const panelId = `menu-${group.replace(/\W+/g, '-').toLowerCase()}`

  return (
    <div className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <button
        type="button"
        onClick={onToggle}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={panelId}
        className={`group relative inline-flex items-center gap-1 py-3 text-[15px] font-medium transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
          open ? 'text-[#174638]' : 'text-bark hover:text-[#174638]'
        }`}
      >
        {group}
        <ChevronDown size={15} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-1.5 h-px origin-left bg-gold transition-transform duration-300 ${open ? 'scale-x-100' : 'scale-x-0'}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.22, ease } }}
            exit={{ opacity: 0, y: 6, transition: { duration: 0.14 } }}
            className={`absolute top-full z-50 w-[19rem] pt-0.5 ${align === 'right' ? 'right-0' : 'left-0'}`}
          >
            <div className="rounded-2xl border border-sand/80 bg-white p-3 shadow-lift">
              <ul>
                {items.map((c) => (
                  <li key={c.slug}>
                    <Link
                      to={`${ROUTES.products}?category=${c.slug}`}
                      onClick={onClose}
                      className="group/item flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-cream focus-visible:bg-cream focus-visible:outline-none"
                    >
                      <img src={c.image} alt="" loading="lazy" className="h-11 w-11 shrink-0 rounded-lg object-cover" />
                      <span className="text-sm leading-snug text-bark transition-colors group-hover/item:text-[#174638]">{c.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-2 border-t border-sand px-2 pt-3">
                <Link
                  to={ROUTES.products}
                  onClick={onClose}
                  className="text-sm font-medium text-[#174638] underline-offset-4 hover:underline"
                >
                  View all products
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ---------- Mobile drawer ---------- */
function MobileDrawer({ open, onClose }) {
  const [openGroup, setOpenGroup] = useState(null)
  const { count } = useWishlist()

  const rowCls = ({ isActive }) =>
    `block rounded-lg px-3 py-3 font-serif text-lg ${isActive ? 'bg-cream text-[#174638]' : 'text-[#174638]'}`

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-bark/50 lg:hidden"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ x: '-100%' }}
            animate={{ x: 0, transition: { duration: 0.35, ease } }}
            exit={{ x: '-100%', transition: { duration: 0.25 } }}
            className="fixed inset-y-0 left-0 z-[70] flex w-[88%] max-w-sm flex-col bg-white shadow-lift lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-sand px-4 py-3">
              <Logos compact />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-sand text-[#174638]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              <SearchBar onDone={onClose} />

              <ul className="mt-4 space-y-1">
                <li>
                  <NavLink to={ROUTES.home} end onClick={onClose} className={rowCls}>Home</NavLink>
                </li>
                <li>
                  <NavLink to={ROUTES.about} onClick={onClose} className={rowCls}>About</NavLink>
                </li>

                {categoryGroups.map((group) => {
                  const isOpen = openGroup === group
                  return (
                    <li key={group}>
                      <button
                        type="button"
                        onClick={() => setOpenGroup(isOpen ? null : group)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left font-serif text-lg text-[#174638]"
                      >
                        {group}
                        <ChevronDown size={20} className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1, transition: { duration: 0.28, ease } }}
                            exit={{ height: 0, opacity: 0, transition: { duration: 0.18 } }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-0.5 pb-2 pl-3">
                              {categories.filter((c) => c.group === group).map((c) => (
                                <Link
                                  key={c.slug}
                                  to={`${ROUTES.products}?category=${c.slug}`}
                                  onClick={onClose}
                                  className="flex items-center gap-3 rounded-lg p-1.5 active:bg-cream"
                                >
                                  <img src={c.image} alt="" className="h-10 w-10 rounded-md object-cover" />
                                  <span className="text-[15px] text-bark">{c.name}</span>
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  )
                })}

                <li>
                  <NavLink to={ROUTES.wishlist} onClick={onClose} className={rowCls}>
                    <span className="flex items-center justify-between">
                      Liked products
                      {count > 0 && (
                        <span className="rounded-full bg-gold-deep px-2 py-0.5 font-sans text-xs font-semibold text-ivory">{count}</span>
                      )}
                    </span>
                  </NavLink>
                </li>
                <li>
                  <NavLink to={ROUTES.customize} onClick={onClose} className={rowCls}>Customize Order</NavLink>
                </li>
              </ul>
            </div>

            <div className="border-t border-sand p-4">
              <MagneticButton
                as={Link}
                to={ROUTES.customize}
                onClick={onClose}
                className="block rounded-full bg-[#174638] px-6 py-3.5 text-center text-sm font-medium text-ivory transition-colors hover:bg-[#12382E]"
              >
                Customize Order
              </MagneticButton>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

/* ---------- Navbar ---------- */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState(null) // which category dropdown is open
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSearch, setMobileSearch] = useState(false)
  const closeTimer = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close everything on page change
  useEffect(() => {
    setActive(null)
    setMobileOpen(false)
    setMobileSearch(false)
  }, [pathname])

  useEffect(() => {
    const openMobileMenu = () => setMobileOpen(true)
    window.addEventListener('open-mobile-menu', openMobileMenu)
    return () => window.removeEventListener('open-mobile-menu', openMobileMenu)
  }, [])

  // lock body scroll when drawer is open + Escape key
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setActive(null)
        setMobileOpen(false)
        setMobileSearch(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  // close dropdown when clicking outside (touch laptops / tablets)
  useEffect(() => {
    if (!active) return
    const onDown = (e) => {
      if (!e.target.closest('[data-category-nav]')) setActive(null)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [active])

  const open = (group) => {
    clearTimeout(closeTimer.current)
    setActive(group)
  }
  const close = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setActive(null), 140)
  }

  const linkCls = ({ isActive }) =>
    `relative py-3 text-[15px] font-medium transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300 ${
      isActive ? 'text-[#174638] after:scale-x-100' : 'text-bark hover:text-[#174638] after:scale-x-0 hover:after:scale-x-100'
    }`

  return (
    <>
      <AnnouncementBar />

      <header className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-300 ${scrolled ? 'shadow-soft' : ''}`}>
        {/* Main row */}
        <div className={`container-x flex items-center gap-4 transition-all duration-500 lg:gap-8 ${scrolled ? 'h-16' : 'h-[4.5rem] lg:h-20'}`}>
          {/* Mobile: menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-[#174638] transition-colors hover:bg-cream lg:hidden"
          >
            <Menu size={24} />
          </button>

          {/* Logos: centered on mobile, left on desktop */}
          <div className="mx-auto lg:mx-0">
            <Logos compact={scrolled} />
          </div>

          {/* Desktop search */}
          <SearchBar className="hidden max-w-2xl flex-1 lg:block" />

          {/* Right actions */}
          <div className="flex items-center gap-1 lg:ml-0">
            <button
              type="button"
              onClick={() => setMobileSearch((v) => !v)}
              aria-label={mobileSearch ? 'Close search' : 'Open search'}
              aria-expanded={mobileSearch}
              className="flex h-11 w-11 items-center justify-center rounded-full text-[#174638] transition-colors hover:bg-cream lg:hidden"
            >
              {mobileSearch ? <X size={22} /> : <Search size={22} strokeWidth={1.8} />}
            </button>
            <LikeButton />
            <MagneticButton
              as={Link}
              to={ROUTES.customize}
              className="ml-2 hidden whitespace-nowrap rounded-full bg-[#174638] px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-[#12382E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174638] xl:inline-block"
            >
              Bulk Enquiry
            </MagneticButton>
          </div>
        </div>

        {/* Mobile search row */}
        <AnimatePresence initial={false}>
          {mobileSearch && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1, transition: { duration: 0.25, ease } }}
              exit={{ height: 0, opacity: 0, transition: { duration: 0.18 } }}
              className="overflow-hidden lg:hidden"
            >
              <div className="container-x pb-3">
                <SearchBar autoFocus onDone={() => setMobileSearch(false)} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category row (desktop) */}
        <nav className="hidden border-t border-sand/70 lg:block" aria-label="Primary" data-category-nav>
          <div className="container-x flex items-center justify-center gap-8 xl:gap-11">
            <NavLink to={ROUTES.home} end className={linkCls}>Home</NavLink>
            <NavLink to={ROUTES.about} className={linkCls}>About</NavLink>

            {categoryGroups.map((group, i) => (
              <CategoryDropdown
                key={group}
                group={group}
                open={active === group}
                onOpen={() => open(group)}
                onClose={close}
                onToggle={() => setActive(active === group ? null : group)}
                align={i >= categoryGroups.length - 1 ? 'right' : 'left'}
              />
            ))}

            <NavLink to={ROUTES.customize} className={linkCls}>Customize Order</NavLink>
          </div>
        </nav>

        <div className="border-b border-sand/70 lg:hidden" aria-hidden="true" />
      </header>

      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
