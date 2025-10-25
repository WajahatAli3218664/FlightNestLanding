import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import PartnerAirlinesSlider from "@/components/PartnerAirlinesSlider";
import QuickVisaChecker from "@/components/QuickVisaChecker";
import DestinationsSection from "@/components/DestinationsSection";
import CTAStrips from "@/components/CTAStrips";
import PassportShowcase from "@/components/PassportShowcase";
import InstagramGallery from "@/components/InstagramGallery";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <PartnerAirlinesSlider />
      <QuickVisaChecker />
      <DestinationsSection />
      <CTAStrips />
      <PassportShowcase />
      <InstagramGallery />
      <CTASection />
      <Footer />
    </div>
  );
}