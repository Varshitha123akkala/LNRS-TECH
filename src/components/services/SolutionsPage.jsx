import { useEffect } from "react";
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa";

const solutions = [
  {
    title: "Artificial Intelligence & Automation",
    description: "Build intelligent AI solutions, automation platforms, LLM integrations, AI agents, and predictive systems that improve business efficiency.",
    image: "/images/ai and data.jpeg",
    tags: ["Enterprise AI", "Neural Networks", "Agentic Workflows"],
    color: "#6366f1"
  },
  {
    title: "Enterprise Software Development",
    description: "Develop secure, scalable, enterprise-grade applications tailored to complex business requirements.",
    image: "/images/cap_2.png",
    tags: ["Custom SaaS", "Legacy Modernization", "High-Load Systems"],
    color: "#06b6d4"
  },
  {
    title: "Cloud Engineering",
    description: "Cloud-native architecture, migration, Kubernetes, DevOps pipelines, infrastructure automation, and scalable cloud platforms.",
    image: "/images/cloud.jpeg",
    tags: ["AWS & Azure", "Kubernetes Orchestration", "IaC Pipelines"],
    color: "#3b82f6"
  },
  {
    title: "Enterprise Applications",
    description: "Enterprise platforms that streamline operations, improve productivity, and automate business workflows.",
    image: "/images/culture_5.png",
    tags: ["ERP & CRM Systems", "HRMS & Payroll", "Operational Analytics"],
    color: "#a855f7"
  },
  {
    title: "Data Engineering & Analytics",
    description: "Transform business data into actionable insights using modern analytics, ETL pipelines, reporting, and visualization.",
    image: "/images/culture_3.png",
    tags: ["ETL Pipelines", "Data Warehousing", "BI Dashboards"],
    color: "#14b8a6"
  },
  {
    title: "Cybersecurity",
    description: "Enterprise security, penetration testing, identity management, compliance, and secure application development.",
    image: "/images/culture_1.png",
    tags: ["SOC Operations", "Penetration Testing", "ISO & GDPR Compliance"],
    color: "#ec4899"
  },
  {
    title: "Mobile & Web Applications",
    description: "Responsive web applications and enterprise mobile apps built for performance and scalability.",
    image: "/images/culture_6.png",
    tags: ["React & Native", "Cross-Platform", "PWA Architecture"],
    color: "#f59e0b"
  },
  {
    title: "DevOps & Automation",
    description: "Automate software delivery using modern DevOps pipelines and cloud infrastructure.",
    image: "/images/culture_4.png",
    tags: ["CI/CD Automations", "Docker Containerization", "GitOps Strategy"],
    color: "#10b981"
  },
  {
    title: "UI/UX Experience Design",
    description: "Create intuitive, modern, and accessible digital experiences focused on usability and business value.",
    image: "/images/about_us_hero_clean.png",
    tags: ["High-Fidelity Wireframes", "Interactive Prototypes", "Usability Studies"],
    color: "#ef4444"
  },
  {
    title: "Digital Transformation",
    description: "Modernize legacy systems using AI, cloud computing, automation, and intelligent enterprise technologies.",
    image: "/images/glass_building.png",
    tags: ["Business Model Redesign", "Cloud-First Migration", "Digital Workflows"],
    color: "#8b5cf6"
  },
  {
    title: "API Development & Integration",
    description: "Secure APIs, third-party integrations, payment gateways, enterprise middleware, and system connectivity.",
    image: "/images/cap_1.png",
    tags: ["Middleware Systems", "Connected Architectures", "Payment Gateways"],
    color: "#06b6d4"
  },
  {
    title: "Technology Consulting",
    description: "Technology strategy, solution architecture, modernization, cloud advisory, and enterprise consulting.",
    image: "/images/corporate_meeting.png",
    tags: ["Modernization Strategy", "Cloud Readiness Assessment", "Agile Advisory"],
    color: "#ec4899"
  }
];

function SolutionsPage({ onSelectService, onBack }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="bg-white text-slate-900 min-h-screen pb-24 relative overflow-hidden select-none">
      {/* Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-300/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[700px] h-[700px] bg-cyan-300/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Navigation & Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-24 relative z-10 text-left">
        {/* Solutions Breadcrumb */}
        <div className="flex items-center gap-2 mb-8 select-none">
          
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400">
            <span className="cursor-pointer hover:text-slate-800" onClick={onBack}>Home</span>
            <span className="text-slate-300 font-normal">/</span>
            <span className="text-blue-600 flex items-center gap-1">
              Solutions
              <span className="text-[8px] text-blue-500">▼</span>
            </span>
          </div>
        </div>

        {/* Hero Copy */}
        <div className="max-w-4xl mb-16">
          <span className="uppercase tracking-[0.35em] text-blue-600 font-extrabold text-[9px] bg-blue-50 border border-blue-100/50 px-3.5 py-1.5 rounded-none">
            OUR CAPABILITIES
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-slate-950 mt-5 leading-[1.1]">
            Enterprise Solutions &<br />Business Capabilities.
          </h1>
          <p className="mt-4 text-slate-500 font-medium text-xs sm:text-sm max-w-2xl leading-relaxed">
            Accelerate your business modernization with LNRS Technologies' full suite of cloud, artificial intelligence, data engineering, custom software, and technology consulting offerings.
          </p>
        </div>

        {/* 12 capability cards grid (3 columns on all viewports) */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-6 lg:gap-8">
          {solutions.map((item, index) => {
            const serviceMock = {
              title: item.title,
              short: item.description,
              description: item.description,
              technologies: item.tags,
              process: item.tags.join(" → "),
              id: index
            };

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.04 }}
                onClick={() => onSelectService && onSelectService(serviceMock)}
                className="group relative p-[1px] rounded-[16px] md:rounded-[24px] bg-transparent hover:bg-gradient-to-r hover:from-blue-600 hover:to-sky-400 hover:shadow-[0_25px_60px_rgba(37,99,235,0.08)] hover:-translate-y-2 shadow-sm transition-all duration-500 overflow-hidden cursor-pointer"
              >
                <div className="bg-white rounded-[15px] md:rounded-[23px] overflow-hidden flex flex-col h-full justify-between">
                  {/* Image Wrapper */}
                  <div className="relative overflow-hidden h-[80px] sm:h-[135px] md:h-[180px] w-full bg-slate-50 select-none">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 z-10 pointer-events-none hidden sm:block">
                      <span className="text-[8px] font-black tracking-widest uppercase bg-slate-900/80 backdrop-blur-md text-white px-2.5 py-1">
                        {item.tags[0]}
                      </span>
                    </div>
                  </div>

                  {/* Content details */}
                  <div className="p-3 sm:p-6 flex-grow flex flex-col justify-between space-y-2 sm:space-y-4 text-left">
                    <div className="space-y-1">
                      <h3 className="text-[10px] sm:text-base md:text-lg font-black text-slate-950 leading-snug tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-slate-500 leading-relaxed text-[11px] sm:text-xs font-medium hidden sm:block">
                        {item.description}
                      </p>
                    </div>

                    {/* Learn More Button */}
                    <div className="pt-2 sm:pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600 group-hover:text-blue-700 transition-colors hidden sm:inline-block">
                        Learn More
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1.5 transition-all duration-200">
                        &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default SolutionsPage;
