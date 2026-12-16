import { useState } from 'react'

export default function ProductGallery({ images, name }) {
  const [index, setIndex] = useState(0)
  const current = images[Math.min(index, images.length - 1)]

  return (
    <div>
      <div className="aspect-square overflow-hidden rounded-2xl border border-sand/80 bg-white">
        <img src={current} alt={name} className="h-full w-full object-contain" />
      </div>
      {images.length > 1 && (
        <ul className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label={`${name} images`}>
          {images.map((src, i) => (
            <li key={src} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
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
