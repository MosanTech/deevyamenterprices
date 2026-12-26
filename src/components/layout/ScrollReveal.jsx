import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'

export default function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.7,
  distance = 40,
  className = "",
  once = true,
  observeSections = false,
}) {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    if (!observeSections || reduceMotion) return

    const sections = rootRef.current?.querySelectorAll('section')
    if (!sections?.length) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.style.opacity = '1'
        entry.target.style.transform = 'translateY(0)'
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.12 })

    sections.forEach((section) => {
      section.style.opacity = '0'
      section.style.transform = 'translateY(24px)'
      section.style.transition = 'opacity 650ms ease, transform 650ms cubic-bezier(0.22, 1, 0.36, 1)'
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [observeSections, pathname, reduceMotion])

  if (observeSections) {
    return <div ref={rootRef} className="contents">{children}</div>
  }

  const directions = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
    fade: {},
    zoom: { scale: 0.95 },
  };

  return (
    <motion.div
      className={className}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, ...directions[direction] }
      }
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
      }}
      viewport={{
        once: once,
        amount: 0.15,
      }}
      transition={{
        duration: reduceMotion ? 0 : duration,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
