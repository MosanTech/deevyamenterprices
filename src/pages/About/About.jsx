import AboutHero from '../../components/about/AboutHero'
import ClientsMarquee from '../../components/home/clients/ClientsMarquee'
import FounderSection from '../../components/about/FounderSection'
import CompanyOverviewSection from '../../components/about/CompanyOverviewSection'
import ManufacturingSection from '../../components/home/manufacturing/ManufacturingSection'
import JourneySection from '../../components/about/JourneySection'
import WhyChooseUsSection from '../../components/about/WhyChooseUsSection'
import CustomizationSection from '../../components/home/customization/CustomizationSection'

import ReviewsSection from '../../components/home/reviews/ReviewsSection'
import SEO from '../../components/common/SEO'




export default function About() {
  return (
    <main>
      <SEO title="About Our Packaging and Distribution Business" description="Learn how Divyam Enterprises supplies packaging and hospitality essentials, alongside paper cup and paper glass manufacturing by ADPS Packaging Co." />
      <AboutHero />
      <ClientsMarquee />
      <FounderSection />
      <CompanyOverviewSection />
      <ManufacturingSection />
      <JourneySection />
      <WhyChooseUsSection /> 
      <CustomizationSection /> 
    <ReviewsSection />
    </main>
  )
}
