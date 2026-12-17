import { useState } from 'react'

export default function ProductGallery({ images, name }) {
  const [index, setIndex] = useState(0)
  const [zoomVisible, setZoomVisible] = useState(false)
  const [focus, setFocus] = useState({ x: 0.5, y: 0.5 })
  const [imageRatio, setImageRatio] = useState(1)
  const current = images[Math.min(index, images.length - 1)]
  const visibleWidth = Math.min(1, imageRatio)
  const visibleHeight = Math.min(1, 1 / imageRatio)
  const zoom = 2.5
  const baseWidth = imageRatio >= 1 ? 1 : imageRatio
  const baseHeight = imageRatio >= 1 ? 1 / imageRatio : 1
  const zoomWidth = baseWidth * zoom
  const zoomHeight = baseHeight * zoom
  const positionX = Math.min(1, Math.max(0, (focus.x * zoomWidth - 0.5) / (zoomWidth - 1))) * 100
  const positionY = Math.min(1, Math.max(0, (focus.y * zoomHeight - 0.5) / (zoomHeight - 1))) * 100

  function updateFocus(event) {
    const bounds = event.currentTarget.getBoundingClientRect()
    const offsetX = (1 - visibleWidth) / 2
    const offsetY = (1 - visibleHeight) / 2
    setFocus({
      x: Math.min(1, Math.max(0, ((event.clientX - bounds.left) / bounds.width - offsetX) / visibleWidth)),
      y: Math.min(1, Math.max(0, ((event.clientY - bounds.top) / bounds.height - offsetY) / visibleHeight)),
    })
  }

  function handlePointerMove(event) {
    if (event.pointerType === 'mouse') {
      updateFocus(event)
      setZoomVisible(true)
    } 
  }

  function handlePointerLeave(event) {
    if (event.pointerType === 'mouse') setZoomVisible(false)
  }

  return (
    <div>
      <div className="relative" onPointerLeave={handlePointerLeave}>
        <div
          className="relative aspect-square overflow-hidden rounded-2xl border border-sand/80 bg-white lg:cursor-crosshair"
          onPointerMove={handlePointerMove}
        >
          <img
            src={current}
            alt={name}
            onLoad={(event) => {
              const { naturalWidth, naturalHeight } = event.currentTarget
              if (naturalWidth && naturalHeight) setImageRatio(naturalWidth / naturalHeight)
            }}
            className="h-full w-full object-contain"
          />
          {zoomVisible && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute hidden border border-white/90 bg-white/25 shadow-[0_0_0_1px_rgba(0,0,0,0.18)] lg:block"
              style={{
                width: `${Math.min(40, visibleWidth * 100)}%`,
                height: `${Math.min(40, visibleHeight * 100)}%`,
                left: `${Math.min(100 - (1 - visibleWidth) * 50 - Math.min(40, visibleWidth * 100), Math.max((1 - visibleWidth) * 50, ((1 - visibleWidth) / 2 + visibleWidth * focus.x) * 100 - Math.min(40, visibleWidth * 100) / 2))}%`,
                top: `${Math.min(100 - (1 - visibleHeight) * 50 - Math.min(40, visibleHeight * 100), Math.max((1 - visibleHeight) * 50, ((1 - visibleHeight) / 2 + visibleHeight * focus.y) * 100 - Math.min(40, visibleHeight * 100) / 2))}%`,
              }}
            />
          )}
        </div>

        {zoomVisible && (
          <div
            className="absolute right-3 top-3 z-20 hidden aspect-square w-1/3 max-w-56 overflow-hidden rounded-xl border border-white bg-white shadow-xl lg:block"
            aria-label={`${name} zoomed image`}
            role="img"
            style={{
              backgroundImage: `url("${current}")`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: `${zoomWidth * 100}% ${zoomHeight * 100}%`,
              backgroundPosition: `${positionX}% ${positionY}%`,
            }}
          />
        )}
      </div>
      {images.length > 1 && (
        <ul className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label={`${name} images`}>
          {images.map((src, i) => (
            <li key={src} className="shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIndex(i)
                  setFocus({ x: 0.5, y: 0.5 })
                  setZoomVisible(false)
                }}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index ? 'true' : undefined}
                className={`h-16 w-16 overflow-hidden rounded-lg border bg-white transition-colors sm:h-20 sm:w-20 ${
                  i === index ? 'border-forest ring-1 ring-forest' : 'border-sand hover:border-forest'
                }`}
              >
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
