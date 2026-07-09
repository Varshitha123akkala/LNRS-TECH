import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { translations } from "../../translations/translations";
import {
  FaBars,
  FaTimes,
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaTwitter,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight
} from "react-icons/fa";

function Navbar({ onNavigateSection, onSelectService, onSelectCareerTab, activeView }) {

  const { language } = useLanguage();

  const t = translations[language];

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);

  const isLightMode = activeView !== "home" && !isScrolled;

  const whatWeDoData = {
    technologies: [
      "Programming",
      "AI & Machine Learning",
      "Full Stack",
      "Cloud & DevOps",
      "Cybersecurity",
      "Mobile Development",
      "Testing",
      "SAP"
    ],
    solutions: [
      "Enterprise",
      "HRMS",
      "ERP",
      "AI Solutions",
      "SaaS Products",
      "Digital Transform",
      "CRM",
      "Automation"
    ],
    industries: [
      "Banking",
      "Healthcare",
      "Retail",
      "Manufacturing",
      "Education",
      "Logistics",
      "Real Estate",
      "Government"
    ]
  };

  const navLinkClass = `
    text-xs
    xl:text-sm
    uppercase
    tracking-[0.1em]
    xl:tracking-[0.15em]
    font-bold
    transition-all
    duration-300
    shrink-0
    ${isLightMode ? "text-slate-950 hover:text-blue-600" : (isScrolled ? "text-slate-200 hover:text-cyan-400" : "text-white hover:text-cyan-400 drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.7)]")}
  `;

  const dropdownTriggerClass = `
    text-xs
    xl:text-sm
    uppercase
    tracking-[0.1em]
    xl:tracking-[0.15em]
    font-bold
    transition-all
    duration-300
    flex
    items-center
    gap-1
    bg-transparent
    border-none
    cursor-pointer
    focus:outline-none
    shrink-0
    ${isLightMode ? "text-slate-950 hover:text-blue-600" : (isScrolled ? "text-slate-200 hover:text-cyan-400" : "text-white hover:text-cyan-400 drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.7)]")}
  `;

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (!e.target.closest(".nav-dropdown-container")) {
        setActiveDropdown(null);
      }
    };
    window.addEventListener("click", handleOutsideClick);
    return () => window.removeEventListener("click", handleOutsideClick);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [drawerOpen]);

  const handleNavClick = (e, targetId) => {
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(targetId);
    }
  };

  return (

    <nav
      className={`
      fixed
      top-0
      left-0
      w-full
      z-50
      transition-all
      duration-500
      ${isScrolled
          ? "bg-slate-950/85 backdrop-blur-md border-b border-white/10 shadow-lg"
          : (isLightMode 
              ? "bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm"
              : "bg-gradient-to-b from-slate-950/80 via-slate-950/40 to-transparent")
        }
      `}
    >

      <div
        className="
        w-full

        px-4
        sm:px-6
        lg:px-16
        "
      >

        <div
          className="
          h-16
          lg:h-20

          flex
          items-center
          justify-between
          "
        >

          {/* LOGO */}
          <div
            onClick={(e) => handleNavClick(e, "home")}
            className="
            flex
            items-center
            cursor-pointer
            flex-shrink-0
            relative
            z-20
            "
          >
            <img
              src="/images/lnrs logo.png"
              alt="LNRS Technologies"
              className="
              h-9
              sm:h-11
              lg:h-13
              w-auto
              object-contain
              "
            />
          </div>

          {/* RIGHT NAVIGATION CONTROLS */}
          <div className="flex items-center gap-4 lg:gap-6 xl:gap-8">
            {/* DESKTOP NAVIGATION */}
            <div
              className="
              hidden
              lg:flex
              items-center
              gap-4
              xl:gap-8
              "
            >
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, "home")}
                className={navLinkClass}
              >
                {t.nav.home}
              </a>

              <a
                href="#about"
                onClick={(e) => handleNavClick(e, "about")}
                className={navLinkClass}
              >
                {t.nav.about}
              </a>

              {/* What We Do Dropdown */}
              <div className="relative nav-dropdown-container">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveDropdown(activeDropdown === "what-we-do" ? null : "what-we-do");
                  }}
                  className={dropdownTriggerClass}
                >
                  <span>What We Do</span>
                  <span className={`text-[8px] transition-transform duration-300 ${activeDropdown === "what-we-do" ? "rotate-180" : ""}`}>▼</span>
                </button>

                <div 
                  className={`absolute left-1/2 -translate-x-1/2 mt-2 w-[520px] lg:w-[620px] bg-white border border-slate-200 rounded-none shadow-2xl p-6 z-50 transition-all duration-300 transform ${
                    activeDropdown === "what-we-do" 
                      ? "opacity-100 visible translate-y-0" 
                      : "opacity-0 invisible translate-y-1"
                  }`}
                >
                  <div className="grid grid-cols-3 gap-6 text-left" style={{ color: "#0f172a" }}>
                    {/* Technologies Column */}
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 border-b border-slate-100 pb-2 mb-3">
                        Technologies
                      </h4>
                      <div className="flex flex-col gap-1.5">
                        {whatWeDoData.technologies.map((item, idx) => (
                          <span 
                            key={idx} 
                            className="text-xs text-slate-600 hover:text-blue-600 font-semibold hover:translate-x-1 transition-all duration-200 cursor-pointer"
                            onClick={() => { setActiveDropdown(null); onNavigateSection && onNavigateSection("solutions"); }}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Solutions Column */}
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 border-b border-slate-100 pb-2 mb-3">
                        Solutions
                      </h4>
                      <div className="flex flex-col gap-1.5">
                        {whatWeDoData.solutions.map((item, idx) => (
                          <span 
                            key={idx} 
                            className="text-xs text-slate-600 hover:text-blue-600 font-semibold hover:translate-x-1 transition-all duration-200 cursor-pointer"
                            onClick={() => { setActiveDropdown(null); onNavigateSection && onNavigateSection("solutions"); }}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Industries Column */}
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 border-b border-slate-100 pb-2 mb-3">
                        Industries
                      </h4>
                      <div className="flex flex-col gap-1.5">
                        {whatWeDoData.industries.map((item, idx) => (
                          <span 
                            key={idx} 
                            className="text-xs text-slate-600 hover:text-blue-600 font-semibold hover:translate-x-1 transition-all duration-200 cursor-pointer"
                            onClick={() => { setActiveDropdown(null); onNavigateSection && onNavigateSection("solutions"); }}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Partners Dropdown */}
              <div className="relative nav-dropdown-container">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveDropdown(activeDropdown === "partners" ? null : "partners");
                  }}
                  className={dropdownTriggerClass}
                >
                  <span>{t.nav.partners}</span>
                  <span className={`text-[8px] transition-transform duration-300 ${activeDropdown === "partners" ? "rotate-180" : ""}`}>▼</span>
                </button>

                <div 
                  className={`absolute left-1/2 -translate-x-1/2 mt-2 w-52 bg-white border border-slate-200 rounded-none shadow-2xl py-2 z-50 transition-all duration-300 transform ${
                    activeDropdown === "partners" 
                      ? "opacity-100 visible translate-y-0" 
                      : "opacity-0 invisible translate-y-1"
                  }`}
                  style={{ color: "#0f172a" }}
                >
                  <a
                    href="https://konnecthere.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setActiveDropdown(null)}
                    className="block text-left px-4 py-2.5 text-xs font-bold text-slate-600 hover:text-blue-600 hover:bg-slate-50 transition-colors duration-200"
                  >
                    Konnect Here
                  </a>
                  <a
                    href="https://needs2u.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setActiveDropdown(null)}
                    className="block text-left px-4 py-2.5 text-xs font-bold text-slate-600 hover:text-blue-600 hover:bg-slate-50 transition-colors duration-200"
                  >
                    Needs2U
                  </a>
                </div>
              </div>

              {/* Careers Dropdown */}
              <div className="relative nav-dropdown-container">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveDropdown(activeDropdown === "career" ? null : "career");
                  }}
                  className={dropdownTriggerClass}
                >
                  <span>Careers</span>
                  <span className={`text-[8px] transition-transform duration-300 ${activeDropdown === "career" ? "rotate-180" : ""}`}>▼</span>
                </button>

                <div 
                  className={`absolute left-1/2 -translate-x-1/2 mt-2 w-[720px] lg:w-[940px] xl:w-[1100px] bg-white border border-slate-200 rounded-none shadow-2xl p-8 z-50 transition-all duration-300 transform ${
                    activeDropdown === "career" 
                      ? "opacity-100 visible translate-y-0" 
                      : "opacity-0 invisible translate-y-1"
                  }`}
                  style={{ color: "#0f172a" }}
                >
                  <div className="grid grid-cols-12 gap-8 text-left">
                    {/* Left Side (5 columns wide, direct layout) */}
                    <div className="col-span-5 pr-8 flex flex-col justify-between border-r border-slate-100">
                      <div>
                        <span className="text-[9px] font-black uppercase tracking-[0.25em] text-blue-600 block mb-2">LNRS Academy</span>
                        <h3 className="text-lg lg:text-xl font-extrabold text-slate-950 leading-snug tracking-tight mb-3">
                          Careers at LNRS Technologies
                        </h3>
                        <p className="text-[11px] text-slate-600 font-medium leading-relaxed mb-4">
                          Join a team that builds innovative software, AI-powered solutions, cloud platforms, and next-generation digital products. At LNRS, you'll collaborate on real-world projects, learn continuously, and grow alongside experienced professionals.
                        </p>
                      </div>
                      <div className="pt-2">
                        <button 
                          onClick={() => {
                            setActiveDropdown(null);
                            onSelectCareerTab("why-join");
                          }}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-none bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md cursor-pointer transition-colors border-0"
                        >
                          Explore Careers <FaArrowRight className="text-[10px]" />
                        </button>
                      </div>
                    </div>

                    {/* Right Side (7 columns wide, split into 4 columns of categories) */}
                    <div className="col-span-7 grid grid-cols-4 gap-4">
                      {/* Column 1: Join LNRS */}
                      <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 border-b border-slate-100 pb-2 mb-3">
                          Join LNRS
                        </h4>
                        <div className="flex flex-col gap-2.5">
                          {[
                            { label: "Why Join LNRS", tab: "why-join" },
                            { label: "Internship Program", tab: "internship" },
                            { label: "Freshers Program", tab: "freshers" },
                            { label: "Experienced Professionals", tab: "experienced" }
                          ].map((item, idx) => (
                            <span 
                              key={idx} 
                              className="text-xs text-slate-600 hover:text-blue-600 font-semibold cursor-pointer transition-colors"
                              onClick={() => {
                                setActiveDropdown(null);
                                onSelectCareerTab(item.tab);
                              }}
                            >
                              {item.label}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Column 2: Life at LNRS */}
                      <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 border-b border-slate-100 pb-2 mb-3">
                          Life at LNRS
                        </h4>
                        <div className="flex flex-col gap-2.5">
                          {[
                            { label: "Company Culture", tab: "culture" },
                            { label: "Learning & Development", tab: "learning" },
                            { label: "Employee Benefits", tab: "benefits" },
                            { label: "Team Collaboration", tab: "team-collaboration" },
                            { label: "Innovation at LNRS", tab: "innovation" },
                            { label: "Work Environment", tab: "work-environment" }
                          ].map((item, idx) => (
                            <span 
                              key={idx} 
                              className="text-xs text-slate-600 hover:text-blue-600 font-semibold cursor-pointer transition-colors"
                              onClick={() => {
                                setActiveDropdown(null);
                                onSelectCareerTab(item.tab);
                              }}
                            >
                              {item.label}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Column 3: Hiring Journey */}
                      <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 border-b border-slate-100 pb-2 mb-3">
                          Hiring Journey
                        </h4>
                        <div className="flex flex-col gap-2.5">
                          {[
                            { label: "Recruitment Process", tab: "recruitment" },
                            { label: "Interview Process", tab: "interview" },
                            { label: "Technical Assessment", tab: "assessment" },
                            { label: "HR Discussion", tab: "hr-discussion" },
                            { label: "Offer & Onboarding", tab: "onboarding" },
                            { label: "Frequently Asked Questions", tab: "faq" }
                          ].map((item, idx) => (
                            <span 
                              key={idx} 
                              className="text-xs text-slate-600 hover:text-blue-600 font-semibold cursor-pointer transition-colors"
                              onClick={() => {
                                setActiveDropdown(null);
                                onSelectCareerTab(item.tab);
                              }}
                            >
                              {item.label}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Column 4: Explore */}
                      <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 border-b border-slate-100 pb-2 mb-3">
                          Explore
                        </h4>
                        <div className="flex flex-col gap-2.5">
                          {[
                            { label: "Employee Stories", tab: "stories" },
                            { label: "Our Technology Teams", tab: "tech-teams" },
                            { label: "Career Growth", tab: "career-growth" },
                            { label: "Contact HR", tab: "contact-hr" }
                          ].map((item, idx) => (
                            <span 
                              key={idx} 
                              className="text-xs text-slate-600 hover:text-blue-600 font-semibold cursor-pointer transition-colors"
                              onClick={() => {
                                setActiveDropdown(null);
                                onSelectCareerTab(item.tab);
                              }}
                            >
                              {item.label}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className={navLinkClass}
              >
                {t.nav.contact}
              </a>


            </div>

            {/* HAMBURGER MENU DRAWER BUTTON */}
            <button
              onClick={() => setDrawerOpen(true)}
              className={`
              text-2xl
              transition-colors
              duration-300
              cursor-pointer
              relative
              z-20
              lg:hidden
              ${isLightMode ? "text-slate-950 hover:text-blue-600" : (isScrolled ? "text-white hover:text-cyan-400" : "text-white/95 hover:text-cyan-400")}
              `}
              aria-label="Open side menu"
            >
              <FaBars />
            </button>
          </div>

        </div>

      </div>

      {/* SIDEBAR DRAWER OVERLAY */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-black/60 z-[9998] touch-none"
            />

            {/* Slide-out Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 200 }}
              className="fixed top-0 right-0 h-screen w-full md:w-[700px] bg-slate-950/75 backdrop-blur-3xl text-white z-[9999] shadow-2xl flex flex-col md:flex-row overflow-y-auto border-l border-white/10 overscroll-contain"
            >
              {/* Close Button (top right) */}
              <button
                onClick={() => setDrawerOpen(false)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full border border-white/10 hover:border-cyan-400 hover:text-cyan-400 flex items-center justify-center transition-colors duration-300 z-50 text-slate-400 cursor-pointer"
              >
                <FaTimes />
              </button>

              {/* LEFT SIDE: Navigation Links (60% width on desktop) */}
              <div className="flex-1 flex flex-col justify-start pt-6 md:pt-8 bg-transparent border-r border-white/10">
                <div className="border-t border-white/10 w-full">
                  {[
                    { label: t.nav.home, target: "home", hasPlus: false },
                    { label: "What We Do", target: "what-we-do", hasPlus: true },
                    { label: t.nav.about, target: "about", hasPlus: false },
                    { label: "Careers", target: "career", hasPlus: true },
                    { label: t.nav.partners, target: "partners", hasPlus: true },
                    { label: t.nav.contact, target: "contact", hasPlus: false }
                  ].map((item, idx) => {
                    const isDropdownOpen = mobileDropdown === item.target;
                    
                    return (
                      <div key={idx} className="flex flex-col border-b border-white/10">
                        <div className="group flex hover:bg-white/5 transition-colors duration-300">
                          {item.hasPlus ? (
                            <button
                              onClick={() => setMobileDropdown(isDropdownOpen ? null : item.target)}
                              className="flex-grow text-left py-3.5 px-6 md:px-8 text-xl md:text-2xl font-semibold tracking-wider text-white group-hover:text-cyan-400 uppercase flex items-center justify-between border-0 bg-transparent cursor-pointer"
                            >
                              <span>{item.label}</span>
                            </button>
                          ) : (
                            <a
                              href={`#${item.target}`}
                              onClick={(e) => {
                                setDrawerOpen(false);
                                handleNavClick(e, item.target);
                              }}
                              className="flex-grow py-3.5 px-6 md:px-8 text-xl md:text-2xl font-semibold tracking-wider text-white group-hover:text-cyan-400 group-hover:translate-x-1.5 transition-all duration-300 uppercase"
                            >
                              {item.label}
                            </a>
                          )}
                          <div 
                            className="w-14 md:w-16 flex items-center justify-center border-l border-white/10 cursor-pointer"
                            onClick={() => {
                              if (item.hasPlus) {
                                setMobileDropdown(isDropdownOpen ? null : item.target);
                              } else {
                                setDrawerOpen(false);
                                handleNavClick(null, item.target);
                              }
                            }}
                          >
                            {item.hasPlus && (
                              <span className={`text-xl text-slate-400 group-hover:text-cyan-400 transition-all duration-300 cursor-pointer select-none font-light ${isDropdownOpen ? "rotate-45 text-cyan-400" : ""}`}>
                                +
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Collapsible dropdown lists */}
                        <AnimatePresence>
                          {isDropdownOpen && item.target === "what-we-do" && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden bg-slate-900/50 px-6 py-4 space-y-4 text-left"
                            >
                              <div>
                                <h5 className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-cyan-400 mb-2">Technologies</h5>
                                <div className="grid grid-cols-2 gap-y-1.5 gap-x-4">
                                  {whatWeDoData.technologies.map((x, i) => (
                                    <span 
                                      key={i} 
                                      className="text-[11px] text-slate-300 font-medium hover:text-cyan-400 cursor-pointer transition-colors"
                                      onClick={() => { setDrawerOpen(false); onNavigateSection && onNavigateSection("solutions"); }}
                                    >
                                      {x}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <h5 className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-cyan-400 mb-2">Solutions</h5>
                                <div className="grid grid-cols-2 gap-y-1.5 gap-x-4">
                                  {whatWeDoData.solutions.map((x, i) => (
                                    <span 
                                      key={i} 
                                      className="text-[11px] text-slate-300 font-medium hover:text-cyan-400 cursor-pointer transition-colors"
                                      onClick={() => { setDrawerOpen(false); onNavigateSection && onNavigateSection("solutions"); }}
                                    >
                                      {x}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <h5 className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-cyan-400 mb-2">Industries</h5>
                                <div className="grid grid-cols-2 gap-y-1.5 gap-x-4">
                                  {whatWeDoData.industries.map((x, i) => (
                                    <span 
                                      key={i} 
                                      className="text-[11px] text-slate-300 font-medium hover:text-cyan-400 cursor-pointer transition-colors"
                                      onClick={() => { setDrawerOpen(false); onNavigateSection && onNavigateSection("solutions"); }}
                                    >
                                      {x}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}



                          {isDropdownOpen && item.target === "partners" && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden bg-slate-900/50 px-6 py-3 space-y-2 flex flex-col align-start text-left"
                            >
                              <a
                                href="https://konnecthere.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setDrawerOpen(false)}
                                className="text-xs font-semibold text-slate-300 hover:text-cyan-400 transition-colors"
                              >
                                Konnect Here
                              </a>
                              <a
                                href="https://needs2u.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setDrawerOpen(false)}
                                className="text-xs font-semibold text-slate-300 hover:text-cyan-400 transition-colors"
                              >
                                Needs2U
                              </a>
                            </motion.div>
                          )}

                          {isDropdownOpen && item.target === "career" && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden bg-slate-900/50 px-6 py-4 space-y-4 text-left max-h-[60vh] overflow-y-auto"
                            >
                              <div>
                                <h5 className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-cyan-400 mb-2">Join LNRS</h5>
                                <div className="flex flex-col gap-2">
                                  {[
                                    { label: "Why Join LNRS", tab: "why-join" },
                                    { label: "Internship Program", tab: "internship" },
                                    { label: "Freshers Program", tab: "freshers" },
                                    { label: "Experienced Professionals", tab: "experienced" }
                                  ].map((x, i) => (
                                    <span 
                                      key={i} 
                                      className="text-xs text-slate-300 font-semibold cursor-pointer hover:text-cyan-400 transition-colors"
                                      onClick={() => {
                                        setDrawerOpen(false);
                                        onSelectCareerTab(x.tab);
                                      }}
                                    >
                                      {x.label}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <h5 className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-cyan-400 mb-2">Life at LNRS</h5>
                                <div className="flex flex-col gap-2">
                                  {[
                                    { label: "Company Culture", tab: "culture" },
                                    { label: "Learning & Development", tab: "learning" },
                                    { label: "Employee Benefits", tab: "benefits" },
                                    { label: "Team Collaboration", tab: "team-collaboration" },
                                    { label: "Innovation at LNRS", tab: "innovation" },
                                    { label: "Work Environment", tab: "work-environment" }
                                  ].map((x, i) => (
                                    <span 
                                      key={i} 
                                      className="text-xs text-slate-300 font-semibold cursor-pointer hover:text-cyan-400 transition-colors"
                                      onClick={() => {
                                        setDrawerOpen(false);
                                        onSelectCareerTab(x.tab);
                                      }}
                                    >
                                      {x.label}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <h5 className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-cyan-400 mb-2">Hiring Journey</h5>
                                <div className="flex flex-col gap-2">
                                  {[
                                    { label: "Recruitment Process", tab: "recruitment" },
                                    { label: "Interview Process", tab: "interview" },
                                    { label: "Technical Assessment", tab: "assessment" },
                                    { label: "HR Discussion", tab: "hr-discussion" },
                                    { label: "Offer & Onboarding", tab: "onboarding" },
                                    { label: "Frequently Asked Questions", tab: "faq" }
                                  ].map((x, i) => (
                                    <span 
                                      key={i} 
                                      className="text-xs text-slate-300 font-semibold cursor-pointer hover:text-cyan-400 transition-colors"
                                      onClick={() => {
                                        setDrawerOpen(false);
                                        onSelectCareerTab(x.tab);
                                      }}
                                    >
                                      {x.label}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <h5 className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-cyan-400 mb-2">Explore</h5>
                                <div className="flex flex-col gap-2">
                                  {[
                                    { label: "Employee Stories", tab: "stories" },
                                    { label: "Our Technology Teams", tab: "tech-teams" },
                                    { label: "Career Growth", tab: "career-growth" },
                                    { label: "Contact HR", tab: "contact-hr" }
                                  ].map((x, i) => (
                                    <span 
                                      key={i} 
                                      className="text-xs text-slate-300 font-semibold cursor-pointer hover:text-cyan-400 transition-colors"
                                      onClick={() => {
                                        setDrawerOpen(false);
                                        onSelectCareerTab(x.tab);
                                      }}
                                    >
                                      {x.label}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}


                </div>
              </div>

              {/* RIGHT SIDE: Details (40% width on desktop) */}
              <div className="w-full md:w-[280px] bg-slate-900/40 p-8 md:p-10 flex flex-col justify-start pt-6 md:pt-8 gap-8 text-left">
                {/* Address Section */}
                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                    Address
                  </h4>
                  <p className="text-sm font-semibold text-slate-300 leading-relaxed flex items-start gap-2">
                    <FaMapMarkerAlt className="text-cyan-400 mt-1 flex-shrink-0" />
                    <span>Hyderabad</span>
                  </p>
                </div>

                {/* Social Media Section */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                    Social Media
                  </h4>
                  <div className="flex flex-col gap-2.5">
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-slate-400 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300 flex items-center gap-2"
                    >
                      <FaLinkedinIn className="text-slate-500" /> LinkedIn
                    </a>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-slate-400 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300 flex items-center gap-2"
                    >
                      <FaInstagram className="text-slate-500" /> Instagram
                    </a>
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-slate-400 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300 flex items-center gap-2"
                    >
                      <FaTwitter className="text-slate-500" /> (X) Twitter
                    </a>
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-slate-400 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300 flex items-center gap-2"
                    >
                      <FaFacebookF className="text-slate-500" /> Facebook
                    </a>
                  </div>
                </div>

                {/* Contact Us Section */}
                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                    Contact Us
                  </h4>
                  <a
                    href="mailto:info@lnrstechnologies.com"
                    className="text-xs font-semibold text-slate-350 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300 break-all leading-normal flex items-center gap-2"
                  >
                    <FaEnvelope className="text-cyan-400 flex-shrink-0" />
                    <span>info@lnrstechnologies.com</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </nav>

  );
}

export default Navbar;