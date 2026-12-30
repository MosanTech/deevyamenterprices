import { useCallback, useMemo } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

const spring = { stiffness: 260, damping: 22, mass: 0.35 }

/** A semantic, polymorphic control with a restrained desktop-only magnetic pull. */
export default function MagneticButton({ as = 'button', className = '', style, children, ...props }) {
  const MotionComponent = useMemo(() => typeof as === 'string' ? motion[as] : motion(as), [as])
  const reduceMotion = useReducedMotion()
  const targetX = useMotionValue(0)
  const targetY = useMotionValue(0)
  const targetScale = useMotionValue(1)
  const x = useSpring(targetX, spring)
  const y = useSpring(targetY, spring)
  const scale = useSpring(targetScale, spring)

  const onPointerEnter = useCallback((event) => {
    props.onPointerEnter?.(event)
    if (event.pointerType === 'mouse' && !reduceMotion) targetScale.set(1.035)
  }, [props.onPointerEnter, reduceMotion, targetScale])

  const onPointerMove = useCallback((event) => {
    props.onPointerMove?.(event)
    if (event.pointerType !== 'mouse' || reduceMotion) return
    const bounds = event.currentTarget.getBoundingClientRect()
    targetX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 8)
    targetY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 6)
  }, [props.onPointerMove, reduceMotion, targetX, targetY])

  const onPointerLeave = useCallback((event) => {
    props.onPointerLeave?.(event)
    targetX.set(0)
    targetY.set(0)
    targetScale.set(1)
  }, [props.onPointerLeave, targetX, targetY, targetScale])

  return (
    <MotionComponent
      {...props}
      className={className}
      style={{ ...style, x: reduceMotion ? 0 : x, y: reduceMotion ? 0 : y, scale: reduceMotion ? 1 : scale }}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </MotionComponent>
  )
}
