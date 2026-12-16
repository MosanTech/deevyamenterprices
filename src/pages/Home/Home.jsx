import HeroSection from '../../components/home/hero/HeroSection'
import CompanySection from '../../components/home/company/CompanySection'
import CategoriesSection from '../../components/home/categories/CategoriesSection'
import FeaturedProductsSection from '../../components/home/products/FeaturedProductsSection'
import ManufacturingSection from '../../components/home/manufacturing/ManufacturingSection'
import StoreSection from '../../components/home/showroom/StoreSection'
import IndustriesSection from '../../components/home/industries/IndustriesSection'
import ClientsSection from '../../components/home/clients/ClientsSection'
import WhyChooseUsSection from '../../components/home/why-choose-us/WhyChooseUsSection'
import CTASection from '../../components/home/cta/CTASection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <CompanySection />
      <CategoriesSection />
      <FeaturedProductsSection />
      <ManufacturingSection />
      <StoreSection />
      <IndustriesSection />
      <ClientsSection />
      <WhyChooseUsSection />
      <CTASection />
    </>
  )
}
