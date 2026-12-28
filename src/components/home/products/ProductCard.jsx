
import { Link } from 'react-router-dom'

export default function ProductCard({
  product,
  mobileWide = false,
  desktopWide = false,
}) {
  return (
    <article
      className={`
        min-w-0
        ${mobileWide ? 'col-span-2 lg:col-span-1' : ''}
        ${desktopWide ? 'lg:col-span-2' : ''}
        lg:h-full
      `}
    >
      <Link
        to="/contact"
        aria-label={`Enquire about ${product.title}`}
        className={`
          group relative block w-full overflow-hidden rounded-xl
          bg-[#182D28]
          ${mobileWide
            ? 'aspect-[1.8/1] lg:aspect-auto lg:h-full'
            : 'aspect-square lg:aspect-auto lg:h-full'
          }
        `}
      >
        {/* Background Image */}
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="
            absolute inset-0 h-full w-full
            object-cover object-center
            transition-transform duration-700 ease-out
          "
        />

        {/* Dark Brown Overlay */}
        <div
          className="
            absolute inset-0
            bg-gradient-to-br
            from-[#182D28]/75
            via-[#12382E]/45
            to-[#182D28]/65
            transition-all duration-500
            group-hover:from-[#182D28]/65
            group-hover:via-[#12382E]/35
            group-hover:to-[#182D28]/55
          "
        />

        {/* Bottom Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#182D28]/35 via-transparent to-[#182D28]/10" />

        {/* Product Content */}
        <div className="absolute inset-0 flex flex-col items-start p-3 sm:p-5 lg:p-6">

          <h3 className="max-w-[95%] font-serif text-base font-medium italic leading-tight tracking-tight text-gold-light sm:text-xl lg:text-[1.85rem]">
            {product.title}
          </h3>

          <p className="mt-1 max-w-[95%] text-[10px] font-medium leading-relaxed text-[#FAF8F3]/90 sm:text-sm lg:text-base">
            {product.category}
          </p>

          <p className="mt-auto max-w-[95%] pt-3 text-[9px] leading-relaxed text-white/95 sm:text-[11px] lg:text-sm">
            {product.description}
          </p>

          {/* Hover Enquiry */}
          <span className="mt-2 hidden translate-y-2 text-sm font-medium tracking-wide text-gold-light opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:inline-block">
            Enquire about this product →
          </span>

        </div>
      </Link>
    </article>
  )
}
