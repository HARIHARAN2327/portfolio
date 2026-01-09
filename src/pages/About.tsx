import PremiumHero from "@/abtpages/PremiumHero";
import HeroSection from "@/abtpages/HeroSection";
import DarkSection from "@/abtpages/DarkSection";
import StatsSection from "@/abtpages/StatsSection";
import ContactForm from "@/abtpages/ContactForm";

const Index = () => {
  return (
    <main className="overflow-x-hidden">
      <PremiumHero />
      <HeroSection />
      <StatsSection />
      <ContactForm />
      <DarkSection />
    </main>
  );
};

export default Index;
