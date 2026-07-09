import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { translations } from "../../translations/translations";

// ================= DYNAMIC COUNTER ENGINE =================
function Counter({ endValue }) {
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
      
      const duration = 2000;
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

  return <span ref={ref}>{typeof count === "number" ? count.toLocaleString() : count}</span>;
}

// ================= DYNAMIC CONSTELLATION BACKDROP =================
function CapabilitiesBackground() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {/* Soft Blue Radial Glow Clusters */}
      <div className="absolute top-10 left-1/4 w-[600px] h-[600px] bg-blue-400/5 rounded-full blur-[140px]" />
      <div className="absolute bottom-20 right-1/4 w-[700px] h-[700px] bg-cyan-400/5 rounded-full blur-[160px]" />
    </div>
  );
}

// ================= DYNAMIC STATISTICS HEADER BAR =================
function StatsHeader() {
  const stats = [
    { value: "250", suffix: "+", label: "Projects Delivered", color: "#2563eb" },
    { value: "150", suffix: "+", label: "Happy Clients", color: "#06b6d4" },
    { value: "20", suffix: "+", label: "Industries Served", color: "#3b82f6" },
    { value: "99", suffix: "%", label: "Client Satisfaction", color: "#10b981" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16 relative z-10">
      {stats.map((stat, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: idx * 0.08, type: "spring", stiffness: 90 }}
          className="bg-white/80 backdrop-blur-md border border-slate-100 rounded-[20px] p-5 shadow-[0_4px_30px_rgba(0,0,0,0.01)] flex flex-col justify-center items-center text-center group hover:shadow-[0_15px_35px_rgba(37,99,235,0.04)] hover:border-blue-100 transition-all duration-300 select-none"
        >
          <h4 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight flex items-baseline leading-none justify-center">
            <Counter endValue={stat.value} />
            <span className="ml-0.5" style={{ color: stat.color }}>{stat.suffix}</span>
          </h4>
          <p className="text-[10px] md:text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-2.5">
            {stat.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

const previewCapabilities = [
  {
    title: "Artificial Intelligence",
    description: "Build intelligent AI models, automation platforms, LLM integrations, and predictive agents.",
    image: "/images/ai and data.jpeg",
    tags: ["Enterprise AI"],
    color: "#6366f1"
  },
  {
    title: "Enterprise Software",
    description: "Develop secure, scalable, enterprise-grade applications tailored to complex workflows.",
    image: "/images/cap_2.png",
    tags: ["Custom SaaS"],
    color: "#06b6d4"
  },
  {
    title: "Cloud & DevOps",
    description: "Deploy secure cloud-native architectures, container orchestration, and automated CI/CD pipelines.",
    image: "/images/cloud.jpeg",
    tags: ["Cloud Ops"],
    color: "#3b82f6"
  },
  {
    title: "Cybersecurity",
    description: "Secure systems through penetration testing, compliance auditing, and threat management.",
    image: "/images/culture_1.png",
    tags: ["SOC Compliance"],
    color: "#ec4899"
  },
  {
    title: "Data & Analytics",
    description: "Transform complex datasets into actionable insights using BI models and warehouse pipelines.",
    image: "/images/culture_3.png",
    tags: ["BI Dashboards"],
    color: "#14b8a6"
  },
  {
    title: "Digital Transformation",
    description: "Modernize legacy infrastructures using modern AI, cloud computing, and automation systems.",
    image: "/images/glass_building.png",
    tags: ["Modernization"],
    color: "#8b5cf6"
  }
];

function PreviewCard({ item, index, onSelectService }) {
  const serviceMock = {
    title: item.title === "Artificial Intelligence" ? "Artificial Intelligence & Automation" : 
           item.title === "Enterprise Software" ? "Enterprise Software Development" :
           item.title === "Cloud & DevOps" ? "Cloud Engineering" :
           item.title === "Cybersecurity" ? "Cybersecurity" :
           item.title === "Data & Analytics" ? "Data Engineering & Analytics" :
           "Digital Transformation",
    short: item.description,
    description: item.description,
    technologies: item.tags,
    process: item.tags.join(" → "),
    id: index
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      onClick={() => onSelectService && onSelectService(serviceMock)}
      className="group relative p-[1px] rounded-[16px] md:rounded-[24px] bg-transparent hover:bg-gradient-to-r hover:from-blue-600 hover:to-sky-400 hover:shadow-[0_25px_60px_rgba(37,99,235,0.08)] hover:-translate-y-2 shadow-sm transition-all duration-500 overflow-hidden cursor-pointer"
    >
      <div className="bg-white rounded-[15px] md:rounded-[23px] overflow-hidden flex flex-col h-full justify-between">
        
        {/* HD Image Wrapper */}
        <div className="relative overflow-hidden h-[80px] sm:h-[135px] md:h-[180px] w-full bg-slate-50 select-none">
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* Tag Overlay */}
          <div className="absolute top-4 left-4 z-10 pointer-events-none hidden sm:block">
            <span className="text-[8px] font-black tracking-widest uppercase bg-slate-900/80 backdrop-blur-md text-white px-2.5 py-1">
              {item.tags[0]}
            </span>
          </div>
        </div>

        {/* Content Details */}
        <div className="p-3 sm:p-6 flex-grow flex flex-col justify-between space-y-2 sm:space-y-4 text-left">
          <div className="space-y-1">
            <h3 className="text-[10px] sm:text-base md:text-lg font-black text-slate-950 leading-snug tracking-tight">
              {item.title}
            </h3>
            <p className="text-slate-500 leading-relaxed text-[11px] sm:text-xs font-medium hidden sm:block">
              {item.description}
            </p>
          </div>

          {/* Footer Trigger */}
          <div className="pt-2 sm:pt-4 border-t border-slate-100 flex items-center justify-between text-slate-500 group-hover:text-blue-600 transition-colors duration-200">
            <span className="text-[10px] font-bold uppercase tracking-wider hidden sm:inline-block">
              Explore Capability
            </span>
            <span className="text-xs sm:text-sm font-bold transform group-hover:translate-x-1.5 transition-transform duration-200">
              &rarr;
            </span>
          </div>
        </div>

      </div>
    </motion.div>
  );
}

// ================= MAIN SERVICES/CAPABILITIES SECTION =================
function BusinessCapabilities({ onSelectService, onExploreSolutions }) {
  return (
    <section
      id="services"
      className="bg-white text-black py-20 lg:py-24 relative z-10 overflow-hidden"
    >
      {/* Constellation backdrop */}
      <CapabilitiesBackground />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full relative z-10">
        
        {/* Header Title Section */}
        <div className="mb-12 max-w-4xl text-left">
          <span className="uppercase tracking-[0.35em] text-blue-600 font-extrabold text-[9px] bg-blue-50 border border-blue-100/50 px-3.5 py-1.5 rounded-none select-none">
            WHAT WE DELIVER
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-slate-950 mt-5 leading-[1.1]">
            Engineering Intelligent<br />Business Solutions.
          </h2>
          <p className="mt-4 text-slate-500 font-medium text-xs sm:text-sm max-w-[650px] leading-relaxed">
            LNRS Technologies helps startups, SMEs, and enterprises build intelligent software, AI-powered solutions, cloud platforms, enterprise applications, and secure digital ecosystems that accelerate business growth.
          </p>
        </div>

        {/* Dynamic Counters Bar */}
        <StatsHeader />

        {/* 6 Capabilities Cards Grid (3 cards per row on all viewports) */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-6 lg:gap-8">
          {previewCapabilities.map((item, index) => (
            <PreviewCard
              key={index}
              item={item}
              index={index}
              onSelectService={onSelectService}
            />
          ))}
        </div>

        {/* Bottom CTA Block */}
        <div className="mt-20 border-t border-slate-100 pt-16 text-center max-w-3xl mx-auto space-y-6">
          <h3 className="text-xl md:text-2xl font-black text-slate-950">
            Looking for More Solutions?
          </h3>
          <p className="text-slate-500 text-xs sm:text-sm max-w-lg mx-auto font-medium">
            Explore our complete portfolio of enterprise software, AI, cloud, cybersecurity, consulting, and digital transformation services.
          </p>
          <div className="pt-2">
            <button
              onClick={onExploreSolutions}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs tracking-wider uppercase shadow-md hover:shadow-blue-500/10 cursor-pointer transition-colors border-none rounded-none"
            >
              Explore All Solutions &rarr;
            </button>
          </div>
        </div>
        
      </div>
    </section>
  );
}

export default BusinessCapabilities;