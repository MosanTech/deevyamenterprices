import AboutHero from '../../components/about/AboutHero'
import ClientsMarquee from '../../components/home/clients/ClientsMarquee'
import CompanyOverviewSection from '../../components/about/CompanyOverviewSection'
import ManufacturingSection from '../../components/home/manufacturing/ManufacturingSection'
import JourneySection from '../../components/about/JourneySection'
import WhyChooseUsSection from '../../components/about/WhyChooseUsSection'
import CustomizationSection from '../../components/home/customization/CustomizationSection'

import ReviewsSection from '../../components/home/reviews/ReviewsSection'




export default function About() {
  return (
    <main>
      <AboutHero />
      <ClientsMarquee />
      <CompanyOverviewSection />
      <ManufacturingSection />
      <JourneySection />
      <WhyChooseUsSection /> 
      <CustomizationSection /> 
    <ReviewsSection />
    </main>
  )
}