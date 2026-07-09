import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt
} from "react-icons/fa";

// ================= FUTURISTIC CANVAS ECOSYSTEM BACKGROUND =================
const driftPointsFooter = [
  { size: 3, left: 12, top: 20, dx: 35, dy: -60, duration: 16, color: "#22d3ee" },
  { size: 4, left: 30, top: 65, dx: -20, dy: -40, duration: 20, color: "#a855f7" },
  { size: 2, left: 75, top: 15, dx: 25, dy: -70, duration: 14, color: "#22d3ee" },
  { size: 5, left: 22, top: 80, dx: -15, dy: -50, duration: 24, color: "#a855f7" },
  { size: 3, left: 88, top: 70, dx: 20, dy: -35, duration: 18, color: "#22d3ee" },
  { size: 4, left: 50, top: 40, dx: -25, dy: -55, duration: 22, color: "#a855f7" },
];

function EcosystemBackground() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {/* Holographic glowing hubs */}
      <div className="absolute -top-1/4 -left-1/4 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute -bottom-1/4 -right-1/4 w-[700px] h-[700px] bg-purple-600/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-[300px] h-[300px] bg-indigo-500/3 rounded-full blur-[100px] pointer-events-none" />
    </div>
  );
}

// Removed unused LogoCommandCenter
// ================= MAGNETIC NAVIGATION LINKS =================
function MagneticNavLink({ href, onClick, children }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    // Subtle magnetic attraction factor
    setPos({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setPos({ x: 0, y: 0 });
    setHovered(false);
  };

  const isButton = onClick !== undefined;
  const Element = isButton ? "button" : "a";

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 180, damping: 15 }}
      className="w-fit"
    >
      <Element
        href={isButton ? undefined : href}
        onClick={onClick}
        className="block text-slate-400 hover:text-cyan-400 font-medium text-sm md:text-base transition-colors duration-300 relative py-1 focus:outline-none text-left bg-transparent border-none cursor-pointer"
      >
        {children}
        {/* Light trail underline */}
        <span
          className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full transition-all duration-300 origin-left ${hovered ? "w-full scale-x-100 opacity-100 shadow-[0_0_8px_#22d3ee]" : "w-0 scale-x-0 opacity-0"
            }`}
        />
      </Element>
    </motion.div>
  );
}

// ================= CO-BRANDED SOCIAL PORTAL NODE =================
function SocialPortalNode({ href, icon: Icon, label, brandColor }) {
  const [hovered, setHovered] = useState(false);
  const [rippling, setRippling] = useState(false);

  const handleClick = () => {
    setRippling(true);
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleClick}
      className="relative w-11 h-11 rounded-full flex items-center justify-center bg-[#0d1b3e] border transition-all duration-300 overflow-visible group"
      style={{
        borderColor: hovered ? brandColor : "rgba(255, 255, 255, 0.1)"
      }}
      aria-label={label}
    >
      {/* Concentric expanding ripples - triggers ONLY when clicked */}
      <AnimatePresence>
        {rippling && (
          <motion.span
            initial={{ scale: 0.9, opacity: 0.8 }}
            animate={{ scale: 1.6, opacity: 0 }}
            exit={{ scale: 1.8, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{ borderColor: brandColor }}
            className="absolute inset-0 rounded-full border-2 pointer-events-none"
            onAnimationComplete={() => setRippling(false)}
          />
        )}
      </AnimatePresence>

      {/* Ambient hover color glow background */}
      <div 
        className="absolute inset-0 rounded-full transition-opacity duration-300 blur-[6px] pointer-events-none"
        style={{
          backgroundColor: brandColor,
          opacity: hovered ? 0.15 : 0
        }}
      />

      {/* Social Icon with spring bounce */}
      <motion.div
        animate={hovered ? { scale: 1.15, rotate: [0, -8, 8, 0] } : { scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 350, damping: 12 }}
        className="relative z-20 text-base transition-colors duration-300"
        style={{
          color: hovered ? brandColor : "#cbd5e1"
        }}
      >
        <Icon />
      </motion.div>
    </a>
  );
}
// ================= FUTURISTIC CONSOLE TERMINAL ENDBAR =================
function EndingReveal() {
  return (
    <div className="relative py-4 md:py-5 border-t border-cyan-500/10 flex items-center justify-center z-10">
      {/* Light sweep animation line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-30 animate-[sweepLine_3s_ease-in-out_infinite]" />

      <div className="text-slate-500 text-xs font-mono tracking-wider text-center flex flex-col gap-1">
        <span className="text-slate-400 font-semibold tracking-widest">&copy; 2024 LNRS Technologies.</span>
        <span className="text-slate-600 text-[10px]">Engineered With Innovation In Hyderabad, India.</span>
      </div>
    </div>
  );
}

function FooterSection({ onNavigateSection = () => { } }) {
  const [openModal, setOpenModal] = useState(null);
  const [openFaqIdx, setOpenFaqIdx] = useState(null);

  useEffect(() => {
    if (openModal) {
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
  }, [openModal]);

  const handleOpenModal = (modalType) => {
    setOpenFaqIdx(null);
    setOpenModal(modalType);
  };

  return (
    <footer className="relative bg-[#071126] text-white overflow-hidden border-t border-slate-900">
      {/* Self-contained styling variables */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes sweepLine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes sweep {
          0% { transform: translate(-100%, -100%) rotate(45deg); }
          100% { transform: translate(100%, 100%) rotate(45deg); }
        }
        .perspective-1000 {
          perspective: 1000px;
        }
        .custom-modal-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-modal-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-modal-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(6, 182, 212, 0.18);
          border-radius: 9999px;
        }
        .custom-modal-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(6, 182, 212, 0.4);
        }
      `}} />

      {/* Computational particle & lines canvas */}
      <EcosystemBackground />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-10 pb-4 z-10">

        {/* GRID STRUCTURE */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 mb-8 items-start">

          {/* COLUMN 1: BRAND PLATFORM */}
          <div className="lg:col-span-4 flex items-start justify-start py-2">
            <img
              src="/images/lnrs logo.png"
              alt="LNRS Technologies"
              loading="lazy"
              className="h-16 md:h-20 w-auto object-contain opacity-95 hover:opacity-100 transition-opacity duration-300"
            />
          </div>

          {/* Responsive grid wrapper for side-by-side layouts on mobile viewports */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-cols-4 lg:p-0 md:contents">
            {/* COLUMN 2: QUICK NAVIGATION */}
            <div className="lg:col-span-2 lg:pl-4">
              <h3 className="text-sm md:text-base font-bold tracking-widest text-slate-100 border-l-2 border-cyan-500 pl-3 mb-3 font-mono uppercase">
                Quick Links
              </h3>
              <div className="flex flex-col gap-2">
                <MagneticNavLink onClick={() => onNavigateSection("home")}>Home</MagneticNavLink>
                <MagneticNavLink onClick={() => onNavigateSection("about")}>About</MagneticNavLink>
                <MagneticNavLink onClick={() => onNavigateSection("services")}>Services</MagneticNavLink>
                <MagneticNavLink onClick={() => onNavigateSection("partners")}>Partners</MagneticNavLink>
                <MagneticNavLink onClick={() => onNavigateSection("contact")}>Contact</MagneticNavLink>
              </div>
            </div>

            {/* COLUMN 3: CORPORATE RESOURCES */}
            <div className="lg:col-span-2 lg:pl-4">
              <h3 className="text-sm md:text-base font-bold tracking-widest text-slate-100 border-l-2 border-cyan-500 pl-3 mb-3 font-mono uppercase">
                Resources
              </h3>
              <div className="flex flex-col gap-2">
                <MagneticNavLink onClick={() => handleOpenModal("faq")}>FAQ</MagneticNavLink>
                <MagneticNavLink onClick={() => handleOpenModal("terms")}>Terms & Conditions</MagneticNavLink>
                <MagneticNavLink onClick={() => handleOpenModal("privacy")}>Privacy Policy</MagneticNavLink>
              </div>
            </div>
          </div>

          {/* COLUMN 4: CONTROL DECK & INTELLIGENCE */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div>
              <h3 className="text-sm md:text-base font-bold tracking-widest text-slate-100 border-l-2 border-cyan-500 pl-3 mb-3 font-mono uppercase">
                Connect With Us
              </h3>

              <div className="space-y-2 text-slate-400 font-medium text-xs md:text-sm">
                <div className="flex items-center gap-3">
                  <FaMapMarkerAlt className="text-cyan-400 text-sm" />
                  <span>Flat No 101, Meta Towers,Street 5, Opposite To Treeinn Hotel,Hitech City,Hyderabad,Telangana,500081</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaEnvelope className="text-cyan-400 text-sm" />
                  <a href="mailto:info@lnrstechnologies.com" className="hover:text-cyan-400 transition-colors duration-300">info@lnrstechnologies.com</a>
                </div>
                <div className="flex items-center gap-3">
                  <FaPhoneAlt className="text-cyan-400 text-sm" />
                  <a href="tel:+918897862586" className="hover:text-cyan-400 transition-colors duration-300">+91 8897862586</a>
                </div>
              </div>
            </div>

            {/* Social communication portals */}
            <div className="flex flex-wrap gap-3">
              <SocialPortalNode href="https://facebook.com" icon={FaFacebookF} label="Facebook" brandColor="#1877f2" />
              <SocialPortalNode href="https://linkedin.com" icon={FaLinkedinIn} label="LinkedIn" brandColor="#0a66c2" />
              <SocialPortalNode href="https://instagram.com" icon={FaInstagram} label="Instagram" brandColor="#e1306c" />
            </div>
          </div>

        </div>
        {/* BOTTOM TERMINAL FOOTER ROW */}
        <EndingReveal />

      </div>

      {/* ================= PREMIUM GLASSMORPHIC MODALS ================= */}
      <AnimatePresence>
        {openModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-[9999] flex items-center justify-center px-4 overflow-y-auto touch-none"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="bg-white text-slate-900 max-w-2xl w-full rounded-none border border-slate-200 p-6 md:p-8 relative shadow-2xl my-10 max-h-[90vh] overflow-y-auto overflow-x-hidden custom-modal-scrollbar z-10 text-left font-sans overscroll-contain"
            >
              {/* Close Button wrapper */}
              <div className="relative z-20 font-sans">
                {/* Luxury Tech close button */}
                <button
                  onClick={() => handleOpenModal(null)}
                  className="absolute -top-3 -right-3 w-8 h-8 rounded-none bg-slate-950 hover:bg-slate-800 text-white border-none flex items-center justify-center transition-all duration-300 focus:outline-none font-semibold text-base cursor-pointer shadow-md"
                >
                  ✕
                </button>
              </div>

              {/* Modal Content */}
              <div className="relative z-10">

                {/* MODAL: FAQ */}
                {openModal === "faq" && (
                  <div>
                    <div className="flex items-center gap-3 mb-5">
                      <span className="uppercase tracking-[0.25em] text-blue-600 font-mono text-[10px] md:text-xs bg-blue-50 px-2.5 py-0.5 rounded-none border border-blue-200">
                        Support Terminal
                      </span>
                    </div>

                    <h2 className="text-xl md:text-2xl font-extrabold tracking-tight mb-5 text-slate-950 font-sans">
                      Frequently Asked Questions
                    </h2>

                    <div className="space-y-3.5 font-sans">
                      {[
                        {
                          q: "What services does LNRS provide?",
                          type: "badges",
                          tags: ["AI & Machine Learning", "Web Development", "Cloud Solutions", "DevOps & CI/CD", "Salesforce CRM", "Cybersecurity", "Data Analytics"],
                          color: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400",
                          desc: "LNRS Technologies specializes in digital transformation through state-of-the-art software development and IT consultation:"
                        },
                        {
                          q: "Do you provide internships?",
                          type: "bullets",
                          bullets: [
                            { label: "Real-world Experience", val: "Work on live customer environments alongside senior software engineering leads." },
                            { label: "Modern Stack Training", val: "Master React, Next.js, Node.js, Cloud architectures, and artificial intelligence toolsets." },
                            { label: "Placement Pathways", val: "Outstanding student engineers receive priority consideration for full-time corporate hires." }
                          ],
                          desc: "Yes, we run structured, project-driven internship programs designed to build industry-ready technical talents:"
                        },
                        {
                          q: "Which technologies does LNRS use?",
                          type: "badges",
                          tags: ["React", "Next.js", "Node.js", "Python", "TensorFlow", "PyTorch", "AWS", "Azure", "Salesforce", "Docker", "Kubernetes", "MongoDB"],
                          color: "bg-indigo-500/10 border-indigo-500/20 text-indigo-400",
                          desc: "We leverage an enterprise-grade technology matrix optimized for performance, robust security, and rapid scalability:"
                        },
                        {
                          q: "How can enterprises collaborate with LNRS?",
                          type: "steps",
                          steps: [
                            { num: "01", title: "Consultation", info: "Align scope & requirements" },
                            { num: "02", title: "Architecture", info: "Design system blueprint" },
                            { num: "03", title: "Sprints", info: "Agile software builds" },
                            { num: "04", title: "Delivery", info: "Deployment & active scale" }
                          ],
                          desc: "We partner with startups, SMEs, and large organizations using a streamlined four-phase development lifecycle:"
                        },
                      ].map((item, index) => {
                        const isOpen = openFaqIdx === index;
                        return (
                          <div
                            key={index}
                            className={`relative border rounded-none transition-all duration-300 overflow-hidden ${
                              isOpen 
                                ? "bg-white border-slate-200 shadow-md pl-1" 
                                : "bg-slate-50/50 border-slate-200/70 hover:border-cyan-500/50"
                            }`}
                          >
                            {/* Left Brand Highlight Accent Bar */}
                            {isOpen && (
                              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-cyan-400 via-sky-500 to-indigo-600" />
                            )}

                            <button
                              onClick={() => setOpenFaqIdx(isOpen ? null : index)}
                              className="w-full flex items-center justify-between p-4 text-left focus:outline-none cursor-pointer"
                            >
                              <span className="text-xs md:text-sm font-bold tracking-tight text-slate-900 font-sans">
                                {item.q}
                              </span>
                              <motion.span
                                animate={{ rotate: isOpen ? 135 : 0 }}
                                transition={{ duration: 0.3 }}
                                className="text-lg font-mono leading-none text-slate-500 hover:text-cyan-500"
                              >
                                +
                              </motion.span>
                            </button>
                            
                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.3, ease: "easeInOut" }}
                                >
                                  <div className="px-4 pb-4 leading-relaxed text-[11px] md:text-xs border-t border-slate-100 pt-3 text-slate-600 font-sans">
                                    <p className="mb-2.5 text-slate-700 font-medium font-sans">{item.desc}</p>
                                    
                                    {/* Render dynamic badge grids */}
                                    {item.type === "badges" && (
                                      <div className="flex flex-wrap gap-1.5 mt-2.5">
                                        {item.tags.map((tag, tIdx) => (
                                          <span key={tIdx} className="text-[9px] font-semibold px-2 py-0.5 rounded-none font-mono border bg-slate-50 border-slate-200 text-slate-700">
                                            {tag}
                                          </span>
                                        ))}
                                      </div>
                                    )}

                                    {/* Render dynamic bullet sections */}
                                    {item.type === "bullets" && (
                                      <ul className="space-y-2 mt-2.5 font-sans">
                                        {item.bullets.map((bul, bIdx) => (
                                          <li key={bIdx} className="flex items-start gap-2">
                                            <span className="text-cyan-500 text-[9px] mt-1 shrink-0">⚡</span>
                                            <span className="text-slate-650 font-sans">
                                              <strong className="text-slate-900 font-sans">{bul.label}:</strong> {bul.val}
                                            </span>
                                          </li>
                                        ))}
                                      </ul>
                                    )}

                                    {/* Render dynamic process steps */}
                                    {item.type === "steps" && (
                                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-2.5">
                                        {item.steps.map((st, sIdx) => (
                                          <div key={sIdx} className="p-2.5 rounded-none flex flex-col gap-0.5 border bg-slate-50 border-slate-200 text-slate-900 font-sans">
                                            <span className="text-[9px] font-mono font-bold text-blue-600">{st.num}</span>
                                            <span className="text-[11px] font-semibold text-slate-950 font-sans leading-tight">{st.title}</span>
                                            <span className="text-[9px] leading-tight text-slate-500 font-sans">{st.info}</span>
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                    
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* MODAL: TERMS */}
                {openModal === "terms" && (
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="uppercase tracking-[0.25em] text-blue-600 font-mono text-[10px] md:text-xs bg-blue-50 px-2.5 py-0.5 rounded-none border border-blue-200">
                        Legal Gateway
                      </span>
                    </div>

                    <h2 className="text-xl md:text-2xl font-extrabold tracking-tight mb-5 text-slate-950 font-sans">
                      Terms & Conditions
                    </h2>

                    <div className="space-y-3.5 text-slate-650 leading-relaxed text-xs md:text-sm font-normal font-sans">
                      <p>
                        Welcome to the LNRS Technologies digital core. By accessing our services, platforms, and AI-driven systems, you agree to comply with enterprise security measures, data compliance rules, and ethical computing guidelines.
                      </p>
                      <p>
                        All intellectual property related to our proprietary neural networks, digital architectures, and automation schemes remains the exclusive property of LNRS Technologies. Unauthorized copying, crawling, or modeling of our infrastructure is strictly prohibited.
                      </p>
                    </div>
                  </div>
                )}

                {/* MODAL: PRIVACY */}
                {openModal === "privacy" && (
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="uppercase tracking-[0.25em] text-blue-600 font-mono text-[10px] md:text-xs bg-blue-50 px-2.5 py-0.5 rounded-none border border-blue-200">
                        Secured Tunnel
                      </span>
                    </div>

                    <h2 className="text-xl md:text-2xl font-extrabold tracking-tight mb-5 text-slate-950 font-sans">
                      Privacy Policy
                    </h2>

                    <div className="space-y-3.5 text-slate-650 leading-relaxed text-xs md:text-sm font-normal font-sans">
                      <p>
                        LNRS Technologies operates secure, end-to-end encrypted networks to handle metadata, enterprise systems, and collaboration profiles.
                      </p>
                      <p>
                        We comply with international data security standards, including GDPR and local corporate security regulations, guaranteeing that no telemetry, training sets, or operational logs are shared with unverified third parties without express, tokenized consent.
                      </p>
                    </div>
                  </div>
                )}

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </footer>
  );
}

export default FooterSection;