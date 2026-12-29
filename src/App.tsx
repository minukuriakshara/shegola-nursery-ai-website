import { AboutAndTrust } from './components/AboutAndTrust';
import { ContactSection } from './components/ContactSection';
import { DeliveryAndFaq } from './components/DeliveryAndFaq';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GrowingGuide } from './components/GrowingGuide';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProductsSection } from './components/ProductsSection';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white text-[#1A2E20] flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <ProductsSection />
          <AboutAndTrust />
          <GrowingGuide />
          <DeliveryAndFaq />
          <ContactSection />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </LanguageProvider>
  );
}
