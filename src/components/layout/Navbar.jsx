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
  FaMapMarkerAlt
} from "react-icons/fa";

function Navbar({ onNavigateSection, onSelectService }) {

  const { language } = useLanguage();

  const t = translations[language];

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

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
        ? "bg-slate-950/20 backdrop-blur-md border-b border-white/5" 
        : "bg-transparent border-b border-transparent"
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
          h-20
          md:h-24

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
              h-12
              sm:h-14
              md:h-16
              w-auto
              object-contain
              "
            />
          </div>

          {/* RIGHT NAVIGATION CONTROLS */}
          <div className="flex items-center gap-6 lg:gap-10">
            {/* DESKTOP NAVIGATION */}
            <div
              className="
              hidden
              md:flex
              items-center
              gap-6
              lg:gap-10
              "
            >
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, "home")}
                className="
                text-xs
                lg:text-sm
                uppercase
                tracking-[0.15em]
                text-white
                font-medium
                hover:text-cyan-400
                transition
                duration-300
                "
              >
                {t.nav.home}
              </a>

              <a
                href="#about"
                onClick={(e) => handleNavClick(e, "about")}
                className="
                text-xs
                lg:text-sm
                uppercase
                tracking-[0.15em]
                text-white
                font-medium
                hover:text-cyan-400
                transition
                duration-300
                "
              >
                {t.nav.about}
              </a>

              {/* Services Dropdown */}
              <div className="relative group">
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, "services")}
                  className="
                  text-xs
                  lg:text-sm
                  uppercase
                  tracking-[0.15em]
                  text-white
                  font-medium
                  hover:text-cyan-400
                  transition
                  duration-300
                  flex
                  items-center
                  gap-1
                  "
                >
                  <span>{t.nav.services}</span>
                  <span className="text-[8px] transition-transform duration-300 group-hover:rotate-180">▼</span>
                </a>

                <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-64 bg-slate-950/85 backdrop-blur-xl border border-white/10 rounded-xl shadow-xl py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-1 group-hover:translate-y-0">
                  {t.services.cards.map((service, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        if (onSelectService) {
                          onSelectService(service);
                        }
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-cyan-400 hover:bg-white/5 transition-colors duration-200"
                    >
                      {service.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Partners Dropdown */}
              <div className="relative group">
                <a
                  href="#partners"
                  onClick={(e) => handleNavClick(e, "partners")}
                  className="
                  text-xs
                  lg:text-sm
                  uppercase
                  tracking-[0.15em]
                  text-white
                  font-medium
                  hover:text-cyan-400
                  transition
                  duration-300
                  flex
                  items-center
                  gap-1
                  "
                >
                  <span>{t.nav.partners}</span>
                  <span className="text-[8px] transition-transform duration-300 group-hover:rotate-180">▼</span>
                </a>

                <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-52 bg-slate-950/85 backdrop-blur-xl border border-white/10 rounded-xl shadow-xl py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-1 group-hover:translate-y-0">
                  <a
                    href="https://konnecthere.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-left px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-cyan-400 hover:bg-white/5 transition-colors duration-200"
                  >
                    Konnect Here
                  </a>
                  <a
                    href="https://needs2u.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-left px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-cyan-400 hover:bg-white/5 transition-colors duration-200"
                  >
                    Needs2U
                  </a>
                </div>
              </div>

              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="
                text-xs
                lg:text-sm
                uppercase
                tracking-[0.15em]
                text-white
                font-medium
                hover:text-cyan-400
                transition
                duration-300
                "
              >
                {t.nav.contact}
              </a>
            </div>

            {/* HAMBURGER MENU DRAWER BUTTON */}
            <button
              onClick={() => setDrawerOpen(true)}
              className="
              text-2xl
              text-white
              hover:text-cyan-400
              transition-colors
              duration-300
              cursor-pointer
              relative
              z-20
              md:hidden
              "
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
              className="fixed inset-0 bg-black/60 z-[9998]"
            />

            {/* Slide-out Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 200 }}
              className="fixed top-0 right-0 h-screen w-full md:w-[700px] bg-slate-950/75 backdrop-blur-3xl text-white z-[9999] shadow-2xl flex flex-col md:flex-row overflow-y-auto border-l border-white/10"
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
                    { label: t.nav.home, target: "home", hasPlus: true },
                    { label: t.nav.services, target: "services", hasPlus: true },
                    { label: t.nav.about, target: "about", hasPlus: true },
                    { label: t.nav.partners, target: "partners", hasPlus: true },
                    { label: "Insights", target: "services", hasPlus: true },
                    { label: t.nav.contact, target: "contact", hasPlus: false }
                  ].map((item, idx) => (
                    <div key={idx} className="group flex border-b border-white/10 hover:bg-white/10 transition-colors duration-300">
                      <a
                        href={`#${item.target}`}
                        onClick={(e) => {
                          setDrawerOpen(false);
                          handleNavClick(e, item.target);
                        }}
                        className="flex-grow py-3.5 px-6 md:px-8 text-xl md:text-2xl font-semibold tracking-wider text-white group-hover:text-cyan-400 group-hover:translate-x-1.5 transition-all duration-300 uppercase flex items-center"
                      >
                        {item.label}
                      </a>
                      <div className="w-14 md:w-16 flex items-center justify-center border-l border-white/10">
                        {item.hasPlus && (
                          <span className="text-xl text-slate-400 group-hover:text-cyan-400 group-hover:scale-125 transition-all duration-300 cursor-pointer select-none font-light">
                            +
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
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
                    href="mailto:talentacquisitiongroup@lnrstechnologies.com"
                    className="text-xs font-semibold text-slate-350 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300 break-all leading-normal flex items-center gap-2"
                  >
                    <FaEnvelope className="text-cyan-400 flex-shrink-0" />
                    <span>talentacquisitiongroup@lnrstechnologies.com</span>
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