import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTAForm from "@/components/CTAForm";
import FooterSection from "@/components/FooterSection";
import ScrollBrightnessWrapper from "@/components/ScrollBrightnessWrapper";

const Index = () => {
  return (
    <ScrollBrightnessWrapper>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CTAForm />
      <FooterSection />
    </ScrollBrightnessWrapper>
  );
};

export default Index;
