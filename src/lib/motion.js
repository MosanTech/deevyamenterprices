// Shared Framer Motion variants. Reduced motion is handled globally by <MotionConfig reducedMotion="user">.
export const ease = [0.22, 1, 0.36, 1]

export const viewport = { once: true, amount: 0.2, margin: '0px 0px -60px 0px' }

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

export const stagger = (gap = 0.08, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
})

// Curtain-style image reveal (clip-path wipe)
export const imageReveal = {
  hidden: { clipPath: 'inset(0 0 100% 0)' },
  show: { clipPath: 'inset(0 0 0% 0)', transition: { duration: 1.1, ease } },
}
