import { motion, useReducedMotion } from 'framer-motion'
import { Sparkle } from 'lucide-react'
import { useId } from 'react'

/** Shared glass heart used by product and navigation wishlist controls. */
export default function LiquidHeart({ active = false, size = 18, className = '' }) {
  const reduceMotion = useReducedMotion()
  const clipId = `liquid-heart-${useId().replace(/:/g, '')}`
  const heartPath = 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z'

  return (
    <motion.span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      animate={reduceMotion ? undefined : { scale: active ? [1, 1.22, 0.94, 1] : 1 }}
      transition={{ duration: 0.48, times: [0, 0.38, 0.72, 1], ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.span
        className="absolute inset-[-5px] rounded-full bg-[#4B0000]/15"
        initial={false}
        animate={active && !reduceMotion ? { scale: [0.45, 1.65], opacity: [0.42, 0] } : { scale: 0.45, opacity: 0 }}
        transition={{ duration: 0.58, ease: 'easeOut' }}
      />
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className="relative z-[1] overflow-visible drop-shadow-[0_1px_1px_rgba(255,255,255,.8)]"
      >
        <defs>
          <clipPath id={clipId}><path d={heartPath} /></clipPath>
          <linearGradient id={`${clipId}-water`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#7A2A2A" />
            <stop offset="48%" stopColor="#4B0000" />
            <stop offset="100%" stopColor="#300000" />
          </linearGradient>
        </defs>
        <path d={heartPath} fill="rgba(255,255,255,.38)" />
        <g clipPath={`url(#${clipId})`}>
          <motion.rect
            x="0"
            width="24"
            height="24"
            fill={`url(#${clipId}-water)`}
            initial={false}
            animate={{ y: active ? 0 : 24 }}
            transition={reduceMotion ? { duration: 0 } : { duration: active ? 0.72 : 0.52, ease: active ? [0.22, 1, 0.36, 1] : [0.4, 0, 1, 1] }}
          />
          {active && !reduceMotion && (
            <motion.path
              d="M1 11.5 Q4 10.5 7 11.5 T13 11.5 T19 11.5 T25 11.5"
              fill="none"
              stroke="rgba(255,255,255,.72)"
              strokeWidth="1.1"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: [0, 0.9, 0] }}
              transition={{ duration: 0.72, ease: 'easeOut' }}
            />
          )}
        </g>
        <path d={heartPath} fill="none" stroke="#4B0000" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M6.1 6.4c1.15-1.1 2.6-1.2 3.7-.55" fill="none" stroke="rgba(255,255,255,.95)" strokeWidth="1.15" strokeLinecap="round" />
      </svg>
      {active && !reduceMotion && (
        <motion.span
          className="absolute -right-[3px] -top-[4px] z-[3] text-[#4B0000]"
          initial={{ opacity: 0, scale: 0.3, y: 3, rotate: -20 }}
          animate={{ opacity: [0, 1, 0], scale: [0.3, 1, 0.7], y: [3, -3, -7], rotate: [-20, 0, 12] }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <Sparkle size={Math.max(8, Math.round(size * 0.42))} fill="currentColor" strokeWidth={1.3} />
        </motion.span>
      )}
    </motion.span>
  )
}
