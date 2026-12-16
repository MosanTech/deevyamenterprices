import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const styles = {
  primary: 'bg-forest text-ivory hover:bg-forest-soft border border-forest',
  gold: 'bg-gold text-forest-deep hover:bg-gold-light border border-gold',
  outline: 'bg-transparent text-forest border border-forest/40 hover:border-forest hover:bg-forest/5',
  light: 'bg-ivory text-forest border border-ivory hover:bg-cream',
  outlineLight: 'bg-transparent text-ivory border border-ivory/50 hover:border-ivory hover:bg-ivory/10',
}

const MotionLink = motion(Link)

export default function Button({ to, variant = 'primary', arrow = false, className = '', children, ...rest }) {
  const cls = `group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-300 ${styles[variant]} ${className}`
  return (
    <MotionLink to={to} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className={cls} {...rest}>
      {children}
      {arrow && <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />}
    </MotionLink>
  )
}
