import { useState } from "react";
import Navbar from "./components/layout/Navbar";
import HeroSlider from "./components/hero/HeroSlider";
import AboutSection from "./components/about/AboutSection";
import ServicesSection from "./components/services/ServicesSection";
import ServiceDetailsPage from "./components/services/ServiceDetailsPage";
import PartnersSection from "./components/partners/PartnersSection";
import ContactSection from "./components/contact/ContactSection";
import ChatBot from "./components/chatbot/ChatBot";
import FooterSection from "./footer/footer";
import AICursor from "./components/effects/AICursor";
import CinematicEntry from "./components/entry/CinematicEntry";

function App() {
  const [entryComplete, setEntryComplete] = useState(false);
  const [activeView, setActiveView] = useState("home"); // "home" or "details"
  const [selectedService, setSelectedService] = useState(null);

  const handleSelectService = (service) => {
    setSelectedService(service);
    setActiveView("details");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigateSection = (sectionId) => {
    if (activeView !== "home") {
      setActiveView("home");
      setSelectedService(null);
    }
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      } else if (sectionId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 200); // 200ms delay guarantees element is mounted and rendered
  };

  return (
    <>
      {/* Main website — always rendered in background so it's ready instantly */}
      <main className="bg-black text-white">
        <AICursor />
        <Navbar onNavigateSection={handleNavigateSection} onSelectService={handleSelectService} />

        {activeView === "home" ? (
          <>
            <HeroSlider />
            <AboutSection />
            <ServicesSection onSelectService={handleSelectService} />
            <PartnersSection />
            <ContactSection />
          </>
        ) : (
          <ServiceDetailsPage service={selectedService} onBack={() => handleNavigateSection("services")} />
        )}

        <ChatBot />
        <FooterSection onNavigateSection={handleNavigateSection} />
      </main>

      {/* Cinematic entry overlays on top — fades away when done, revealing site below */}
      {!entryComplete && (
        <CinematicEntry onComplete={() => setEntryComplete(true)} />
      )}
    </>
  );
}

export default App;