import { MapPin, Phone, Mail } from 'lucide-react'
import Button from '../../components/common/Button'
import { company } from '../../data/company'

export default function Contact() {
  const items = [
    { icon: MapPin, label: 'Address', value: company.address },
    { icon: Phone, label: 'Phone', value: company.phone, href: company.phone && `tel:${company.phone.replace(/\s/g, '')}` },
    { icon: Mail, label: 'Email', value: company.email, href: company.email && `mailto:${company.email}` },
  ].filter((item) => item.value)
  return <>
    <section className="container-x section-y">
      {items.length ? <ul className="mx-auto grid max-w-3xl gap-5 sm:grid-cols-3">
        {items.map(({ icon: Icon, label, value, href }) => <li key={label} className="rounded-2xl border border-sand bg-white p-6 text-center shadow-soft">
          <Icon className="mx-auto text-gold-deep" /><h3 className="mt-3 font-serif text-lg">{label}</h3>
          {href ? <a href={href} className="mt-1 block break-words text-bark-soft hover:text-forest">{value}</a> : <p className="mt-1 text-bark-soft">{value}</p>}
        </li>)}
      </ul> : <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-gold bg-white p-8 text-center">
        <h3 className="font-serif text-2xl">Contact details coming soon</h3>
        <p className="mt-3 text-bark-soft">Add the verified address, phone and email in <code className="rounded bg-cream px-1.5 py-0.5 text-sm">src/data/company.js</code> and they will appear here and in the footer.</p>
        <div className="mt-6"><Button to="/products" variant="outline">Browse products</Button></div>
      </div>}
    </section>
  </>
}
