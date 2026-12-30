import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUp, Boxes, Home, MessageCircle, PackageSearch } from 'lucide-react'
import LiquidHeart from '../wishlist/LiquidHeart'
import { useWishlist } from '../../lib/wishlist'

const quickLinks = [
  { label: 'Home', to: '/', Icon: Home },
  { label: 'Products', to: '/products', Icon: PackageSearch },
  { label: 'Enquiry', to: '/contact', Icon: MessageCircle },
]

export default function MobileQuickNav() {
  const [showTop, setShowTop] = useState(false)
  const { count } = useWishlist()

  useEffect(() => {
    const update = () => setShowTop(window.scrollY > 280)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <>
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-[5.25rem] right-4 z-[70] flex h-11 w-11 items-center justify-center rounded-full bg-[#174638] text-white shadow-lg transition hover:bg-[#12382E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174638] lg:bottom-6"
        >
          <ArrowUp size={20} />
        </button>
      )}

      <nav aria-label="Quick navigation" className="fixed inset-x-0 bottom-0 z-[75] border-t border-sand bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-soft backdrop-blur lg:hidden">
        <ul className="mx-auto grid h-16 max-w-lg grid-cols-5">
          {quickLinks.slice(0, 1).map(({ label, to, Icon }) => (
            <li key={label}>
              <Link to={to} className="flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium text-bark transition-colors hover:text-[#174638]">
                <Icon size={20} strokeWidth={1.8} />{label}
              </Link>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-mobile-menu'))}
              aria-label="Open categories menu"
              className="flex h-full w-full flex-col items-center justify-center gap-1 text-[11px] font-medium text-bark transition-colors hover:text-[#174638]"
            >
              <Boxes size={20} strokeWidth={1.8} />Categories
            </button>
          </li>
          {quickLinks.slice(1).map(({ label, to, Icon }) => (
            label === 'Enquiry' ? null : (
            <li key={label}>
              <Link to={to} className="flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium text-bark transition-colors hover:text-[#174638]">
                <Icon size={20} strokeWidth={1.8} />{label}
              </Link>
            </li>
            )
          ))}
          <li>
            <Link
              to="/wishlist"
              aria-label={count ? `Wishlist, ${count} saved` : 'Wishlist'}
              className="flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium text-bark transition-colors hover:text-[#174638]"
            >
              <span className="relative flex h-5 items-center justify-center">
                <LiquidHeart active={count > 0} size={20} />
                {count > 0 && <span className="absolute -right-3 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-deep px-1 text-[9px] font-semibold leading-none text-ivory">{count > 99 ? '99+' : count}</span>}
              </span>
              Wishlist
            </Link>
          </li>
          <li>
            <Link to="/contact" className="flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium text-bark transition-colors hover:text-[#174638]">
              <MessageCircle size={20} strokeWidth={1.8} />Enquiry
            </Link>
          </li>
        </ul>
      </nav>
    </>
  )
}
