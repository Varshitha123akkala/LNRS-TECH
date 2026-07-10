import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaArrowRight } from "react-icons/fa";
import "./WhyUsSection.css";

gsap.registerPlugin(ScrollTrigger);

// ================= STAT COUNTER COMPONENT =================

// ================= MAGNETIC HOVER BUTTON =================
function MagneticButton({ children, className, onClick }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    // 35% magnetic force
    setPosition({ x: x * 0.35, y: y * 0.35 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
      onClick={onClick}
      className={className}
      style={{ cursor: "pointer" }}
    >
      {children}
    </motion.button>
  );
}

// ================= MAIN WHYUSSECTION COMPONENT =================
function WhyUsSection() {
  const containerRef = useRef(null);
  
  // Desktop refs
  const imageContainerRef = useRef(null);
  const imageRef = useRef(null);
  const stage1ContentRef = useRef(null);
  const rightContentRef = useRef(null);
  const pinRef = useRef(null);
  

  // Mobile scroll tracking
  const mobileRef = useRef(null);
  const mobileInView = useInView(mobileRef, { once: true, margin: "-100px" });

  const headingText = "Engineering Innovation. Delivering Business Value.";
  const words = headingText.split(" ");

  const capabilities = [
    "Artificial Intelligence",
    "Enterprise Software",
    "Cloud Engineering",
    "Cybersecurity",
    "Digital Transformation",
    "Product Engineering",
    "DevOps & Automation",
    "Mobile & Web Applications",
    "Data Analytics",
    "IT Consulting"
  ];


  // GSAP desktop pin & shrink animation using gsap.matchMedia for safe unmounting
  useEffect(() => {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=120%",
          pin: pinRef.current,
          scrub: 0.5,
          invalidateOnRefresh: true,
        }
      });

      // 1. Fade out Stage 1 content immediately
      tl.to(stage1ContentRef.current, {
        opacity: 0,
        y: -60,
        duration: 0.2,
        ease: "power2.out"
      }, 0);

      // 2. Shrink image container & slide left (2x faster, 0.5s duration)
      tl.to(imageContainerRef.current, {
        width: "38%",
        left: "6%",
        height: "calc(100vh - 160px)",
        borderRadius: "24px",
        boxShadow: "0 25px 60px -15px rgba(15, 23, 42, 0.15)",
        duration: 0.5,
        ease: "power2.inOut"
      }, 0.05);

      // 3. Zoom the inner image slightly
      tl.to(imageRef.current, {
        scale: 1.1,
        duration: 0.5,
        ease: "power2.inOut"
      }, 0.05);

      // 4. Reveal right content wrapper
      tl.to(rightContentRef.current, {
        opacity: 1,
        x: 0,
        pointerEvents: "auto",
        duration: 0.35,
        ease: "power2.out"
      }, 0.15);

      // 5. Staggered reveal of header words
      const wordElements = rightContentRef.current.querySelectorAll(".word-reveal");
      if (wordElements.length > 0) {
        tl.to(wordElements, {
          y: 0,
          opacity: 1,
          stagger: 0.015,
          duration: 0.35,
          ease: "power2.out"
        }, 0.25);
      }

      // 6. Staggered reveal of other right side details
      const rightDetails = rightContentRef.current.querySelectorAll(".fade-up-item");
      if (rightDetails.length > 0) {
        tl.to(rightDetails, {
          y: 0,
          opacity: 1,
          stagger: 0.03,
          duration: 0.3,
          ease: "power2.out"
        }, 0.35);
      }

      // 7. Ability chips stagger up
      const chips = rightContentRef.current.querySelectorAll(".capability-chip");
      if (chips.length > 0) {
        tl.to(chips, {
          y: 0,
          opacity: 1,
          stagger: 0.01,
          duration: 0.3,
          ease: "power2.out"
        }, 0.45);
      }

      // 9. CTA button reveal
      const ctaBtn = rightContentRef.current.querySelector(".cta-btn-wrap");
      if (ctaBtn) {
        tl.to(ctaBtn, {
          y: 0,
          opacity: 1,
          duration: 0.3,
          ease: "power3.out"
        }, 0.55);
      }
    });

    return () => mm.revert();
  }, []);

  // Handle CTA Click
  const handleScrollToContact = () => {
    const contact = document.getElementById("contact");
    if (contact) {
      window.lenis?.scrollTo(contact, { duration: 1.2 });
    }
  };

  return (
    <section 
      ref={containerRef} 
      id="why-choose-us" 
      className="why-us-bg w-full relative select-none"
    >
      {/* Decorative Premium Background Grid Elements */}
      <div className="blueprint-grid" />
      <div className="dotted-pattern" />
      
      {/* SVG Wave lines */}
      <svg className="wave-lines-overlay" viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M-100,200 C300,50 600,450 1000,250 C1200,150 1400,200 1600,150" stroke="rgba(37, 99, 235, 0.04)" strokeWidth="2" fill="none" />
        <path d="M-50,300 C350,150 550,550 950,350 C1150,250 1350,300 1550,250" stroke="rgba(37, 99, 235, 0.03)" strokeWidth="2" fill="none" />
      </svg>

      {/* ======================================================== */}
      {/* DESKTOP VIEW: GSAP PINNED INTERACTIVE SPLIT SCROLL (>= 1024px) */}
      {/* ======================================================== */}
      <div 
        ref={pinRef}
        className="hidden lg:flex w-full h-screen relative items-center overflow-hidden z-10 px-4 sm:px-6 lg:px-16"
      >
        
        {/* Centered Image Container - Shrinks and Slides Left on Scroll */}
        <div 
          ref={imageContainerRef}
          className="absolute left-[6%] top-[120px] h-[calc(100vh-160px)] w-[88%] z-20 rounded-[24px] overflow-hidden transition-shadow"
          style={{ willChange: "width, left, height, border-radius" }}
        >
          {/* Cinematic dark overlay for Stage 1 readability */}
          <div className="absolute inset-0 bg-slate-950/25 z-10 pointer-events-none" />
          
          {/* Main Background Image */}
          <img 
            ref={imageRef}
            src="/images/glass_building.png"
            alt="Corporate operations and engineering"
            className="w-full h-full object-cover object-center"
            style={{ transform: "scale(1)", willChange: "transform" }}
            loading="lazy"
          />
        </div>

        {/* STAGE 1: Centered Overlay Content - Fades out on Scroll */}
        <div 
          ref={stage1ContentRef}
          className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-8 z-30 pointer-events-none max-w-4xl mx-auto h-screen"
          style={{ willChange: "opacity, transform" }}
        >
          <span className="text-[11px] font-extrabold uppercase tracking-[0.4em] text-cyan-400 mb-6 drop-shadow-md select-none">
            WHY CHOOSE LNRS
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[1.05] tracking-tight mb-8 select-none">
            Engineering Innovation.<br />Delivering Business Value.
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-slate-100 max-w-2xl leading-relaxed drop-shadow-sm font-medium">
            LNRS Technologies builds enterprise software, AI-powered solutions, cloud-native platforms, and digital transformation services that help organizations scale confidently.
          </p>
        </div>

        {/* STAGE 2: Right side Content Panel - Fades/Slides in on Scroll */}
        <div 
          ref={rightContentRef}
          className="absolute left-[48%] w-[46%] top-[120px] h-[calc(100vh-160px)] flex flex-col justify-start z-10 opacity-0 pointer-events-none text-left"
          style={{ willChange: "opacity, transform" }}
        >
          {/* Label */}
          <span className="text-[11px] font-extrabold uppercase tracking-[0.35em] text-blue-600 mb-3 block select-none">
            WHY CHOOSE LNRS
          </span>

          {/* Title with Mask Word Reveal */}
          <h2 className="text-2xl lg:text-3xl font-extrabold leading-[1.1] tracking-tight text-slate-900 mb-4 flex flex-wrap">
            {words.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden mr-2.5 py-0.5">
                <span className="word-reveal inline-block translate-y-[110%] opacity-0">
                  {word}
                </span>
              </span>
            ))}
          </h2>

          {/* Description */}
          <p className="fade-up-item translate-y-8 opacity-0 text-sm xl:text-base text-slate-600 font-medium leading-relaxed mb-4 max-w-xl">
            We combine deep technical expertise, enterprise-grade engineering, and AI-powered innovation to deliver secure, scalable, and future-ready digital solutions that accelerate business growth.
          </p>

          {/* Capability Chips Wrapper */}
          <div className="flex flex-wrap gap-2.5 mb-5 max-w-xl">
            {capabilities.map((chip, idx) => (
              <div
                key={idx}
                className="capability-chip translate-y-6 opacity-0 chip-glow bg-white text-slate-800 text-[11px] font-bold py-2 px-4 rounded-full select-none"
                style={{ willChange: "opacity, transform" }}
              >
                {chip}
              </div>
            ))}
          </div>


          {/* Primary CTA */}
          <div className="cta-btn-wrap translate-y-8 opacity-0">
            <MagneticButton 
              onClick={handleScrollToContact}
              className="inline-flex items-center gap-3.5 px-7 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm shadow-lg shadow-blue-500/15 hover:shadow-blue-500/25 transition-all group border-0"
            >
              Explore Our Expertise
              <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1.5" />
            </MagneticButton>
          </div>
        </div>

      </div>

      {/* ======================================================== */}
      {/* MOBILE & TABLET VIEW: STACKED STANDARD FLOW (< 1024px)   */}
      {/* ======================================================== */}
      <div ref={mobileRef} className="lg:hidden w-full py-16 px-6 relative z-10 flex flex-col gap-10">
        
        {/* Mobile Top Card: Image + Stage 1 Overlay */}
        <div className="w-full rounded-2xl overflow-hidden shadow-lg relative h-[45vh] sm:h-[50vh]">
          <div className="absolute inset-0 bg-slate-950/35 z-10 pointer-events-none" />
          <img 
            src="/images/glass_building.png"
            alt="Corporate operations and engineering"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center text-white p-6 pointer-events-none">
            <span className="text-[9px] font-extrabold uppercase tracking-[0.3em] text-cyan-400 mb-3">
              WHY CHOOSE LNRS
            </span>
            <h2 className="text-2xl sm:text-3xl font-black leading-tight mb-4">
              Engineering Innovation.<br />Delivering Business Value.
            </h2>
            <p className="text-xs sm:text-sm text-slate-100 max-w-md leading-relaxed">
              LNRS Technologies builds enterprise software, AI-powered solutions, cloud-native platforms, and digital transformation services.
            </p>
          </div>
        </div>

        {/* Mobile Bottom Content Block */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={mobileInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col text-left"
        >
          <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-blue-600 mb-2">
            CAPABILITIES & VALUE
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold leading-snug text-slate-900 mb-4">
            We combine deep technical expertise and AI innovation to accelerate business growth.
          </h2>
          <p className="text-sm text-slate-600 font-medium leading-relaxed mb-6">
            Our secure, scalable, and future-ready digital solutions are built to solve real enterprise challenges, improve workflow efficiency, and drive technological leadership.
          </p>

          {/* Chips Wrap */}
          <div className="flex flex-wrap gap-2 mb-8">
            {capabilities.map((chip, idx) => (
              <div
                key={idx}
                className="bg-white text-slate-800 border border-slate-100 text-[10px] font-bold py-2 px-3 rounded-full chip-glow"
              >
                {chip}
              </div>
            ))}
          </div>


          {/* Mobile CTA */}
          <div>
            <button 
              onClick={handleScrollToContact}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs shadow-md shadow-blue-500/15"
            >
              Explore Our Expertise
              <FaArrowRight className="text-xs" />
            </button>
          </div>

        </motion.div>
      </div>

    </section>
  );
}

export default WhyUsSection;
