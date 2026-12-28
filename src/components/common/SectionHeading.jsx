import { motion } from 'framer-motion'
import { fadeUp, viewport } from '../../lib/motion'

export default function SectionHeading({ title, text, align = 'center', tone = 'dark', className = '' }) {
  const alignCls = align === 'center' ? 'mx-auto text-center' : 'text-left'
  const titleCls = tone === 'dark' ? 'text-[#182D28]' : 'text-ivory'
  const accentCls = tone === 'dark' ? 'text-[#826638]' : 'text-[#D9C89F]'
  const textCls = tone === 'dark' ? 'text-bark-soft' : 'text-ivory/75'
  const [accent, ...rest] = title.trim().split(/\s+/)
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport} className={`max-w-2xl ${alignCls} ${className}`}>
      <h2 className={`font-serif text-[1.8rem] leading-tight tracking-tight sm:text-4xl lg:text-5xl ${titleCls}`}>
        <span className={`italic ${accentCls}`}>{accent}</span>{rest.length > 0 ? ` ${rest.join(' ')}` : ''}
      </h2>
      <span className={`mt-5 block h-px w-16 bg-gold ${align === 'center' ? 'mx-auto' : ''}`} aria-hidden="true" />
      {text && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${textCls}`}>{text}</p>}
    </motion.div>
  )
}
