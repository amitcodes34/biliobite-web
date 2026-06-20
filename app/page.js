import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/features/landing/sections/HeroSection";
import TrustedBySection from "@/features/landing/sections/TrustedBySection";
import ServicesSection from "@/features/landing/sections/ServicesSection";
import FeaturesSection from "@/features/landing/sections/FeaturesSection";
import FaqSection from "@/features/landing/sections/FaqSection";
import BlogSection from "@/features/landing/sections/BlogSection";
import ContactSection from "@/features/landing/sections/ContactSection";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustedBySection />
        <ServicesSection />
        <FeaturesSection />
        <FaqSection />
        <BlogSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
