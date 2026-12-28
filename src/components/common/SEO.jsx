import { useEffect } from 'react'

const SITE_NAME = 'Divyam Enterprises'
const DEFAULT_IMAGE = '/favicon.webp'

export default function SEO({ title, description, image = DEFAULT_IMAGE, type = 'website' }) {
  useEffect(() => {
    const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`
    document.title = fullTitle
    const values = {
      description,
      'og:title': fullTitle,
      'og:description': description,
      'og:type': type,
      'og:site_name': SITE_NAME,
      'og:image': image,
      'twitter:card': 'summary_large_image',
      'twitter:title': fullTitle,
      'twitter:description': description,
      'twitter:image': image,
    }
    Object.entries(values).forEach(([key, content]) => {
      const property = key.startsWith('og:') ? 'property' : 'name'
      let element = document.head.querySelector(`meta[${property}="${key}"]`)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(property, key)
        document.head.appendChild(element)
      }
      element.setAttribute('content', content)
    })
  }, [title, description, image, type])

  return null
}
