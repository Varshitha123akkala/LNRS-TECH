import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaGithub,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaTerminal
} from "react-icons/fa";

// ================= FUTURISTIC CANVAS ECOSYSTEM BACKGROUND =================
function EcosystemBackground() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {/* Dark luxury space grid */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `radial-gradient(rgba(34, 211, 238, 0.3) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />

      {/* Holographic glowing hubs */}
      <div className="absolute -top-1/4 -left-1/4 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[150px] animate-pulse pointer-events-none" style={{ animationDuration: "12s" }} />
      <div className="absolute -bottom-1/4 -right-1/4 w-[700px] h-[700px] bg-purple-600/10 rounded-full blur-[160px] animate-pulse pointer-events-none" style={{ animationDuration: "16s" }} />
      <div className="absolute top-1/2 left-1/3 w-[300px] h-[300px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* active SVG neural lines */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.12] stroke-cyan-500 pointer-events-none" fill="none">
        <path d="M -100,150 Q 300,50 700,200 T 1500,100" strokeWidth="1.5" strokeDasharray="12 6">
          <animate attributeName="stroke-dashoffset" values="1000;0" dur="30s" repeatCount="indefinite" />
        </path>
        <path d="M -50,450 Q 500,600 900,350 T 1600,500" stroke="rgba(168, 85, 247, 0.7)" strokeWidth="1.5" strokeDasharray="15 5">
          <animate attributeName="stroke-dashoffset" values="0;1000" dur="25s" repeatCount="indefinite" />
        </path>
        <path d="M 200,-50 Q 400,300 800,250 T 1400,600" stroke="rgba(59, 130, 246, 0.5)" strokeWidth="1.2" strokeDasharray="8 8">
          <animate attributeName="stroke-dashoffset" values="1000;0" dur="20s" repeatCount="indefinite" />
        </path>
      </svg>

      {/* Floating active neural data points */}
      {[...Array(16)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: Math.random() * 4 + 2 + "px",
            height: Math.random() * 4 + 2 + "px",
            backgroundColor: i % 2 === 0 ? "#22d3ee" : "#a855f7",
            left: Math.random() * 90 + 5 + "%",
            top: Math.random() * 90 + 5 + "%",
            opacity: Math.random() * 0.4 + 0.1,
            filter: "blur(0.5px)",
            boxShadow: i % 2 === 0 ? "0 0 10px #22d3ee" : "0 0 10px #a855f7",
          }}
          animate={{
            y: [0, Math.random() * -100 - 40, 0],
            x: [0, Math.random() * 60 - 30, 0],
            opacity: [0.1, 0.6, 0.1],
          }}
          transition={{
            duration: Math.random() * 12 + 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// ================= HOLOGRAPHIC COMPANY BADGE =================
function LogoCommandCenter() {
  const badgeRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!badgeRef.current) return;
    const rect = badgeRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    // Smooth 3D tilt tracking (max 6 degrees)
    setRotateX((mouseY / (height / 2)) * -6);
    setRotateY((mouseX / (width / 2)) * 6);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  return (
    <div
      className="perspective-1000 mb-4"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
    >
      <motion.div
        ref={badgeRef}
        animate={{
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="relative group p-4 rounded-[16px] bg-[#0c1938]/40 border border-cyan-500/15 backdrop-blur-2xl shadow-[0_20px_50px_rgba(6,182,212,0.1)] overflow-hidden"
      >
        {/* Holographic Light Sweep overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-cyan-400/10 to-transparent translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-out" />

        {/* Moving dynamic particle spots */}
        {isHovered && (
          <>
            <motion.div
              className="absolute w-2 h-2 rounded-full bg-cyan-400 blur-[2px]"
              animate={{ x: [10, 200, 50], y: [10, 80, 20], opacity: [0, 0.8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div
              className="absolute w-2 h-2 rounded-full bg-purple-500 blur-[2px]"
              animate={{ x: [200, 30, 150], y: [80, 10, 90], opacity: [0, 0.8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
            />
          </>
        )}

        {/* Ambient neon aura ring */}
        <div className="absolute -inset-1 rounded-[16px] bg-gradient-to-r from-cyan-500 to-purple-600 opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-md pointer-events-none" />

        {/* Logo Text container */}
        <div className="relative z-10">
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 via-sky-200 to-purple-400 bg-clip-text text-transparent">
            LNRS Technologies
          </h2>

          <p className="mt-2 text-slate-400 leading-relaxed text-xs md:text-sm font-normal">
            Engineering intelligent digital ecosystems, enterprise AI infrastructures, and scalable cloud solutions for modern businesses.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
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
function SocialPortalNode({ href, icon: Icon, label, color, glow }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative w-12 h-12 rounded-full flex items-center justify-center bg-slate-900/60 border border-white/10 hover:border-cyan-400/50 transition-all duration-500 overflow-visible group"
      aria-label={label}
    >
      {/* Concentric expanding ripples */}
      <AnimatePresence>
        {hovered && (
          <>
            <motion.span
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.4, opacity: [0, 0.5, 0] }}
              exit={{ scale: 1.6, opacity: 0 }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }}
              className={`absolute inset-0 rounded-full border border-cyan-400 pointer-events-none ${glow}`}
            />
            <motion.span
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.8, opacity: [0, 0.25, 0] }}
              exit={{ scale: 2.0, opacity: 0 }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeOut", delay: 0.3 }}
              className="absolute inset-0 rounded-full border border-purple-500 pointer-events-none"
            />
          </>
        )}
      </AnimatePresence>

      {/* Ambient hover color glow background */}
      <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-[8px] ${color}`} />

      {/* Social Icon with spring bounce */}
      <motion.div
        animate={hovered ? { scale: 1.15, rotate: [0, -10, 10, 0] } : { scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 350, damping: 10 }}
        className="text-slate-300 group-hover:text-cyan-300 relative z-20 text-lg"
      >
        <Icon />
      </motion.div>
    </a>
  );
}

const TERMINAL_PHRASES = [
  "Powered by Intelligence.",
  "Building the Future Through AI.",
  "Connecting Ecosystems Globally."
];

// ================= FUTURISTIC CONSOLE TERMINAL ENDBAR =================
function EndingReveal() {
  const [currentText, setCurrentText] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const fullText = TERMINAL_PHRASES[phraseIdx];

    const tick = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setSpeed(80);

        if (currentText === fullText) {
          // Completed, wait before deleting
          setSpeed(3000);
          setIsDeleting(true);
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setSpeed(40);

        if (currentText === "") {
          setIsDeleting(false);
          setPhraseIdx((prev) => (prev + 1) % TERMINAL_PHRASES.length);
          setSpeed(500);
        }
      }
    };

    timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, phraseIdx, speed]);

  return (
    <div className="relative py-4 md:py-5 border-t border-cyan-500/10 flex flex-col md:flex-row items-center justify-between gap-4 z-10">
      {/* Light sweep animation line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-30 animate-[sweepLine_3s_ease-in-out_infinite]" />

      <div className="text-slate-500 text-xs font-mono tracking-wider text-center md:text-left flex flex-col gap-1">
        <span className="text-slate-400 font-semibold tracking-widest">&copy; 2024 LNRS Technologies.</span>
        <span className="text-slate-600 text-[10px]">Engineered With Innovation In Hyderabad, India.</span>
      </div>

      {/* Terminal Typing Simulation */}
      <div className="flex items-center gap-3 bg-slate-950/80 px-4 py-1.5 rounded-full border border-cyan-500/10 font-mono text-xs text-cyan-400/90 shadow-[inset_0_1px_4px_rgba(0,0,0,0.8)] relative overflow-hidden group">
        <FaTerminal className="text-cyan-500/60 flex-shrink-0" />
        <span className="tracking-wide">
          {currentText}
          <span className="inline-block w-1.5 h-3.5 ml-1 bg-cyan-400 animate-pulse align-middle" />
        </span>
      </div>
    </div>
  );
}

// ================= CORE ECOSYSTEM FOOTER MODULE =================
function FooterSection({ onNavigateSection = () => { } }) {
  const [openModal, setOpenModal] = useState(null);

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
      `}} />

      {/* Computational particle & lines canvas */}
      <EcosystemBackground />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-10 pb-4 z-10">

        {/* GRID STRUCTURE */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 mb-8 items-start">

          {/* COLUMN 1: BRAND PLATFORM */}
          <div className="lg:col-span-4">
            <LogoCommandCenter />
          </div>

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
              <MagneticNavLink onClick={() => setOpenModal("faq")}>FAQ</MagneticNavLink>
              <MagneticNavLink onClick={() => setOpenModal("terms")}>Terms & Conditions</MagneticNavLink>
              <MagneticNavLink onClick={() => setOpenModal("privacy")}>Privacy Policy</MagneticNavLink>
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
              <SocialPortalNode href="https://facebook.com" icon={FaFacebookF} label="Facebook" color="bg-blue-600" glow="shadow-[0_0_12px_rgba(59,130,246,0.5)]" />
              <SocialPortalNode href="https://linkedin.com" icon={FaLinkedinIn} label="LinkedIn" color="bg-cyan-600" glow="shadow-[0_0_12px_rgba(6,182,212,0.5)]" />
              <SocialPortalNode href="https://instagram.com" icon={FaInstagram} label="Instagram" color="bg-pink-600" glow="shadow-[0_0_12px_rgba(236,72,153,0.5)]" />
              {/* <SocialPortalNode href="https://github.com" icon={FaGithub} label="GitHub" color="bg-slate-700" glow="shadow-[0_0_12px_rgba(100,116,139,0.5)]" /> */}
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
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-[9999] flex items-center justify-center px-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="bg-[#050b18]/95 text-slate-100 max-w-3xl w-full rounded-[24px] border border-cyan-500/20 p-8 md:p-12 relative shadow-[0_0_60px_rgba(6,182,212,0.15)] my-10 max-h-[90vh] overflow-y-auto"
            >
              {/* Luxury Tech close button */}
              <button
                onClick={() => setOpenModal(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 rounded-full bg-slate-900 border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 flex items-center justify-center transition-all duration-300 focus:outline-none font-semibold text-lg"
              >
                ✕
              </button>

              {/* MODAL: FAQ */}
              {openModal === "faq" && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="uppercase tracking-[0.25em] text-cyan-400 font-mono text-xs md:text-sm bg-cyan-950/40 px-3 py-1 rounded-full border border-cyan-500/20">
                      Support Terminal
                    </span>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-8 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    Frequently Asked Questions
                  </h2>

                  <div className="space-y-4">
                    {[
                      {
                        q: "What services does LNRS provide?",
                        a: "LNRS Technologies specializes in AI Engineering, Cloud Solutions, Enterprise Platforms, Salesforce Services, and Full Stack Development.",
                      },
                      {
                        q: "Do you provide internships?",
                        a: "Yes. We provide internships, live projects, industrial training, and real-world development exposure.",
                      },
                      {
                        q: "Which technologies does LNRS use?",
                        a: "We work with React, Node.js, AI Platforms, Salesforce, Azure, AWS, and Enterprise Automation Systems.",
                      },
                      {
                        q: "How can enterprises collaborate with LNRS?",
                        a: "Enterprises can partner with LNRS for digital transformation and scalable AI ecosystems.",
                      },
                    ].map((item, index) => (
                      <details
                        key={index}
                        className="group border border-cyan-500/10 rounded-xl bg-slate-950/40 p-5 cursor-pointer hover:border-cyan-500/35 transition-colors duration-300"
                      >
                        <summary className="flex items-center justify-between list-none text-base md:text-lg font-bold text-slate-200">
                          {item.q}
                          <span className="text-cyan-400 group-open:rotate-45 transition-transform duration-300 text-xl font-mono">
                            +
                          </span>
                        </summary>
                        <p className="mt-3 text-slate-400 leading-relaxed text-sm md:text-base border-t border-cyan-500/5 pt-3">
                          {item.a}
                        </p>
                      </details>
                    ))}
                  </div>
                </div>
              )}

              {/* MODAL: TERMS */}
              {openModal === "terms" && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="uppercase tracking-[0.25em] text-cyan-400 font-mono text-xs md:text-sm bg-cyan-950/40 px-3 py-1 rounded-full border border-cyan-500/20">
                      Legal Gateway
                    </span>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-8 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    Terms & Conditions
                  </h2>

                  <div className="space-y-6 text-slate-300 leading-relaxed text-sm md:text-base font-normal">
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
                  <div className="flex items-center gap-3 mb-6">
                    <span className="uppercase tracking-[0.25em] text-cyan-400 font-mono text-xs md:text-sm bg-cyan-950/40 px-3 py-1 rounded-full border border-cyan-500/20">
                      Secured Tunnel
                    </span>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-8 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    Privacy Policy
                  </h2>

                  <div className="space-y-6 text-slate-300 leading-relaxed text-sm md:text-base font-normal">
                    <p>
                      LNRS Technologies operates secure, end-to-end encrypted networks to handle metadata, enterprise systems, and collaboration profiles.
                    </p>
                    <p>
                      We comply with international data security standards, including GDPR and local corporate security regulations, guaranteeing that no telemetry, training sets, or operational logs are shared with unverified third parties without express, tokenized consent.
                    </p>
                  </div>
                </div>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </footer>
  );
}

export default FooterSection;