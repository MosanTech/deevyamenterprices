import HeroSection from '../../components/home/hero/HeroSection'
import ClientsMarquee from '../../components/home/clients/ClientsMarquee'
import CategoriesSection from '../../components/home/categories/CategoriesSection'
import FeaturedProductsSection from '../../components/home/products/FeaturedProductsSection'
import ManufacturingSection from '../../components/home/manufacturing/ManufacturingSection'
import CustomizationSection from '../../components/home/customization/CustomizationSection'
import ClientsSection from '../../components/home/clients/ClientsSection'
import ReviewsSection from '../../components/home/reviews/ReviewsSection'
import SEO from '../../components/common/SEO'


export default function Home() {
  return (
    <>
      <SEO title="Commercial Packaging & Hospitality Supplies" description="Explore food packaging, paper cups and hospitality supplies from Divyam Enterprises, serving hotels, restaurants, cafes and food businesses." />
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
