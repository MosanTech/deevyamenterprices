import {
  BedDouble, UtensilsCrossed, Coffee, ChefHat, Stethoscope, Wheat, Building2, Factory,
  BadgeCheck, Warehouse, Boxes, Tag, ShieldCheck,
} from 'lucide-react'

import barbeque from '../assets/clients/barbeque-nation.webp'
import centrePoint from '../assets/clients/centre-point.webp'
import corridor from '../assets/clients/corridor-seven.webp'
import essentia from '../assets/clients/essentia.webp'
import hitchki from '../assets/clients/hitchki.webp'
import hilton from '../assets/clients/hilton-garden-inn.webp'
import meridien from '../assets/clients/le-meridien.webp'
import panino from '../assets/clients/panino.webp'
import pride from '../assets/clients/pride-hotels.webp'
import radisson from '../assets/clients/radisson-blu.webp'
import sayaji from '../assets/clients/sayaji.webp'
import saavan from '../assets/clients/saavan-hotel.webp'
import taj from '../assets/clients/taj-safaris.webp'
import lalamama from '../assets/clients/lalamama-brewing.webp'

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products', mega: true },
  { label: 'Contact', to: '/contact' },
]

export const industries = [
  { name: 'Hotels', icon: BedDouble },
  { name: 'Restaurants', icon: UtensilsCrossed },
  { name: 'Cafes', icon: Coffee },
  { name: 'Catering', icon: ChefHat },
  { name: 'Hospitals', icon: Stethoscope },
  { name: 'Food Industries', icon: Wheat },
  { name: 'Facility Management', icon: Building2 },
  { name: 'Manufacturing', icon: Factory },
]

export const clients = [
  { name: 'Radisson Blu Hotel Nagpur', logo: radisson },
  { name: 'Le Meridien Nagpur', logo: meridien },
  { name: 'Essentia Luxury Hotel & Convention', logo: essentia },
  { name: 'Hilton Garden Inn Jabalpur', logo: hilton },
  { name: 'Pride Hotels & Resorts', logo: pride },
  { name: 'Centre Point Hotels & Resorts', logo: centrePoint },
  { name: 'Taj Safaris', logo: taj },
  { name: 'The Saavan Hotel', logo: saavan },
  { name: 'Sayaji', logo: sayaji },
  { name: 'Barbeque Nation', logo: barbeque },
  { name: 'Corridor Seven Coffee Roasters', logo: corridor },
  { name: 'Panino Sandwich Co.', logo: panino },
  { name: 'Hitchki', logo: hitchki },
  { name: 'The Lalamama Brewing Company', logo: lalamama },
]

export const whyChoose = [
  { title: 'Quality Products', text: 'Dependable packaging and disposables suited to food-service use.', icon: BadgeCheck },
  { title: 'Manufacturing Expertise', text: 'Paper cups and glasses made in-house at our ADPS Packaging Co. unit.', icon: Factory },
  { title: 'Wholesale Supply', text: 'One source for packaging, disposables and hospitality essentials.', icon: Warehouse },
  { title: 'Bulk Order Support', text: 'Support for larger requirements from hotels, caterers and food businesses.', icon: Boxes },
  { title: 'Competitive Pricing', text: 'Wholesale pricing for businesses buying on a regular basis.', icon: Tag },
  { title: 'Reliable Service', text: 'A supply partner you can plan your operations around.', icon: ShieldCheck },
]
