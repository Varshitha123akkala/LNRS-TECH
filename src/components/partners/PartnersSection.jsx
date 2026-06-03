import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { translations } from "../../translations/translations";
import { FaArrowRight, FaHandshake, FaLink } from "react-icons/fa";

const partners = [
  {
    name: "Konnect Here",
    logo: "/images/konnect_here.png",
    link: "https://konnecthere.com/",
    tagline: "Connecting Skills to Success",
    description: "An elite skill network aligning high-potential engineering talent with futuristic industry demands.",
    color: "#10b981", // Emerald green
    glowColor: "rgba(16, 185, 129, 0.15)",
  },
  {
    name: "Needs2U",
    logo: "/images/needs2u.png",
    link: "https://needs2u.vercel.app/",
    tagline: "Premium Doorstep Services",
    description: "A premium, on-demand luxury doorstep service platform delivering elite hospitality and custom personal solutions with seamless efficiency.",
    color: "#3b82f6", // Blue
    glowColor: "rgba(59, 130, 246, 0.15)",
  }
];

// ================= DYNAMIC CONSTELLATION NETWORK BACKGROUND =================
function ConstellationBackground() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {/* Luxury Dot Grid Coordinates */}
      <div 
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage: `radial-gradient(#94a3b8 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Floating Ambient Glowing Clusters */}
      <div className="absolute top-12 left-1/4 w-[500px] h-[500px] bg-cyan-300/10 rounded-full blur-[140px] animate-pulse pointer-events-none" style={{ animationDuration: "12s" }} />
      <div className="absolute bottom-20 right-1/4 w-[550px] h-[550px] bg-purple-300/10 rounded-full blur-[140px] animate-pulse pointer-events-none" style={{ animationDuration: "16s" }} />

      {/* Rotating Background Constellation Vector SVG */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.06] stroke-slate-500 pointer-events-none" fill="none">
        <circle cx="200" cy="150" r="4" fill="#cbd5e1" />
        <circle cx="850" cy="350" r="3" fill="#cbd5e1" />
        <circle cx="1050" cy="100" r="5" fill="#cbd5e1" />
        
        <path d="M 200,150 L 500,200 L 850,350 L 1050,100" strokeWidth="1.2" strokeDasharray="10 5" />
        <path d="M 150,380 C 450,220 750,450 1150,320" strokeWidth="1.5" strokeDasharray="8 8" />
      </svg>

      {/* Drifting Data Packets (SYS_SYNC, DATA_FLOW) */}
      <motion.div 
        animate={{ y: [0, -100, 0], x: [0, 40, 0], opacity: [0.15, 0.45, 0.15] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[15%] top-[70%] font-mono text-[8px] font-bold text-cyan-400 select-none tracking-widest"
      >
        SYS_SYNC: OK
      </motion.div>
      <motion.div 
        animate={{ y: [0, 120, 0], x: [0, -30, 0], opacity: [0.12, 0.4, 0.12] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[18%] top-[20%] font-mono text-[8px] font-bold text-purple-400 select-none tracking-widest"
      >
        DATA_FLOW: 1.2 GBPS
      </motion.div>
    </div>
  );
}

// ================= HOLOGRAPHIC 3D Perspective Partner CARD =================
function HolographicCard({ partner }) {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });

    const mouseX = x - width / 2;
    const mouseY = y - height / 2;
    const rX = -(mouseY / (height / 2)) * 7; // 7 degrees tilt perspective
    const rY = (mouseX / (width / 2)) * 7;
    
    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  return (
    <motion.a
      ref={cardRef}
      href={partner.link}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, type: "spring", stiffness: 80 }}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${isHovered ? 1.025 : 1}, ${isHovered ? 1.025 : 1}, 1)`,
        transition: isHovered ? "none" : "transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.6s ease",
        transformStyle: "preserve-3d",
      }}
      className="group relative block bg-white/70 backdrop-blur-3xl border border-slate-200/60 rounded-[35px] p-8 md:p-10 shadow-[0_15px_45px_rgba(0,0,0,0.015)] hover:shadow-[0_30px_70px_rgba(99,102,241,0.12)] transition-all duration-300 flex flex-col justify-between min-h-[380px] overflow-hidden z-10"
    >
      {/* Dynamic Cursor Spotlight Radial Layer */}
      <div
        className="absolute pointer-events-none transition-opacity duration-500 z-0"
        style={{
          width: "350px",
          height: "350px",
          background: `radial-gradient(circle, ${partner.glowColor} 0%, transparent 70%)`,
          left: coords.x - 175,
          top: coords.y - 175,
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Cyber Neon Backlight Aura */}
      <div 
        className="absolute inset-0 rounded-[35px] border-[1.5px] border-transparent pointer-events-none z-20 transition-colors duration-500"
        style={{
          boxShadow: isHovered ? `inset 0 0 25px ${partner.color}0c` : "none"
        }}
      />

      {/* Sweeping Holographic Scanning Bar Layer */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ top: "-100%" }}
            animate={{ top: "200%" }}
            exit={{ top: "-100%" }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.4 }}
            className="absolute left-0 w-full h-[6px] blur-[2px] pointer-events-none z-20"
            style={{
              background: `linear-gradient(90deg, transparent, ${partner.color}35, transparent)`
            }}
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 space-y-6" style={{ transformStyle: "preserve-3d" }}>
        
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          
          {/* Logo container with pulsing AI Aura */}
          <div className="h-16 md:h-20 flex items-center bg-slate-50/50 backdrop-blur-md rounded-2xl p-4 border border-slate-100 shadow-sm max-w-[240px] relative">
            <div 
              style={{ backgroundColor: partner.color }}
              className="absolute inset-0 rounded-2xl blur-[12px] opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
            />
            <img
              src={partner.logo}
              alt={partner.name}
              className="h-full w-full object-contain relative z-10 transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <div 
            style={{ color: partner.color, backgroundColor: `${partner.color}08` }}
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-inner border border-slate-150 self-start sm:self-center"
          >
            <FaHandshake className="animate-pulse" />
          </div>
        </div>

        {/* Content body with physical translateZ depth */}
        <div className="space-y-3.5" style={{ transform: "translateZ(30px)" }}>
          <h3 className="text-xl font-semibold text-slate-900 group-hover:text-black leading-none">
            {partner.name}
          </h3>
          <p 
            style={{ color: partner.color }}
            className="text-[10px] font-semibold uppercase tracking-widest mt-2"
          >
            {partner.tagline}
          </p>
          <p className="text-slate-500 text-xs leading-relaxed font-light mt-4">
            {partner.description}
          </p>
        </div>
      </div>

      {/* Footer link indicators */}
      <div className="mt-8 pt-4 border-t border-slate-100 relative z-10 flex items-center justify-between">
        <span className="text-xs text-slate-400 font-semibold flex items-center gap-1.5 select-none">
          <FaLink className="text-[10px]" />
          Visit Official Portal
        </span>
        <motion.div
          animate={{ x: isHovered ? 4 : 0 }}
          transition={{ type: "spring", stiffness: 200 }}
          style={{ backgroundColor: partner.color }}
          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm shadow-md"
        >
          <FaArrowRight />
        </motion.div>
      </div>
    </motion.a>
  );
}

// ================= MAIN PARTNERSSECTION CONTAINER =================
function PartnersSection() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section
      id="partners"
      className="bg-white text-black py-12 lg:py-16 relative overflow-hidden z-10"
    >
      {/* Living AI network constellation background */}
      <ConstellationBackground />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        
        {/* HEADING SECTION */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="uppercase tracking-[0.35em] text-cyan-500 font-semibold text-[10px] bg-cyan-500/5 px-3.5 py-1.5 rounded-full border border-cyan-400/20 select-none">
            {t.partners.tag}
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-slate-900 tracking-tight leading-tight mt-5">
            {t.partners.title}
          </h2>
          <p className="mt-4 text-sm md:text-base text-slate-500 leading-relaxed font-light">
            A premium network of strategic partners aligning technical talent structures, digital solutions, and elite customer service platforms globally.
          </p>
        </div>

        {/* ECOSYSTEM INTERACTIVE CONTAINER */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto pt-8">
          <HolographicCard partner={partners[0]} />
          <HolographicCard partner={partners[1]} />
        </div>
      </div>
    </section>
  );
}

export default PartnersSection;