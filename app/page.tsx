import Header from "@/components/header"
import HeroCarousel from "@/components/hero-carousel"
import FeaturedProducts from "@/components/featured-products"
import WhyChooseUs from "@/components/why-choose-us"
import Footer from "@/components/footer"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
      <main className="flex-1">
        <HeroCarousel />
        <FeaturedProducts />
        <WhyChooseUs />
      </main>
      <Footer />
    </div>
  )
}
