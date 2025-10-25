import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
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
      <SEO 
        title="Home"
        description="Flight Nest - Your trusted partner for visa services and flight bookings. Get expert assistance for Schengen visas, international travel packages, and hassle-free flight reservations with 24/7 support."
        keywords="visa services, flight booking, travel packages, schengen visa, international travel, visa application, holiday packages"
      />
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