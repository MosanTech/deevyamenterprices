import Container from './Container'
import SectionHeading from './SectionHeading'

export default function PageIntro({ title, text }) {
  return <div className="bg-cream py-14 sm:py-20"><Container><SectionHeading title={title} text={text} /></Container></div>
}
