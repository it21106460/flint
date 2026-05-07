import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import WhoWeAre from "@/components/WhoWeAre";
import CategoriesSection from "@/components/CategoriesSection";
import WhyChooseFlint from "@/components/WhyChooseFlint";
import FeaturedProducts from "@/components/FeaturedProducts";
import RoadmapSection from "@/components/RoadmapSection";
import StatsSection from "@/components/StatsSection";
import ReviewsSection from "@/components/ReviewsSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <WhoWeAre />
      <CategoriesSection />
      <WhyChooseFlint />
      <RoadmapSection />
      <FeaturedProducts />
      <StatsSection />
      <ReviewsSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
