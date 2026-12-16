import { useState } from 'react'
import { categories } from '../../data/categories'
import { mailtoLink } from './contactInfo'
import { EmailSuccess, FormGroup, SelectField, SubmitRow, TextAreaField, TextField } from './FormField'

// Always in sync with the categories used in the navbar and footer.
const categoryNames = categories.map((c) => c.name)
const printingOptions = ['Not required', 'Required', 'Need to discuss']

export default function BulkOrderForm() {
  const [mailto, setMailto] = useState('')

  function submit(e) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget).entries())
    const href = mailtoLink(
      `Bulk Order Enquiry — ${d.productCategory}`,
      `Customer: ${d.name}\nCompany: ${d.company || 'Not provided'}\nMobile: ${d.phone}\nEmail: ${d.email}\nCategory: ${d.productCategory}\nProduct / code: ${d.productName}\nQuantity: ${d.quantity}\nSize / capacity: ${d.size || 'Not provided'}\nCustom printing: ${d.printing}\nMessage: ${d.message || 'Not provided'}`,
    )
    window.location.href = href
    setMailto(href)
  }

  return (
    <>
      {mailto && <EmailSuccess href={mailto} onEdit={() => setMailto('')} />}
      <form onSubmit={submit} hidden={!!mailto} className="space-y-8">
        <FormGroup title="Your details">
          <TextField label="Customer name" name="name" required autoComplete="name" placeholder="Your full name" />
          <TextField label="Company name" name="company" autoComplete="organization" placeholder="Company name (optional)" />
          <TextField label="Mobile number" name="phone" required type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" />
          <TextField label="Email address" name="email" required type="email" autoComplete="email" placeholder="you@company.com" />
        </FormGroup>

        <FormGroup title="Order details">
          <SelectField
            label="Product category"
            name="productCategory"
            required
            options={categoryNames}
            placeholder="Select product category"
            className="sm:col-span-2"
          />
          <TextField label="Product name / code" name="productName" required placeholder="Product name or code" />
          <TextField label="Required quantity" name="quantity" required placeholder="e.g. 5,000 pieces" />
          <TextField label="Size / capacity" name="size" placeholder="e.g. 250 ml / 8 inch" />
          <SelectField label="Custom printing" name="printing" options={printingOptions} defaultValue="Not required" />
        </FormGroup>

        <FormGroup title="Additional requirements">
          <TextAreaField
            label="Message"
            name="message"
            placeholder="Share specifications, delivery location or other details..."
            className="sm:col-span-2"
          />
        </FormGroup>

        <SubmitRow>Submit bulk enquiry</SubmitRow>
      </form>
    </>
  )
}
