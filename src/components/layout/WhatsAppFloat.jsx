import { SITE_CONFIG } from '../../data/siteConfig'

const message = 'Hello Divyam Enterprises, I want to enquire about packaging products.'
const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`

function WhatsAppMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="h-7 w-7 fill-current">
      <path d="M16.04 3C8.87 3 3.04 8.83 3.04 16c0 2.3.6 4.55 1.75 6.53L3 29l6.63-1.74A12.94 12.94 0 0 0 16.04 29C23.21 29 29.04 23.17 29.04 16S23.21 3 16.04 3Zm0 23.82c-2.02 0-4-.54-5.73-1.57l-.41-.24-3.94 1.03 1.05-3.84-.27-.42A10.76 10.76 0 1 1 16.04 26.82Zm5.9-8.06c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.51-.16-.73.16-.21.32-.83 1.04-1.02 1.26-.19.21-.38.24-.7.08-.33-.16-1.38-.51-2.63-1.63-.97-.86-1.63-1.93-1.82-2.25-.19-.32-.02-.49.14-.65.14-.14.32-.38.49-.57.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.73-1.75-1-2.39-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.7s1.17 3.13 1.33 3.34c.16.22 2.3 3.51 5.57 4.92.78.34 1.39.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.9-.78 2.17-1.54.27-.75.27-1.4.19-1.54-.08-.13-.3-.21-.62-.37Z" />
    </svg>
  )
}

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Divyam Enterprises on WhatsApp (opens in a new tab)"
      className="fixed bottom-[5.25rem] left-4 z-[70] flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,.22)] transition duration-200 hover:scale-105 hover:bg-[#1fba59] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#128C7E] sm:bottom-6 sm:left-6"
    >
      <WhatsAppMark />
    </a>
  )
}
