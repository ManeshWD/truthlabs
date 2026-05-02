import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import StatsSection from '@/components/StatsSection';
import ServicesSection from '@/components/ServicesSection';
import CaseTypesSection from '@/components/CaseTypesSection';
import LabsSection from '@/components/LabsSection';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <StatsSection />
        <ServicesSection />
        <CaseTypesSection />
        <LabsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
