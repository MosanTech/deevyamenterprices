import cups from '../assets/categories/paper-cups-beverage.webp'
import containers from '../assets/categories/paper-food-containers.webp'
import trays from '../assets/categories/paper-food-trays.webp'
import pizza from '../assets/categories/pizza-packaging.webp'
import bags from '../assets/categories/paper-bags.webp'
import napkins from '../assets/categories/paper-napkins.webp'
import cake from '../assets/categories/cake-pastry-boxes.webp'
import skewers from '../assets/categories/bamboo-skewers.webp'
import straws from '../assets/categories/straws.webp'
import garbage from '../assets/categories/garbage-bags.webp'
import aluminium from '../assets/categories/aluminium-packaging.webp'
import plastic from '../assets/categories/plastic-packaging.webp'
import wrapping from '../assets/categories/food-wrapping.webp'
import housekeeping from '../assets/categories/housekeeping-supplies.webp'

export const categories = [
  { slug: 'paper-cups-beverage-packaging', name: 'Paper Cups & Beverage Essentials', group: 'Food & Beverage Packaging', image: cups },
  { slug: 'paper-food-containers', name: 'Paper Food Containers', group: 'Food & Beverage Packaging', image: containers },
  { slug: 'paper-food-trays', name: 'Food Serving Trays', group: 'Food & Beverage Packaging', image: trays },
  { slug: 'pizza-packaging', name: 'Pizza Boxes & Packaging', group: 'Food & Beverage Packaging', image: pizza },
  { slug: 'cake-pastry-boxes', name: 'Bakery & Patisserie Packaging', group: 'Food & Beverage Packaging', image: cake },
  { slug: 'paper-bags', name: 'Paper Carry Bags', group: 'Bags & Tableware', image: bags },
  { slug: 'paper-napkins', name: 'Paper Napkins & Table Essentials', group: 'Bags & Tableware', image: napkins },
  { slug: 'bamboo-skewers', name: 'Bamboo Serving Skewers', group: 'Bags & Tableware', image: skewers },
  { slug: 'straws', name: 'Beverage Straws', group: 'Bags & Tableware', image: straws },
  { slug: 'aluminium-packaging', name: 'Aluminium Food Packaging', group: 'Materials & Wraps', image: aluminium },
  { slug: 'plastic-packaging', name: 'Plastic Packaging Solutions', group: 'Materials & Wraps', image: plastic },
  { slug: 'food-wrapping-solutions', name: 'Food Wraps & Films', group: 'Materials & Wraps', image: wrapping },
  { slug: 'garbage-bags', name: 'Garbage & Waste Bags', group: 'Supplies', image: garbage },
  { slug: 'disposable-housekeeping-supplies', name: 'Housekeeping & Disposable Essentials', group: 'Supplies', image: housekeeping },
]

export const categoryGroups = ['Food & Beverage Packaging', 'Bags & Tableware', 'Materials & Wraps', 'Supplies']
