import HeroSection from '../../components/home/hero/HeroSection'
import ClientsMarquee from '../../components/home/clients/ClientsMarquee'
import CategoriesSection from '../../components/home/categories/CategoriesSection'
import FeaturedProductsSection from '../../components/home/products/FeaturedProductsSection'
import ManufacturingSection from '../../components/home/manufacturing/ManufacturingSection'
import CustomizationSection from '../../components/home/customization/CustomizationSection'
import ClientsSection from '../../components/home/clients/ClientsSection'
import ReviewsSection from '../../components/home/reviews/ReviewsSection'


export default function Home() {
  return (
    <>
      <HeroSection />
      <ClientsMarquee />
      <CategoriesSection />
      <FeaturedProductsSection />
      <ManufacturingSection />
      <CustomizationSection />
      <ClientsSection />
      <ReviewsSection />
    </>
  )
}
