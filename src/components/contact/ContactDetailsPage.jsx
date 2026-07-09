import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { translations } from "../../translations/translations";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaClock,
  FaEnvelope,
  FaRobot,
  FaCloud,
  FaChartLine,
  FaCogs,
  FaShieldAlt,
  FaSync,
  FaArrowLeft
} from "react-icons/fa";

// ================= MAGNETIC HOVER WRAPPER =================
function MagneticWrapper({ children, className, onClick, href, target, rel }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.35, y: y * 0.35 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        target={target}
        rel={rel}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ x: position.x, y: position.y }}
        transition={{ type: "spring", stiffness: 150, damping: 15 }}
        className={className}
        style={{ cursor: "pointer" }}
      >
        {children}
      </motion.a>
    );
  }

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

// ================= FLOATING TECH CHIP COMPONENT =================
function FloatingChip({ icon, label, positionClass, mousePos, multX, multY, delay }) {
  return (
    <motion.div
      className={`absolute ${positionClass} z-20`}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <div
        className="flex items-center gap-2 px-3.5 py-2 bg-white/90 backdrop-blur-md border border-slate-200/60 rounded-full shadow-[0_8px_30px_rgba(15,23,42,0.06)] select-none text-slate-800 text-[10px] sm:text-xs font-black whitespace-nowrap"
        style={{
          transform: `translate(${mousePos.x * multX}px, ${mousePos.y * multY}px)`,
          transition: "transform 0.3s ease-out"
        }}
      >
        <span className="text-[10px] sm:text-xs flex items-center justify-center shrink-0">{icon}</span>
        <span>{label}</span>
      </div>
    </motion.div>
  );
}

export default function ContactDetailsPage({ onBack, onSelectCareerTab }) {
  const { language } = useLanguage();
  const t = translations[language];

  // Parallax Mouse tracking
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen lg:h-screen flex flex-col justify-center pt-20 lg:pt-24 pb-8 lg:pb-12 px-6 relative overflow-hidden select-none">
      
      {/* Blueprint background lines */}
      <div 
        className="absolute inset-0 opacity-[0.25]"
        style={{
          backgroundSize: "40px 40px",
          backgroundImage: "linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)"
        }}
      />

      {/* Dynamic network map background */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.03] text-slate-900 pointer-events-none z-0" viewBox="0 0 1440 800" fill="none" stroke="currentColor">
        <circle cx="720" cy="400" r="300" strokeWidth="1" strokeDasharray="5 5" />
        <circle cx="720" cy="400" r="180" strokeWidth="1" strokeDasharray="5 5" />
        <circle cx="320" cy="280" r="5" fill="currentColor" />
        <circle cx="680" cy="220" r="5" fill="currentColor" />
        <circle cx="920" cy="380" r="5" fill="currentColor" />
        <path d="M 320,280 C 500,200 600,200 680,220" strokeWidth="1.5" strokeDasharray="8 4" />
        <path d="M 680,220 C 780,300 850,320 920,380" strokeWidth="1.5" strokeDasharray="8 4" />
      </svg>

      <div className="max-w-[1000px] w-full mx-auto relative z-10 flex flex-col gap-4">
        
        {/* Back navigation header & breadcrumbs */}
        <div className="flex items-center gap-2 mb-2 select-none justify-start">
          
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400">
            <span className="cursor-pointer hover:text-slate-800" onClick={onBack}>Home</span>
            <span className="text-slate-300 font-normal">/</span>
            <span className="text-blue-600 flex items-center gap-1">
              Contact
              <span className="text-[8px] text-blue-500">▼</span>
            </span>
          </div>
        </div>

        {/* Premium Unified Contact Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="group/card w-full bg-gradient-to-b from-white to-[#f8fbff] border border-[#e6eef8] rounded-[24px] shadow-[0_20px_85px_rgba(15,23,42,0.04)] hover:shadow-[0_30px_100px_rgba(15,23,42,0.06)] hover:-translate-y-0.5 transition-all duration-500 overflow-hidden p-6 md:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Details */}
            <div className="lg:col-span-7 flex flex-col justify-between text-left space-y-5">
              <div>
                <span className="inline-flex items-center text-[9px] font-black tracking-[0.25em] uppercase text-blue-600 bg-blue-50 border border-blue-100/50 px-3 py-1 rounded-full mb-2.5">
                  START YOUR JOURNEY
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-950 leading-tight mb-2">
                  Let's Build The <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">Future Together.</span>
                </h2>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium leading-relaxed max-w-lg">
                  Have a project in mind? Let's discuss how LNRS Technologies can help accelerate your business through AI, Software Engineering, Cloud, Enterprise Applications and Digital Transformation.
                </p>
              </div>

              {/* Compact 2x2 Grid Info Panel */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-1">
                {/* Office */}
                <div className="flex gap-3 items-start">
                  <span className="text-blue-500 text-xs mt-0.5"><FaMapMarkerAlt /></span>
                  <div>
                    <h4 className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Office</h4>
                    <p className="text-[11px] text-slate-700 font-semibold leading-normal">
                      Flat No 101, Meta Towers,<br />
                      Street 5, Hitech City,<br />
                      Hyderabad, TS 500081, India
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-3 items-start">
                  <span className="text-blue-500 text-xs mt-0.5"><FaEnvelope /></span>
                  <div>
                    <h4 className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Email</h4>
                    <a href="mailto:info@lnrstechnologies.com" className="text-[11px] text-blue-600 font-bold hover:underline break-all">
                      info@lnrstechnologies.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-3 items-start">
                  <span className="text-blue-500 text-xs mt-0.5"><FaPhoneAlt /></span>
                  <div>
                    <h4 className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Phone</h4>
                    <a href="tel:+918897862586" className="text-[11px] text-blue-600 font-bold hover:underline">
                      +91 8897862586
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-3 items-start">
                  <span className="text-blue-500 text-xs mt-0.5"><FaClock /></span>
                  <div>
                    <h4 className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Working Hours</h4>
                    <p className="text-[11px] text-slate-700 font-semibold">
                      Mon - Fri, 9:30 AM - 6:00 PM
                    </p>
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3 pt-1">
                <MagneticWrapper
                  onClick={() => onSelectCareerTab && onSelectCareerTab("contact-hr")}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] shadow-sm shadow-blue-500/10 cursor-pointer transition-colors border-none"
                >
                  Book Consultation &rarr;
                </MagneticWrapper>
                <MagneticWrapper
                  href="https://maps.google.com/maps?q=17.4466605,78.3792138"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-transparent border border-slate-200 hover:bg-slate-50 text-slate-800 font-bold text-[10px] cursor-pointer transition-colors"
                >
                  View Location
                </MagneticWrapper>
              </div>
            </div>

            {/* Right Column: Illustration Sticker Wrapper */}
            <div className="lg:col-span-5 relative flex items-center justify-center p-2 lg:p-4">
              
              {/* Main Illustration Sticker wrapper */}
              <motion.div 
                className="relative z-10 bg-white p-4 rounded-xl border border-slate-100 shadow-[0_15px_40px_rgba(15,23,42,0.05)] select-none w-full max-w-[280px] flex items-center justify-center"
                style={{ transformStyle: "preserve-3d" }}
              >
                <img
                  src="/images/contact_illustration.png"
                  alt="Contact LNRS Technologies Illustration"
                  className="w-full h-auto object-contain max-h-[210px] rounded-lg"
                  loading="lazy"
                />
              </motion.div>
            </div>

          </div>
        </motion.div>

      </div>
    </div>
  );
}
