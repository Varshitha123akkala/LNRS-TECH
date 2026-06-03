import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { translations } from "../../translations/translations";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaClock,
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaGithub,
  FaWifi
} from "react-icons/fa";

// ================= APPLE-STYLE ANIMATED TITLE =================
function AnimatedTitle({ text }) {
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.04 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
    },
  };

  return (
    <motion.h2
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-[1.15] tracking-tight text-slate-900"
    >
      {words.map((word, index) => {
        const isHighlighted =
          word.includes("Together.") ||
          word.includes("Journey") ||
          word.includes("Future") ||
          word.includes("Ecosystem") ||
          word.includes("Connection");

        return (
          <motion.span
            variants={child}
            key={index}
            className={`inline-block mr-3 ${isHighlighted
              ? "bg-gradient-to-r from-cyan-400 to-sky-500 bg-clip-text text-transparent font-semibold drop-shadow-[0_0_10px_rgba(6,182,212,0.05)]"
              : ""
              }`}
          >
            {word}
          </motion.span>
        );
      })}
    </motion.h2>
  );
}

// ================= DYNAMIC COMPUTATIONAL HUB BACKGROUND =================
function HubBackground() {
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
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-cyan-300/10 rounded-full blur-[140px] animate-pulse pointer-events-none" style={{ animationDuration: "10s" }} />
      <div className="absolute bottom-1/4 right-10 w-[550px] h-[550px] bg-purple-300/10 rounded-full blur-[140px] animate-pulse pointer-events-none" style={{ animationDuration: "14s" }} />

      {/* Global Communication Node Vectors */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.06] stroke-slate-500 pointer-events-none" fill="none">
        <path d="M -100,300 C 200,150 700,500 1300,200" strokeWidth="1.5" strokeDasharray="10 5" />
        <path d="M 100,800 Q 550,600 1100,900" strokeWidth="1.5" strokeDasharray="8 8" />

        <circle cx="450" cy="300" r="3" fill="#cbd5e1" />
        <circle cx="950" cy="550" r="3" fill="#cbd5e1" />
        <line x1="450" y1="300" x2="950" y2="550" strokeWidth="1.2" strokeDasharray="6 6" />
      </svg>

      {/* Drifting Computational Particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: Math.random() * 4 + 2 + "px",
            height: Math.random() * 4 + 2 + "px",
            backgroundColor: i % 2 === 0 ? "#06b6d4" : "#818cf8",
            left: Math.random() * 90 + 5 + "%",
            top: Math.random() * 90 + 5 + "%",
            opacity: Math.random() * 0.35 + 0.15,
          }}
          animate={{
            y: [0, Math.random() * -60 - 30, 0],
            x: [0, Math.random() * 40 - 20, 0],
          }}
          transition={{
            duration: Math.random() * 15 + 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// ================= HOLOGRAPHIC 3D Perspective INFO PANEL =================
function HolographicInfoCard({ children, icon, color, glowColor, title }) {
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
    const rX = -(mouseY / (height / 2)) * 6; // 6 degrees tilt perspective
    const rY = (mouseX / (width / 2)) * 6;

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${isHovered ? 1.018 : 1}, ${isHovered ? 1.018 : 1}, 1)`,
        transition: isHovered ? "none" : "transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.6s ease",
        transformStyle: "preserve-3d",
      }}
      className="group relative bg-white/70 backdrop-blur-3xl border border-slate-200/60 rounded-[35px] p-6 md:p-8 shadow-[0_15px_45px_rgba(0,0,0,0.015)] hover:shadow-[0_30px_70px_rgba(99,102,241,0.1)] transition-all duration-300 flex flex-col justify-between overflow-hidden z-10"
    >
      {/* Spotlight Hover Radial Glow Effect */}
      <div
        className="absolute pointer-events-none transition-opacity duration-500 z-0"
        style={{
          width: "300px",
          height: "300px",
          background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
          left: coords.x - 155,
          top: coords.y - 155,
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Cyber Neon Backlight Aura */}
      <div
        className="absolute inset-0 rounded-[35px] border-[1.5px] border-transparent pointer-events-none z-20 transition-colors duration-500"
        style={{
          boxShadow: isHovered ? `inset 0 0 20px ${color}0c` : "none"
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
              background: `linear-gradient(90deg, transparent, ${color}35, transparent)`
            }}
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 flex flex-col sm:flex-row gap-5 items-start" style={{ transformStyle: "preserve-3d" }}>
        {/* Glowing Icon Container with pulse halo */}
        <div
          style={{ color, backgroundColor: `${color}08`, transform: isHovered ? "translateZ(25px)" : "translateZ(0px)" }}
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl flex-shrink-0 relative border border-slate-100 shadow-inner transition-transform duration-500"
        >
          {isHovered && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0.5 }}
              animate={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 1.2, repeat: Infinity }}
              style={{ backgroundColor: color }}
              className="absolute inset-0 rounded-2xl pointer-events-none"
            />
          )}
          {icon}
        </div>

        <div className="space-y-2 flex-grow" style={{ transform: "translateZ(15px)" }}>
          <h3 className="text-xl md:text-2xl font-semibold text-slate-900 group-hover:text-black">
            {title}
          </h3>
          <div className="text-slate-500 text-sm md:text-base leading-relaxed font-light mt-2">
            {children}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ================= FUTURISTIC LOCATION RADAR MAP OVERLAY =================
function AIRadarMap() {
  return (
    <div className="relative bg-white rounded-[35px] md:rounded-[40px] shadow-2xl border border-slate-200/50 overflow-hidden group min-h-[300px] md:min-h-[500px]">

      {/* Target Radar SVG Overlay Grid */}
      <div className="absolute inset-0 z-20 pointer-events-none select-none">

        {/* Animated Concentric Signal Radiating Rings over Kukatpally Pin location (x: 50%, y: 55%) */}
        <div className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] flex items-center justify-center">
          <div className="absolute w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.8)]" />

          <div className="absolute w-12 h-12 rounded-full border border-indigo-500/30 animate-ping" style={{ animationDuration: "3s" }} />
          <div className="absolute w-24 h-24 rounded-full border border-indigo-500/20 animate-ping" style={{ animationDuration: "4s" }} />
          <div className="absolute w-36 h-36 rounded-full border border-indigo-500/10 animate-ping" style={{ animationDuration: "5s" }} />
        </div>





        {/* Global Connection tag in top-right */}
        <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md text-white font-mono text-[8px] md:text-[9px] font-extrabold tracking-widest px-3 py-2 rounded-xl border border-slate-700/50 shadow-lg flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
          <FaWifi />
          <span>NET: CONNECTED</span>
        </div>
      </div>

      {/* Google map iframe with glass blur overlays */}
      <iframe
        title="LNRS Location"
        src="https://www.google.com/maps?q=14th+Floor,+Manjeera+Trinity+Corporate,+My+Hub+Space-Office,+1306,+JNTU+-+Hitech+City+Rd,+Ashok+Nagar,+KPHB+Phase+3,+Kukatpally,+Hyderabad,+Telangana+500072,+India&output=embed"
        className="w-full h-[300px] md:h-[500px] border-0 relative z-10 transition-transform duration-700 group-hover:scale-103"
        loading="lazy"
      />
    </div>
  );
}

// ================= NEON SOCIAL PORTAL NODE =================
function SocialPortalNode({ href, icon, color, glowColor }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.93 }}
      transition={{ type: "spring", stiffness: 350, damping: 20 }}
      style={{
        borderColor: isHovered ? color : "#cbd5e1",
        boxShadow: isHovered ? `0 0 25px ${glowColor}` : "none",
        color: isHovered ? "#ffffff" : "#475569",
        backgroundColor: isHovered ? color : "#ffffff"
      }}
      className="w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center text-lg md:text-2xl border bg-white shadow-md transition-colors duration-300 relative group"
    >
      {/* Floating neon aura ring expanding on hover */}
      {isHovered && (
        <motion.div
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 1.4, opacity: 0 }}
          transition={{ duration: 1 }}
          style={{ borderColor: color }}
          className="absolute inset-0 rounded-full border-[1.5px] pointer-events-none"
        />
      )}
      <div className="relative z-10">{icon}</div>
    </motion.a>
  );
}

// ================= MAIN CONTACTSECTION CONTAINER =================
function ContactSection() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section
      id="contact"
      className="bg-white text-black py-12 lg:py-16 relative overflow-hidden z-10"
    >
      {/* Dynamic computational backdrop grid */}
      <HubBackground />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">

        {/* Apple-style Staggered Reveal Headline */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="uppercase tracking-[0.35em] text-cyan-500 font-semibold text-[10px] bg-cyan-500/5 px-3.5 py-1.5 rounded-full border border-cyan-400/20 select-none">
            {t.contact.tag}
          </span>
          <div className="pt-5">
            <AnimatedTitle text={t.contact.title} />
          </div>
          <p className="mt-6 text-sm md:text-base text-slate-500 leading-relaxed font-light">
            {t.contact.description}
          </p>
        </div>

        {/* MAIN DUAL GRID CONTAINER */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 pt-6">

          {/* LEFT COLUMN: HOLOGRAPHIC INFORMATION DECK */}
          <div className="space-y-6 md:space-y-8 flex flex-col justify-center">

            {/* Card 1: Office Location */}
            <HolographicInfoCard
              icon={<FaMapMarkerAlt />}
              color="#0ea5e9"
              glowColor="rgba(14, 165, 233, 0.15)"
              title="Office Location"
            >
              14th Floor, Manjeera Trinity Corporate,<br />
              My Hub Space-Office, 1306,<br />
              JNTU - Hitech City Rd, Ashok Nagar,<br />
              KPHB Phase 3, Kukatpally,<br />
              Hyderabad, Telangana 500072, India
            </HolographicInfoCard>

            {/* Card 2: Phone & Email Gateway */}
            <HolographicInfoCard
              icon={<FaPhoneAlt />}
              color="#06b6d4"
              glowColor="rgba(6, 182, 212, 0.15)"
              title="Phone & Email"
            >
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block">Corporate E-Mail</span>
                  <a href="mailto:talentacquisitiongroup@lnrstechnologies.com" className="text-cyan-500 font-semibold hover:underline break-all block mt-1">
                    talentacquisitiongroup@lnrstechnologies.com
                  </a>
                </div>
                <div>
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block">Tele-Support</span>
                  <a href="tel:+919876543210" className="text-cyan-500 font-semibold hover:underline block mt-1">
                    +91 9876543210
                  </a>
                </div>
              </div>
            </HolographicInfoCard>

            {/* Card 3: Operational Hours */}
            <HolographicInfoCard
              icon={<FaClock />}
              color="#0284c7"
              glowColor="rgba(2, 132, 199, 0.15)"
              title="Business Hours"
            >
              <div className="space-y-2 mt-2">
                <div className="flex justify-between border-b border-slate-100/40 pb-1.5 text-xs">
                  <span className="text-slate-500 font-light">Monday - Friday</span>
                  <span className="text-slate-800 font-semibold">9:30 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-slate-100/40 pb-1.5 text-xs">
                  <span className="text-slate-500 font-light">Saturday</span>
                  <span className="text-slate-800 font-semibold">10:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500 font-light">Sunday</span>
                  <span className="text-cyan-500 font-semibold">Emergency Support</span>
                </div>
              </div>
            </HolographicInfoCard>

          </div>

          {/* RIGHT COLUMN: RADAR MAP & SOCIAL GATEWAYS */}
          <div className="space-y-12">

            {/* Map wrapper component */}
            <AIRadarMap />

            {/* Premium Social Portals section */}
            <div className="text-center">
              <h3 className="text-xl md:text-2xl font-semibold text-slate-900 tracking-tight">
                Connect With Us
              </h3>

              <p className="mt-3 text-slate-500 text-xs md:text-sm leading-relaxed font-light max-w-xl mx-auto">
                Follow us on social media for updates, technological insights, and active ecosystem innovation stories.
              </p>

              {/* Floating Social Portals Grid */}
              <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-8">

                {/* Facebook portal */}
                <SocialPortalNode
                  href="https://facebook.com"
                  icon={<FaFacebookF />}
                  color="#1877f2"
                  glowColor="rgba(24, 119, 242, 0.25)"
                />

                {/* LinkedIn portal */}
                <SocialPortalNode
                  href="https://linkedin.com"
                  icon={<FaLinkedinIn />}
                  color="#0a66c2"
                  glowColor="rgba(10, 102, 194, 0.25)"
                />

                {/* Instagram portal */}
                <SocialPortalNode
                  href="https://instagram.com"
                  icon={<FaInstagram />}
                  color="#e1306c"
                  glowColor="rgba(225, 48, 108, 0.25)"
                />

                {/* GitHub portal */}
                <SocialPortalNode
                  href="https://github.com"
                  icon={<FaGithub />}
                  color="#24292e"
                  glowColor="rgba(36, 41, 46, 0.25)"
                />

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default ContactSection;