import Navbar from '@features/landing/components/Navbar';
import Hero from '@features/landing/components/Hero';
import ServicesSection from '@features/landing/components/ServicesSection';
import WhyUs from '@features/landing/components/WhyUs';
import MissionVision from '@features/landing/components/MissionVision';
import PromoSection from '@features/landing/components/PromoSection';
import EducationSection from '@features/landing/components/EducationSection';
import ContactFooter from '@features/landing/components/ContactFooter';
import FloatingWhatsApp from '@features/landing/components/FloatingWhatsApp';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col min-h-screen">
        <Hero />
        <ServicesSection />
        <WhyUs />
        <MissionVision />
        <PromoSection />
        <EducationSection />
        <ContactFooter />
        <FloatingWhatsApp />
      </main>
    </>
  );
}
