// One place for contact details used across the Contact page.
// Change a value here and it updates everywhere on the page.

export const CONTACT = {
  email: 'amolsalodkar@gmail.com',
  phoneDisplay: '+91 95525 36394',
  phoneDial: '+919552536394',
  whatsappNumber: '919552536394', // country code + number, no "+" or spaces
  hours: 'Open 24/7',
  shopAddress: 'Opp. Post Office, Mahatma Fule Building, Cotton Market, Nagpur – 440018',
  factoryAddress: '468, Salodkar Layout, Isapur, Post-Pipla, Taluka Saoner, District Nagpur – 441113',
  lat: 21.1461271,
  lng: 79.0907612,
}

export const whatsappLink = () => `https://wa.me/${CONTACT.whatsappNumber}`
export const mapEmbedUrl = () => `https://www.google.com/maps?q=${CONTACT.lat},${CONTACT.lng}&z=16&output=embed`
export const directionsUrl = () => `https://www.google.com/maps/dir/?api=1&destination=${CONTACT.lat},${CONTACT.lng}`

// Builds the pre-filled email draft that both forms open.
export const mailtoLink = (subject, body) =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
