import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { translations } from "../../translations/translations";
import {
  FaBrain,
  FaLaptopCode,
  FaCloud,
  FaPalette,
  FaBullhorn,
  FaDatabase,
  FaArrowRight,
  FaUserGraduate,
  FaBriefcase,
  FaTrophy,
  FaGraduationCap
} from "react-icons/fa";

// ================= DYNAMIC COUNTER ENGINE =================
function Counter({ endValue, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(endValue.replace(/\D/g, ""), 10);
      if (isNaN(end)) {
        setCount(endValue);
        return;
      }
      
      const duration = 2000; // 2 seconds counting duration
      const totalSteps = 60;
      const stepTime = duration / totalSteps;
      const increment = end / totalSteps;
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          start = end;
          clearInterval(timer);
        }
        setCount(Math.floor(start));
      }, stepTime);
      
      return () => clearInterval(timer);
    }
  }, [isInView, endValue]);

  return (
    <span ref={ref}>
      {typeof count === "number" ? count.toLocaleString() : count}
      {suffix}
    </span>
  );
}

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
          word.includes("Experiences.") || 
          word.includes("Modern") || 
          word.includes("Digital") || 
          word.includes("AI-Powered") ||
          word.includes("Ecosystem");
          
        return (
          <motion.span
            variants={child}
            key={index}
            className={`inline-block mr-3 ${
              isHighlighted 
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

// ================= ECOSYSTEM CONNECTED VECTOR BACKGROUND =================
function EcosystemBackground() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {/* Premium Luxury Dot Grid */}
      <div 
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage: `radial-gradient(#94a3b8 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Floating Soft Ambient Glow Clusters */}
      <div className="absolute top-12 left-1/4 w-[500px] h-[500px] bg-cyan-300/10 rounded-full blur-[140px] animate-pulse pointer-events-none" style={{ animationDuration: "10s" }} />
      <div className="absolute bottom-20 right-1/4 w-[550px] h-[550px] bg-purple-300/10 rounded-full blur-[140px] animate-pulse pointer-events-none" style={{ animationDuration: "14s" }} />
      <div className="absolute top-1/2 left-2/3 w-[350px] h-[350px] bg-indigo-300/10 rounded-full blur-[120px] animate-pulse pointer-events-none" style={{ animationDuration: "8s" }} />

      {/* Slow-Drifting Floating AI Elements */}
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
      
      {/* Intelligent Pathway Grid Vector Overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.07] stroke-slate-500 pointer-events-none" fill="none">
        <path d="M -100,200 Q 300,50 800,400 T 1700,200" strokeWidth="1.5" strokeDasharray="12 6" />
        <path d="M 100,900 C 500,700 900,1100 1500,800" strokeWidth="1.5" strokeDasharray="8 8" />
        <path d="M 1200,100 L 900,600 L 300,400" strokeWidth="1.2" />
      </svg>
    </div>
  );
}

// ================= DYNAMIC STATISTICS HEADER BAR =================
function StatsHeader() {
  const stats = [
    { value: "10000", suffix: "+", label: "Students Trained", icon: <FaUserGraduate />, color: "#06b6d4" },
    { value: "200", suffix: "+", label: "Industry Projects", icon: <FaBriefcase />, color: "#0ea5e9" },
    { value: "95", suffix: "%", label: "Career Growth", icon: <FaTrophy />, color: "#38bdf8" },
    { value: "24", suffix: "/7 Support", label: "AI Learning Support", icon: <FaGraduationCap />, color: "#0284c7" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16 relative z-10">
      {stats.map((stat, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: idx * 0.1, type: "spring", stiffness: 100 }}
          className="bg-white/85 backdrop-blur-2xl border border-slate-200/50 rounded-[20px] p-4 shadow-[0_8px_30px_rgba(0,0,0,0.01)] flex items-center gap-3.5 group hover:shadow-[0_15px_35px_rgba(14,165,233,0.06)] hover:border-sky-200 transition-all duration-300"
        >
          <div 
            style={{ color: stat.color, backgroundColor: `${stat.color}08` }}
            className="w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center text-lg md:text-xl transition-transform duration-500 group-hover:scale-110"
          >
            {stat.icon}
          </div>
          <div>
            <h4 className="text-lg md:text-xl font-semibold text-slate-900 tracking-tight flex items-baseline leading-none">
              <Counter endValue={stat.value} suffix="" />
              <span className="ml-0.5" style={{ color: stat.color }}>{stat.suffix}</span>
            </h4>
            <p className="text-[9px] md:text-[10px] font-semibold text-slate-400 uppercase tracking-wider mt-1">
              {stat.label}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// ================= 3D PERSPECTIVE MOUSE TILT COURSE CARD =================
function AICourseCard({ service, meta, index, onSelectService }) {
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
    const rX = -(mouseY / (height / 2)) * 9; // 9 degrees max tilt
    const rY = (mouseX / (width / 2)) * 9; // 9 degrees max tilt
    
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
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.08, type: "spring", stiffness: 80 }}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${isHovered ? 1.015 : 1}, ${isHovered ? 1.015 : 1}, 1)`,
        transition: isHovered ? "none" : "transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.6s ease",
        transformStyle: "preserve-3d",
      }}
    className="group relative bg-white/75 backdrop-blur-xl border border-slate-200/60 rounded-[24px] overflow-hidden shadow-[0_10px_35px_rgba(0,0,0,0.015)] hover:shadow-[0_25px_60px_rgba(14,165,233,0.09)] transition-all duration-300 flex flex-col min-h-[460px] z-10"
    >
      {/* Spotlight Hover Radial Glow Effect */}
      <div
        className="absolute pointer-events-none transition-opacity duration-500 z-0"
        style={{
          width: "350px",
          height: "350px",
          background: `radial-gradient(circle, ${meta.glowColor} 0%, transparent 70%)`,
          left: coords.x - 175,
          top: coords.y - 175,
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Interactive Cyber Neon Inner Grid Shadow */}
      <div 
        className="absolute inset-0 rounded-[24px] border-[1.5px] border-transparent pointer-events-none z-20 transition-colors duration-500"
        style={{
          boxShadow: isHovered ? `inset 0 0 15px ${meta.color}08` : "none"
        }}
      />

      {/* Cinematic Top Image Area */}
      <div className="relative overflow-hidden h-[200px] m-3.5 rounded-[18px] z-10 bg-slate-950 group-hover:shadow-md transition-shadow duration-300">
        <div className="absolute inset-0 bg-slate-950/20 z-10 transition-colors duration-500 group-hover:bg-slate-950/5" />
        
        {/* Parallax Image Zoom */}
        <motion.img
          src={meta.image}
          alt={service.title}
          style={{
            transform: isHovered ? `scale(1.08) translateZ(10px)` : "scale(1) translateZ(0px)",
            transition: "transform 0.9s cubic-bezier(0.25, 1, 0.5, 1)"
          }}
          className="w-full h-full object-cover z-0"
        />

        {/* Diagonal sweeping shine animation */}
        <div 
          className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-r from-transparent via-white/25 to-transparent w-[200%] -skew-x-12 translate-x-[-100%] transition-transform"
          style={{
            transform: isHovered ? "translateX(100%)" : "translateX(-100%)",
            transitionDuration: "1.3s",
            transitionTimingFunction: "cubic-bezier(0.25, 1, 0.5, 1)"
          }}
        />


        {/* Category Floating Icon Badge */}
        <div 
          style={{ 
            background: `linear-gradient(135deg, ${meta.color}, ${meta.color}dd)`,
            transform: isHovered ? "translateZ(30px) scale(1.03)" : "translateZ(0px) scale(1)"
          }}
          className="absolute bottom-3.5 left-3.5 z-20 w-10 h-10 rounded-xl flex items-center justify-center text-white text-lg shadow-lg border border-white/10 transition-transform duration-500"
        >
          <div className="animate-pulse" style={{ animationDuration: "3s" }}>{meta.icon}</div>
        </div>
      </div>

      {/* Main Details Body */}
      <div className="p-5 pt-2 flex flex-col flex-grow z-10" style={{ transformStyle: "preserve-3d" }}>
        <h3 
          style={{ transform: "translateZ(15px)" }}
          className="text-lg md:text-xl font-semibold text-slate-900 group-hover:text-black transition-colors duration-300 leading-snug"
        >
          {service.title}
        </h3>

        <p className="text-slate-500 leading-relaxed text-xs mt-2.5 font-light">
          {service.short}
        </p>

        {/* Motivation Layer: Career Opportunities Panel */}
        <div 
          className="mt-4 border-t border-slate-100 pt-4 flex flex-col gap-2 relative overflow-hidden"
          style={{ 
            transform: "translateZ(15px)"
          }}
        >
          <div className="text-[9px] font-semibold tracking-widest text-slate-400 uppercase">
            Future Career Outcomes
          </div>
          
          <div className="flex flex-col gap-1.5">
            {meta.careers.map((career, cIdx) => (
              <div key={cIdx} className="text-xs text-slate-700 font-semibold flex items-center gap-1.5">
                <span 
                  style={{ color: meta.color }} 
                  className="text-[9px] transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  →
                </span>
                {career}
              </div>
            ))}
          </div>
        </div>

        {/* CTA Action button */}
        <div className="mt-auto pt-4">
          <motion.button
            onClick={() => onSelectService(service)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{ 
              borderColor: isHovered ? meta.color : "#e2e8f0",
              backgroundColor: isHovered ? "black" : "white"
            }}
            className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-full border text-sm font-bold shadow-sm transition-all duration-300"
          >
            <span className={isHovered ? "text-white" : "text-slate-800"}>Explore Program Details</span>
            <FaArrowRight 
              style={{ color: isHovered ? "#06b6d4" : "#475569" }}
              className="text-xs transition-transform duration-300 group-hover:translate-x-1.5" 
            />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

const cardMetadata = [
  {
    icon: <FaBrain />,
    color: "#6366f1",
    accentGradient: "from-indigo-500 to-purple-500",
    glowColor: "rgba(99, 102, 241, 0.15)",
    aiScore: "99%",
    careers: ["AI Engineer", "Machine Learning Engineer", "Data Scientist"],
    image: "/images/ai and data.jpeg",
  },
  {
    icon: <FaLaptopCode />,
    color: "#06b6d4",
    accentGradient: "from-cyan-500 to-blue-500",
    glowColor: "rgba(6, 182, 212, 0.15)",
    aiScore: "98%",
    careers: ["Frontend Engineer", "Full Stack Engineer", "Web Architect"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  },
  {
    icon: <FaCloud />,
    color: "#3b82f6",
    accentGradient: "from-blue-500 to-indigo-500",
    glowColor: "rgba(59, 130, 246, 0.15)",
    aiScore: "97%",
    careers: ["Cloud Solutions Architect", "DevOps Engineer", "Site Reliability Engineer"],
    image: "/images/cloud.jpeg",
  },
  {
    icon: <FaPalette />,
    color: "#a855f7",
    accentGradient: "from-purple-500 to-pink-500",
    glowColor: "rgba(168, 85, 247, 0.15)",
    aiScore: "96%",
    careers: ["Product Designer", "UX Researcher", "UI Architect"],
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d",
  },
  {
    icon: <FaBullhorn />,
    color: "#ec4899",
    accentGradient: "from-pink-500 to-rose-500",
    glowColor: "rgba(236, 72, 153, 0.15)",
    aiScore: "94%",
    careers: ["Marketing Strategist", "Growth Hacker", "Performance Marketer"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
  },
  {
    icon: <FaDatabase />,
    color: "#14b8a6",
    accentGradient: "from-teal-500 to-emerald-500",
    glowColor: "rgba(20, 184, 166, 0.15)",
    aiScore: "98%",
    careers: ["Frontend Developer", "Backend Developer", "Software Engineer"],
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
  },
];

// ================= MAIN SERVICESSECTION CONTAINER =================
function ModernServices({ onSelectService }) {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section
      id="services"
      className="bg-white text-black py-12 lg:py-16 relative z-10 overflow-hidden"
    >
      {/* Ecosystem Connected vector overlay */}
      <EcosystemBackground />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full relative z-10">
        
        {/* Apple-style Staggered Reveal Heading */}
        <div className="mb-16 max-w-4xl">
          <span className="uppercase tracking-[0.35em] text-cyan-500 font-semibold text-[10px] bg-cyan-500/5 px-3.5 py-1.5 rounded-full border border-cyan-400/20 select-none">
            {t.services.heading}
          </span>
          <div className="pt-5">
            <AnimatedTitle text={t.services.title} />
          </div>
        </div>

        {/* Dynamic Glassmorphic Stats counters row */}
        <StatsHeader />

        {/* 3D Tilting Cards Connected Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {t.services.cards.map((service, index) => (
            <AICourseCard
              key={index}
              service={service}
              meta={cardMetadata[index]}
              index={index}
              onSelectService={onSelectService}
            />
          ))}
        </div>
        
      </div>
    </section>
  );
}

export default ModernServices;