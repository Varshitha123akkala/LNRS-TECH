import React, { useState, useEffect, lazy, Suspense } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Navbar from "./components/layout/Navbar";
import HeroSlider from "./components/hero/HeroSlider";
import ChatBot from "./components/chatbot/ChatBot";
import FooterSection from "./footer/footer";

gsap.registerPlugin(ScrollTrigger);

// Lazy-loaded homepage sections (Below the fold)
const AboutSection = lazy(() => import("./components/about/AboutSection"));
const WhyUsSection = lazy(() => import("./components/whyus/WhyUsSection"));
const ServicesSection = lazy(() => import("./components/services/ServicesSection"));
const PartnersSection = lazy(() => import("./components/partners/PartnersSection"));
const ContactSection = lazy(() => import("./components/contact/ContactSection"));

// Lazy-loaded subpages
const ServiceDetailsPage = lazy(() => import("./components/services/ServiceDetailsPage"));
const CareersPage = lazy(() => import("./components/careers/CareersPage"));
const ContactDetailsPage = lazy(() => import("./components/contact/ContactDetailsPage"));
const SolutionsPage = lazy(() => import("./components/services/SolutionsPage"));

function App() {
  const [activeView, setActiveView] = useState("home"); // "home", "details", "career", "contact-details", "solutions"
  const [selectedService, setSelectedService] = useState(null);
  const [careerTab, setCareerTab] = useState("why-join");

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2, // Extremely smooth scrolling duration
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    window.lenis = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Sync ScrollTrigger with Lenis
    lenis.on("scroll", ScrollTrigger.update);

    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
      window.lenis = null;
    };
  }, []);

  const handleSelectService = (service) => {
    setSelectedService(service);
    setActiveView("details");
    window.lenis?.scrollTo(0, { duration: 0.8 });
  };

  const handleSelectCareerTab = (tabId) => {
    setCareerTab(tabId);
    setActiveView("career");
    window.lenis?.scrollTo(0, { duration: 0.8 });
  };

  const handleNavigateSection = (sectionId) => {
    if (sectionId === "solutions") {
      setActiveView("solutions");
      setSelectedService(null);
      window.lenis?.scrollTo(0, { duration: 0.8 });
      return;
    }
    if (activeView !== "home") {
      setActiveView("home");
      setSelectedService(null);
    }
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        window.lenis?.scrollTo(element, { duration: 1.2 });
      } else if (sectionId === "home") {
        window.lenis?.scrollTo(0, { duration: 1.2 });
      }
    }, 200); // 200ms delay guarantees element is mounted and rendered
  };

  return (
    <>
      {/* Main website — always rendered in background so it's ready instantly */}
      <main className="bg-black text-white">
        <Navbar 
          onNavigateSection={handleNavigateSection} 
          onSelectService={handleSelectService} 
          onSelectCareerTab={handleSelectCareerTab}
          activeView={activeView}
        />

        {activeView === "home" ? (
          <>
            <HeroSlider />
            <Suspense fallback={
              <div className="py-20 w-full flex items-center justify-center bg-black text-[#0f4c81]">
                <div className="animate-pulse text-xs font-semibold uppercase tracking-[0.2em]">Loading Experience...</div>
              </div>
            }>
              <AboutSection />
              <WhyUsSection />
              <ServicesSection 
                onSelectService={handleSelectService} 
                onExploreSolutions={() => { setActiveView("solutions"); window.lenis?.scrollTo(0, { duration: 0.8 }); }}
              />
              <PartnersSection />
              <ContactSection onGetInTouch={() => { setActiveView("contact-details"); window.lenis?.scrollTo(0, { duration: 0.8 }); }} />
            </Suspense>
          </>
        ) : activeView === "details" ? (
          <Suspense fallback={
            <div className="h-screen w-full flex items-center justify-center bg-black text-cyan-400">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-400" />
            </div>
          }>
            <ServiceDetailsPage 
              service={selectedService} 
              onBack={() => {
                if (selectedService?.fromSolutions) {
                  setActiveView("solutions");
                } else {
                  handleNavigateSection("services");
                }
              }} 
            />
          </Suspense>
        ) : activeView === "solutions" ? (
          <Suspense fallback={
            <div className="h-screen w-full flex items-center justify-center bg-black text-cyan-400">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-400" />
            </div>
          }>
            <SolutionsPage 
              onSelectService={handleSelectService} 
              onBack={() => handleNavigateSection("home")} 
            />
          </Suspense>
        ) : activeView === "contact-details" ? (
          <Suspense fallback={
            <div className="h-screen w-full flex items-center justify-center bg-black text-cyan-400">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-400" />
            </div>
          }>
            <ContactDetailsPage onBack={() => handleNavigateSection("contact")} onSelectCareerTab={handleSelectCareerTab} />
          </Suspense>
        ) : (
          <Suspense fallback={
            <div className="h-screen w-full flex items-center justify-center bg-black text-cyan-400">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-400" />
            </div>
          }>
            <CareersPage tab={careerTab} onTabChange={setCareerTab} onBack={() => handleNavigateSection("home")} />
          </Suspense>
        )}

        <ChatBot />
        <FooterSection onNavigateSection={handleNavigateSection} />
      </main>
    </>
  );
}

export default App;