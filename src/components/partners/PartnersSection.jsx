import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { translations } from "../../translations/translations";
import { FaLink } from "react-icons/fa";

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
    link: "https://needs2u.com/",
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
    </div>
  );
}

// ================= HOLOGRAPHIC 3D Perspective Partner CARD =================
function HolographicCard({ partner }) {
  return (
    <motion.a
      href={partner.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="group relative block bg-white border border-slate-200/80 rounded-[12px] p-3 sm:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:border-slate-300 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden z-10"
      style={{
        borderTop: `4px solid ${partner.color}`
      }}
    >
      <div className="space-y-3 sm:space-y-4">
        {/* Top Row: Logo & Brand Accent */}
        <div className="flex items-center justify-between">
          <div className="h-8 md:h-12 flex items-center relative select-none">
            <img
              src={partner.logo}
              alt={partner.name}
              loading="lazy"
              className="h-full w-auto object-contain transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
          <span 
            className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded bg-slate-50 border border-slate-200/60 text-slate-500 hidden sm:block"
          >
            Partner
          </span>
        </div>

        {/* Content Body */}
        <div className="space-y-2 text-left">
          <p
            style={{ color: partner.color }}
            className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider"
          >
            {partner.tagline}
          </p>
          <p className="text-slate-650 text-[10px] sm:text-sm leading-relaxed font-normal pt-0.5">
            {partner.description}
          </p>
        </div>
      </div>

      {/* Footer Link */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-slate-500 group-hover:text-blue-600 transition-colors duration-200">
        <span className="text-[10px] sm:text-xs font-semibold flex items-center gap-2">
          <FaLink className="text-[9px] opacity-70" />
          <span className="hidden sm:inline-block">Visit Official Portal</span>
          <span className="inline-block sm:hidden">Visit Portal</span>
        </span>
        <span className="text-xs sm:text-sm font-bold transform group-hover:translate-x-1 transition-transform duration-200">
          →
        </span>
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
      className="bg-white text-black py-8 lg:py-10 relative overflow-hidden z-10"
    >
      {/* Living AI network constellation background */}
      <ConstellationBackground />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">

        {/* HEADING SECTION */}
        <div className="text-center mb-8 max-w-3xl mx-auto">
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

        {/* ECOSYSTEM INTERACTIVE CONTAINER (2 columns on mobile) */}
        <div className="grid grid-cols-2 gap-3 md:gap-8 max-w-5xl mx-auto pt-8">
          <HolographicCard partner={partners[0]} />
          <HolographicCard partner={partners[1]} />
        </div>
      </div>
    </section>
  );
}

export default PartnersSection;