import AboutUs from "@/components/AboutUs";
import BlogSection from "@/components/BlogSection";
import BrandsSection from "@/components/BrandsSection";
import { ConstructionCTA } from "@/components/ConstructionCTA";
import ActionCTA from "@/components/CTASection";
import FeatureCards from "@/components/FeatureCards";
import ConstructionFeatures from "@/components/FeaturesSection";
import HeroSection from "@/components/HeroSection";
import { InfiniteImageCarousel } from "@/components/InfiniteImageCarousel";
import { OutrankCompetitors } from "@/components/OutrankCompetitors";
import PlansTimeline from "@/components/PlansTimeline";
import ServicesSection from "@/components/ServicesSection";
import VideoCarousel from "@/components/VideoCarousel";
import { WhyChooseUs } from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandsSection />
      <VideoCarousel />
      <AboutUs />
      <ConstructionFeatures />
      <WhyChooseUs />
      {/* <OutrankCompetitors /> */}
      <FeatureCards />
      <ActionCTA />
      <ServicesSection />
      <PlansTimeline />
      <InfiniteImageCarousel />
      <BlogSection />
      <ConstructionCTA />
    </>
  );
}
