import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, ExternalLink } from 'lucide-react'
import { googleReviews, googleReviewSummary } from '../../../data/reviews'

const GOOGLE_REVIEW_URL = 'https://www.google.com/search?client=mobilesearchapp&sa=X&sca_esv=c367c9e1f1a48a83&channel=iss&cs=1&hl=en_GB&rlz=1MDAPLA_en-GBIN1228IN1228&v=450.3.1031991735&sxsrf=AKL5yDhuboP9J0YY6gR0oEkFsSkWLmrN6g:1797328170816&q=divyam+enterprises+nagpur+reviews&si=AE1YtOqiKPb2pdLXAi8quZ9vbH4aVq_aX8-3H9iFBLpRNK95cyKnZe3Nnc0edpNuH7K4JbhuPYDSwkZZKwzF-TwDgs1opTEFvyFdn2JQb4-HG-yI9MGuFcotDYZyVmWQRRmDJx_EtzOnfvzfRbw6zC1WKPsyQx10Qg%3D%3D&ved=2ahUKEwi-2KmZkdWYAxXLieEIHdbnAHUQyNoBKAB6BAgjEAA&ictx=1&biw=1536&bih=826&dpr=1.25#lrd=0x3bd4c18fff6917b1:0x63c843af09514388,3,,,,'

function GoogleIcon() {
  return (
    <span className="font-sans text-lg font-bold lg:text-2xl"
      style={{
        background: 'conic-gradient(#4285F4 0deg 90deg,#34A853 90deg 180deg,#FBBC05 180deg 270deg,#EA4335 270deg)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }}
    >
      G
    </span>
  )
}

function ReviewCard({ review }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="flex min-w-0 flex-col rounded-xl border border-[#E8DFD2] bg-[#FBFAF9] p-3 shadow-[0_3px_12px_rgba(48,26,18,0.035)] transition-all duration-300 hover:border-[#C49A43]/60 hover:shadow-md sm:p-4 lg:min-h-[235px] lg:rounded-[14px] lg:border-0 lg:bg-[#F7F6F8] lg:p-6 lg:shadow-none lg:hover:border-0 lg:hover:shadow-none"
    >
      {/* Customer */}
      <div className="flex min-w-0 items-center gap-2">
        {review.avatar ? (
          <img
            src={review.avatar}
            alt={`${review.name} profile photo`}
            loading="lazy"
            className="h-8 w-8 shrink-0 rounded-full object-cover sm:h-9 sm:w-9"
          />
        ) : (
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#941B1B] text-xs font-semibold text-white sm:h-9 sm:w-9">
            {review.initial}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[11px] font-semibold text-[#301A12] sm:text-sm lg:text-base">
            {review.name}
          </h3>
          <p className="mt-0.5 truncate text-[9px] text-[#94877A] sm:text-[11px] lg:text-sm">
            {[review.date, review.reviewCount].filter(Boolean).join(' · ')}
          </p>
        </div>

        <GoogleIcon />
      </div>

      {/* Rating */}
      <div className="mt-2.5 flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className="h-[13px] w-[13px] lg:h-[18px] lg:w-[18px]"
            fill={i < review.rating ? '#F4B323' : 'none'}
            stroke="#F4B323"
            strokeWidth={1.5}
          />
        ))}
      </div>

      {/* Review */}
      {review.text && (
        <p className="mt-2 text-[10px] leading-[1.6] text-[#62574D] sm:text-xs sm:leading-relaxed lg:text-base">
          {review.text}
        </p>
      )}

      <div className="mt-auto pt-3 text-[9px] font-medium text-[#A18A69] lg:text-xs">
        Verified Google Review
      </div>
    </motion.article>
  )
}

export default function ReviewsSection() {
  const [showAllReviews, setShowAllReviews] = useState(false)
  const visibleReviews = showAllReviews ? googleReviews : googleReviews.slice(0, 6)

  return (
    <section
      className="bg-[#F8F6EF] px-3 py-10 sm:px-5 sm:py-14 lg:px-8 lg:py-16"
      aria-label="Customer reviews"
    >
      <div className="mx-auto max-w-[1500px]">

        {/* Heading */}
      <div className="mb-5 text-center sm:mb-8 lg:mb-10">
          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#941B1B] sm:text-xs lg:hidden">
            Customer Testimonials
          </span>

          <h2 className="mt-2 font-serif text-[1.8rem] leading-tight tracking-tight text-[#191714] sm:text-4xl lg:text-5xl">
            <span className="italic text-[#B58A3C]">What</span>{' '}
            Our Clients Are Saying About Us
          </h2>

          <div className="mx-auto mt-3 h-[2px] w-12 rounded-full bg-[#C49A43] lg:hidden" />
        </div>

        {/* Google Rating Header */}
        <div className="mb-3 flex items-center justify-between gap-3 rounded-xl border border-[#E8DFD2] bg-white p-3 shadow-sm sm:mb-4 sm:px-5 sm:py-4 lg:mb-4 lg:grid lg:min-h-[116px] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-5 lg:rounded-[14px] lg:border-0 lg:bg-[#F7F6F8] lg:px-7 lg:py-4 lg:shadow-none">

          <div className="flex min-w-0 items-center gap-2.5 sm:gap-4 lg:contents">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F8F6EF] sm:h-12 sm:w-12 lg:hidden">
              <GoogleIcon />
            </div>

            <div className="min-w-0 lg:px-2">
              <h3 className="truncate text-xs font-semibold text-[#301A12] sm:text-base lg:overflow-visible lg:text-clip lg:whitespace-normal lg:text-center lg:text-[18px] lg:font-normal lg:leading-snug">
                {googleReviewSummary.businessName}
              </h3>

              <p className="mt-0.5 text-[9px] text-[#82776C] sm:text-xs lg:text-center lg:text-[14px]">
                <span className="font-semibold text-[#222] lg:text-[22px]">{googleReviewSummary.rating.toFixed(1)}</span> <span className="text-[#FFAD1F] lg:text-xl">★★★★★</span><br className="hidden lg:block" />{googleReviewSummary.count} reviews on <span className="font-semibold text-[#4285F4]">Google</span>
              </p>
            </div>
          </div>

          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#941B1B] px-3 py-2 text-[10px] font-semibold text-white transition-colors hover:bg-[#650000] sm:px-5 sm:py-2.5 sm:text-xs lg:rounded-md lg:bg-[#222] lg:px-5 lg:py-4 lg:text-base lg:hover:bg-black"
          >
            Write Review
            <ExternalLink size={12} />
          </a>
        </div>

        {/* Review Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-x-9 lg:gap-y-6"
        >
          {visibleReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </motion.div>

        {googleReviews.length > 6 && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              aria-expanded={showAllReviews}
              onClick={() => setShowAllReviews((current) => !current)}
              className="rounded-full border border-[#C49A43] px-5 py-2 text-sm font-semibold text-[#49352A] transition-colors hover:bg-[#C49A43] hover:text-white"
            >
              {showAllReviews ? 'Show less' : `View more reviews (${googleReviews.length - 6})`}
            </button>
          </div>
        )}

        {/* All Reviews */}
        <div className="mt-5 flex justify-center sm:justify-end lg:fixed lg:bottom-5 lg:right-8 lg:z-10">
          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[11px] font-medium text-[#49352A] transition-colors hover:text-[#941B1B] sm:text-sm"
          >
            <GoogleIcon />
            Show All Reviews
            <ExternalLink size={12} />
          </a>
        </div>

      </div>
    </section>
  )
}
