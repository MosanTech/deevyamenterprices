import { useState } from 'react'
import { mailtoLink } from './contactInfo'
import { EmailSuccess, FormGroup, SelectField, SubmitRow, TextAreaField, TextField } from './FormField'

const businessTypes = ['Hotel', 'Hostel', 'Restaurant', 'Cafe', 'Catering service', 'Bakery', 'Cloud kitchen', 'Food delivery business', 'Other']
const productNeeds = [
  'Paper cups & beverage packaging',
  'Food containers & trays',
  'Paper bags & napkins',
  'Pizza / bakery packaging',
  'Housekeeping supplies',
  'Multiple categories',
  'Not sure yet',
]

export default function CollaborationForm() {
  const [mailto, setMailto] = useState('')

  function submit(e) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget).entries())
    const href = mailtoLink(
      `Business Collaboration Enquiry — ${d.businessName}`,
      `Name: ${d.name}\nBusiness: ${d.businessName}\nBusiness type: ${d.businessType}\nPhone: ${d.phone}\nEmail: ${d.email}\nCity: ${d.city}\nProduct needs: ${d.productNeeds}\nRequirements: ${d.message || 'Not provided'}`,
    )
    window.location.href = href
    setMailto(href)
  }

  return (
    <>
      {mailto && <EmailSuccess href={mailto} onEdit={() => setMailto('')} />}
      <form onSubmit={submit} hidden={!!mailto} className="space-y-8">
        <FormGroup title="Your details">
          <TextField label="Full name" name="name" required autoComplete="name" placeholder="Your full name" />
          <TextField label="Business / organisation" name="businessName" required autoComplete="organization" placeholder="Business name" />
          <TextField label="Mobile number" name="phone" required type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" />
          <TextField label="Email address" name="email" required type="email" autoComplete="email" placeholder="you@company.com" />
        </FormGroup>

        <FormGroup title="About your business">
          <SelectField label="Business type" name="businessType" required options={businessTypes} placeholder="Select business type" />
          <TextField label="City / location" name="city" required autoComplete="address-level2" placeholder="Your city" />
          <SelectField
            label="Products of interest"
            name="productNeeds"
            required
            options={productNeeds}
            placeholder="Select product requirement"
            className="sm:col-span-2"
          />
        </FormGroup>

        <FormGroup title="Your requirements">
          <TextAreaField
            label="Tell us more"
            name="message"
            placeholder="Tell us about your business and supply requirements..."
            className="sm:col-span-2"
          />
        </FormGroup>

        <SubmitRow>Send partnership enquiry</SubmitRow>
      </form>
    </>
  )
}
