# Products guide

Simple guide for anyone working on this website. No coding knowledge needed to add products.

## 1. Where things live

```
src/
├─ assets/
│  └─ products/            Product images  (slug-1.webp, slug-2.webp ...)
├─ data/
│  ├─ categories.js        The 14 categories and 4 groups (used by navbar, footer, filters)
│  ├─ products.js          ALL products (made from the Excel file, do not edit by hand)
│  └─ siteConfig.js        WhatsApp number, show/hide prices
├─ lib/
│  ├─ products.js          Helper functions (find product, filter, price, WhatsApp message)
│  └─ wishlist.js          "Like" (heart) storage
├─ components/
│  └─ products/            ProductCard, ProductFilters, ProductGallery, OrderForm
└─ pages/
   └─ Products/
      ├─ Products.jsx      /products           list + filters
      └─ ProductDetail.jsx /products/<slug>    one page for every product

tools/
├─ products.xlsx           THE FILE YOU EDIT to add or change products
└─ build-products.mjs      Turns the Excel file into src/data/products.js

docs/
└─ HOW-TO-ADD-PRODUCTS.md  This guide
```

## 2. Add or change products (Excel way, recommended)

1. Open `tools/products.xlsx` and go to the **Products** sheet.
2. One row = one product. Fill the columns (gold headers are required).
   - **Category**: choose from the dropdown.
   - **Price / MOQ**: numbers only.
   - **Sizes / options**: `Small, Medium, Large`  or with prices `Small=2, Medium=3`.
   - **Specifications**: one per line, `Material: Kraft paper`.
   - **Show on site? = no** hides a product without deleting it.
3. Save the Excel file.
4. Open a terminal in the project folder and run:
   ```
   node tools/build-products.mjs
   ```
   The first time only, run `npm install --save-dev xlsx` before this.
5. The script lists every product and tells you which image file names it expects.
   If something is wrong in the Excel file it shows the row number and does not change anything.
6. Restart `npm run dev` if it was running, then check the site.

## 3. Product images

- Put images in `src/assets/products/`.
- Name = **product link name** + `-1`, `-2`, ...  Example for "Kraft Paper Cups":
  `kraft-paper-cups-1.webp`, `kraft-paper-cups-2.webp`
- The link name is the product name in lowercase with dashes. The script prints the exact name.
- No code or import is needed. Images are picked up automatically.
- Use **WebP**, about **800 to 1000 px** wide, **under 150 KB** each. This keeps the site fast.
- A product without an image shows a "coming soon" placeholder.

## 4. Settings (`src/data/siteConfig.js`)

| Setting | What it does |
|---|---|
| `whatsappNumber` | Number that receives orders. Country code + number, no `+` (e.g. `919552536394`) |
| `showPrices` | `true` shows prices. `false` shows "Price on request" everywhere |
| `businessName` | Used at the start of the WhatsApp message |

## 5. How an order works

1. Customer opens a product page, picks a size, enters quantity, name, mobile and city.
2. The form checks the minimum order quantity (MOQ) and the mobile number.
3. WhatsApp opens with a ready message (product, size, quantity, customer details, product link).
4. The rest of the process continues on WhatsApp. Nothing is stored on the website.

## 6. Adding a new category

1. Add it in `src/data/categories.js` (slug, name, group, image).
2. Add the same name and slug to the **Categories** sheet in the Excel file (this feeds the dropdown).
3. Run `node tools/build-products.mjs`.

## 7. Editing without Excel

You can edit `src/data/products.js` directly. Copy one product block and change the values.
If you do this, stop using the Excel file, otherwise the next script run overwrites your changes.
