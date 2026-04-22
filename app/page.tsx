import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import ScrollReset from "@/components/ui/ScrollReset";
import HeroSection from "@/components/sections/HeroSection";
import PhilosophySection from "@/components/sections/PhilosophySection";
import VisionSection from "@/components/sections/VisionSection";
import ObjectivesSection from "@/components/sections/ObjetivesSection";
import CategoriesSection from "@/components/sections/CategoriesSection";
import GroupGiftSection from "@/components/sections/GroupGiftSection";
import CardsSection from "@/components/sections/CardsSection";
import FAQSection from "@/components/sections/FAQSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <ScrollReset />
      <Navbar />
      <main>
        <HeroSection />
        <PhilosophySection />
        <VisionSection />
        <ObjectivesSection />
        <CategoriesSection />
        <GroupGiftSection />
        <CardsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
