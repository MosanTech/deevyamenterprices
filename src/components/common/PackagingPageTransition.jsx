import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { useLocation } from 'react-router-dom'

const productImages = Object.values(
  import.meta.glob('../../assets/packaging-animation/*.png', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
)

const randomBetween = (min, max) => min + Math.random() * (max - min)
const randomInt = (min, max) => Math.floor(randomBetween(min, max + 1))
const pagesWithoutPackagingTransition = new Set(['/', '/about', '/contact'])

function createProducts(isMobile, images) {
  const count = isMobile ? randomInt(6, 10) : randomInt(12, 18)
  const imageIndexes = Array.from({ length: images.length }, (_, index) => index)
  for (let index = imageIndexes.length - 1; index > 0; index -= 1) {
    const swapIndex = randomInt(0, index)
    ;[imageIndexes[index], imageIndexes[swapIndex]] = [imageIndexes[swapIndex], imageIndexes[index]]
  }

  return Array.from({ length: count }, (_, index) => {
    const direction = index % 2 === 0 ? -1 : 1
    const spin = (Math.random() < 0.5 ? -1 : 1) * randomBetween(180, 420)
    const imageIndex = imageIndexes[index % images.length]
    const startRotation = randomInt(-24, 24)

    return {
      id: `${Date.now()}-${index}-${Math.random().toString(36).slice(2)}`,
      imageIndex,
      src: images[imageIndex],
      left: randomBetween(1, 99),
      size: randomBetween(isMobile ? 50 : 70, isMobile ? 90 : 140),
      startRotation,
      endRotation: startRotation + spin,
      endX: direction * randomBetween(0.18, 0.48) * window.innerWidth,
      apexY: -randomBetween(0.48, 0.68) * window.innerHeight,
      fallY: randomBetween(0.25, 0.5) * window.innerHeight,
      duration: randomBetween(1.48, 1.76),
      delay: randomBetween(0, 0.05),
      bottom: `-${randomBetween(9, 18)}vh`,
    }
  })
}

async function prepareImage(src) {
  let url
  try {
    const response = await fetch(src)
    if (!response.ok) return src

    const bytes = await response.arrayBuffer()
    const header = new Uint8Array(bytes, 0, Math.min(bytes.byteLength, 12))
    const isWebp = header.length >= 12
      && String.fromCharCode(...header.subarray(0, 4)) === 'RIFF'
      && String.fromCharCode(...header.subarray(8, 12)) === 'WEBP'
    const blob = new Blob([bytes], { type: isWebp ? 'image/webp' : 'image/png' })
    url = URL.createObjectURL(blob)
    const image = new Image()
    image.src = url
    await image.decode()
    return url
  } catch {
    if (url) URL.revokeObjectURL(url)
    return src
  }
}

export default function PackagingPageTransition() {
  const { pathname } = useLocation()
  const reduceMotion = useReducedMotion()
  const previousPathname = useRef(pathname)
  const preparedImages = useRef(productImages)
  const objectUrls = useRef([])
  const cleanupTimer = useRef(null)
  const [products, setProducts] = useState([])

  useEffect(() => {
    let active = true
    Promise.all(productImages.map(prepareImage)).then((images) => {
      if (!active) {
        images.forEach((url) => {
          if (url.startsWith('blob:')) URL.revokeObjectURL(url)
        })
        return
      }

      preparedImages.current = images
      objectUrls.current = images.filter((url) => url.startsWith('blob:'))
      setProducts((current) => current.map((product) => ({
        ...product,
        src: images[product.imageIndex],
      })))
    })

    return () => {
      active = false
      window.clearTimeout(cleanupTimer.current)
      objectUrls.current.forEach((url) => URL.revokeObjectURL(url))
      objectUrls.current = []
    }
  }, [])

  useEffect(() => {
    if (previousPathname.current === pathname) return
    const fromPathname = previousPathname.current
    previousPathname.current = pathname
    if (pagesWithoutPackagingTransition.has(fromPathname) || pagesWithoutPackagingTransition.has(pathname)) {
      window.clearTimeout(cleanupTimer.current)
      setProducts([])
      return
    }
    if (reduceMotion) {
      window.clearTimeout(cleanupTimer.current)
      setProducts([])
      return
    }

    const isMobile = window.matchMedia('(max-width: 639px)').matches
    setProducts(createProducts(isMobile, preparedImages.current))
    window.clearTimeout(cleanupTimer.current)
    cleanupTimer.current = window.setTimeout(() => setProducts([]), 1950)
  }, [pathname, reduceMotion])

  if (!products.length) return null

  return createPortal(
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden bg-transparent" aria-hidden="true">
      {products.map((product) => (
        <motion.img
          key={product.id}
          src={product.src}
          alt=""
          draggable="false"
          className="pointer-events-none absolute select-none object-contain"
          style={{
            left: `${product.left}%`,
            bottom: product.bottom,
            width: `${product.size}px`,
            height: `${product.size}px`,
            willChange: 'transform, opacity',
          }}
          initial={{ x: 0, y: 0, opacity: 0, rotate: product.startRotation, scale: 0.72 }}
          animate={{
            x: [0, product.endX * 0.52, product.endX],
            y: [0, product.apexY, product.fallY],
            opacity: [0, 1, 1, 0],
            rotate: [
              product.startRotation,
              product.startRotation + (product.endRotation - product.startRotation) * 0.52,
              product.endRotation,
            ],
            scale: [0.76, 1, 0.9],
          }}
          transition={{
            duration: product.duration,
            delay: product.delay,
            ease: 'easeOut',
            x: {
              duration: product.duration,
              times: [0, 0.52, 1],
              ease: 'linear',
            },
            y: {
              duration: product.duration,
              times: [0, 0.52, 1],
              ease: ['easeOut', 'easeIn'],
            },
            rotate: { duration: product.duration, times: [0, 0.52, 1], ease: 'linear' },
            opacity: { duration: product.duration, times: [0, 0.12, 0.82, 1], ease: 'linear' },
            scale: { duration: product.duration, times: [0, 0.52, 1], ease: 'easeInOut' },
          }}
        />
      ))}
    </div>,
    document.body,
  )
}
