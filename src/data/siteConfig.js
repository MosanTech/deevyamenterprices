// Site-wide settings used by the products and order flow.
// Change values here, not inside components.

export const SITE_CONFIG = {
  businessName: 'Divyam Enterprises',

  // WhatsApp number that receives orders.
  // Format: country code + number, no "+", no spaces.  (91 = India)
  whatsappNumber: '919552536394',

  // true  -> prices are shown on cards and product pages
  // false -> "Price on request" is shown instead (use if client has not confirmed prices)
  showPrices: true,

  currency: '₹',
}
