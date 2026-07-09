import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaArrowLeft, 
  FaArrowRight,
  FaChevronDown, 
  FaCode, 
  FaUsers, 
  FaGraduationCap, 
  FaBriefcase, 
  FaHeart, 
  FaLightbulb, 
  FaRocket, 
  FaRobot, 
  FaCloud, 
  FaShieldAlt, 
  FaDatabase, 
  FaUserAstronaut, 
  FaPaperPlane,
  FaCogs,
  FaChartLine,
  FaCertificate
} from "react-icons/fa";

// ================= HERO BANNER COMMON DESIGN =================
function SubpageHero({ title, subtitle, bgImage }) {
  return (
    <div className="relative w-full h-[55vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
      {/* Dark tint overlay */}
      <div className="absolute inset-0 bg-slate-950/40 z-10" />
      
      {/* Background Image with Zoom */}
      <motion.img 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        src={bgImage} 
        alt={title} 
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      
      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-4xl">
        <motion.h1 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight tracking-tight drop-shadow-md"
        >
          {title}
        </motion.h1>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-4 text-base sm:text-lg md:text-xl text-slate-100 font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-sm"
        >
          {subtitle}
        </motion.p>
      </div>
    </div>
  );
}

// ================= PAGE 1: WHY JOIN LNRS =================
function WhyJoin() {
  const cards = [
    {
      icon: <FaRocket className="text-blue-500 text-3xl" />,
      title: "Meaningful Projects",
      desc: "Work on real-world systems, cloud applications, and software architectures that drive high business value globally."
    },
    {
      icon: <FaRobot className="text-cyan-500 text-3xl" />,
      title: "AI & Emerging Technologies",
      desc: "Integrate intelligent features, Generative AI models, and autonomous AI agents directly into enterprise workflows."
    },
    {
      icon: <FaGraduationCap className="text-indigo-500 text-3xl" />,
      title: "Learning Culture",
      desc: "Grow your skill sets continuously with certifications, internal developer workshops, and direct executive mentorship."
    },
    {
      icon: <FaBriefcase className="text-violet-500 text-3xl" />,
      title: "Career Growth",
      desc: "Follow structured milestones designed to reward capability and leadership, enabling you to step up confidently."
    },
    {
      icon: <FaLightbulb className="text-yellow-500 text-3xl" />,
      title: "Innovation Labs",
      desc: "Explore new frameworks, prototype ideas in R&D sprints, and challenge standard tech implementations."
    },
    {
      icon: <FaUsers className="text-emerald-500 text-3xl" />,
      title: "Collaborative Environment",
      desc: "Engage with supportive engineering teams built on clear communication, transparency, and product focus."
    }
  ];

  return (
    <div className="bg-[#f8fafc] text-slate-900 pb-20">
      <SubpageHero 
        title="Why Choose LNRS Technologies" 
        subtitle="Empowering developers, analysts, and tech visionaries to build high-impact digital solutions in an innovation-led culture."
        bgImage="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
      />
      
      <div className="max-w-7xl mx-auto px-6 mt-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-600 block mb-2">Our Core Value Proposition</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">An Engineering-First Workplace</h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            At LNRS, we prioritize clean code, scalable architecture, and continuous technical growth. We skip the corporate red tape so you can focus on building outstanding technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div 
              key={i}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 group text-left relative overflow-hidden"
            >
              {/* Subtle hover background glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="w-14 h-14 rounded-xl bg-slate-50 flex items-center justify-center mb-6 border border-slate-100 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors duration-300">
                {card.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-950 mb-3 group-hover:text-blue-600 transition-colors">{card.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ================= PAGE 2: INTERNSHIP PROGRAM =================
function Internship() {
  const steps = [
    { name: "Registration", desc: "Submit your resume and academic details through our intake form." },
    { name: "Screening", desc: "Short online logic & programming assessment followed by a brief chat." },
    { name: "Training", desc: "2-4 weeks of structured tech bootcamp covering modern tech stacks." },
    { name: "Project Assignment", desc: "Get embedded inside active development teams working on client platforms." },
    { name: "Evaluation", desc: "Regular code reviews and final milestone feedback with engineering leads." },
    { name: "Certification", desc: "Receive your program certificate and potential placement offer." }
  ];

  return (
    <div className="bg-white text-slate-900 pb-20">
      <SubpageHero 
        title="Internship Program" 
        subtitle="Turn theoretical knowledge into industry-grade code with mentorship from principal architects."
        bgImage="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
      />

      <div className="max-w-7xl mx-auto px-6 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="text-left space-y-6">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-600 block">The Experience</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">Fast-Track Your Developer Journey</h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We treat our interns as active engineers. From day one, you'll be writing code, contributing to code reviews, participating in standups, and deploying modules.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-100">
                <FaCode className="text-blue-600 text-xl mb-3" />
                <h4 className="font-bold text-slate-950 text-sm mb-1">Live Projects</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">Contribute directly to production repositories.</p>
              </div>
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-100">
                <FaUsers className="text-indigo-600 text-xl mb-3" />
                <h4 className="font-bold text-slate-950 text-sm mb-1">Mentorship</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">Weekly 1-on-1 shadow calls with senior staff.</p>
              </div>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-video border border-slate-100">
            <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80" alt="Mentoring" className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>

        {/* Vertical Timeline */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-600 block mb-2">Program Timeline</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950">How the Program Unfolds</h3>
          </div>

          <div className="relative border-l-2 border-slate-100 pl-8 ml-4 space-y-12">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative text-left"
              >
                {/* Step circle */}
                <div className="absolute -left-[45px] top-1.5 w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-black border-4 border-white shadow">
                  {idx + 1}
                </div>
                <h4 className="text-base font-bold text-slate-950 mb-1">{step.name}</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ================= PAGE 3: FRESHERS PROGRAM =================
function Freshers() {
  const roadmap = [
    { stage: "Bootcamp Academy", duration: "Month 1-2", desc: "Core algorithms, advanced syntax, cloud setup, and software paradigms." },
    { stage: "Shadowing Sprints", duration: "Month 3", desc: "Collaborate on sandboxed modules alongside mid-level and senior engineers." },
    { stage: "Project Embedding", duration: "Month 4-6", desc: "Take ownership of feature developments on active platforms." },
    { stage: "Performance Evaluation", duration: "Month 6", desc: "Technical review and formal transition to Associate Software Engineer." }
  ];

  return (
    <div className="bg-[#f8fafc] text-slate-900 pb-20">
      <SubpageHero 
        title="Freshers Program" 
        subtitle="Start your tech career with structured learning, certifications, and project placements."
        bgImage="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80"
      />

      <div className="max-w-7xl mx-auto px-6 mt-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-600 block mb-2">Upskilling Infrastructure</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950">Bridge the Industry Gap</h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            Our academy is designed to turn university graduates into production-ready software engineers. We focus on hands-on code development, cloud operations, and architecting systems.
          </p>
        </div>

        {/* Roadmap Animation */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative mt-12 mb-16">
          {roadmap.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative text-left"
            >
              {/* Connecting arrow indicator for desktop */}
              {idx < 3 && (
                <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 z-20 text-slate-300 text-lg">
                  ➔
                </div>
              )}
              <span className="text-[10px] font-bold text-blue-600 tracking-wider block mb-1">{step.duration}</span>
              <h4 className="font-extrabold text-slate-950 text-sm sm:text-base mb-2">{step.stage}</h4>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ================= PAGE 4: EXPERIENCED PROFESSIONALS =================
function Experienced() {
  const engineeringTeams = [
    { title: "Software Engineers & Architects", desc: "Build enterprise services in Java, Python, .NET, Node.js, and modern React stacks with focus on concurrency and performance." },
    { title: "AI & ML Specialists", desc: "Design data pipelines, fine-tune models, and deploy production automation using LLMs, LangChain, and PyTorch." },
    { title: "Cloud & DevOps Practitioners", desc: "Automate containerized deployments on AWS and Azure using Terraform, Kubernetes, and continuous pipelines." },
    { title: "SAP & Enterprise Consultants", desc: "Configure baselines, orchestrate data integrations via SAP CPI, and build custom ABAP/HANA systems." }
  ];

  return (
    <div className="bg-white text-slate-900 pb-20">
      <SubpageHero 
        title="Experienced Professionals" 
        subtitle="Lead architecture, implement core layers, and solve scalability challenges for global organizations."
        bgImage="https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=1200&q=80"
      />

      <div className="max-w-7xl mx-auto px-6 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="text-left space-y-6">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-600 block">Who We Seek</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">Scale Your Engineering Impact</h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We look for independent thinkers who choose the right tool for the job. Our senior staff are mentors, designers, and clean-coder advocates who lead features from conception to operations.
            </p>
          </div>
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 text-left">
            <h3 className="text-lg font-bold text-slate-950 mb-4">Core Capability Alignment</h3>
            <ul className="space-y-3.5 text-xs sm:text-sm text-slate-600 font-medium">
              <li className="flex items-start gap-2.5">
                <span className="text-blue-600 mt-1">✔</span>
                <span>Deep competence in system design, caching layers, and database optimization.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-blue-600 mt-1">✔</span>
                <span>Strong affinity for CI/CD integrations, automated tests, and containerization.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-blue-600 mt-1">✔</span>
                <span>Passion for mentoring junior engineers and promoting engineering best practices.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {engineeringTeams.map((team, idx) => (
            <div key={idx} className="bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-100 text-left">
              <h4 className="font-extrabold text-slate-950 text-sm sm:text-base mb-2">{team.title}</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{team.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ================= PAGE 5: COMPANY CULTURE =================
function CompanyCulture() {
  const images = [
    "/images/culture_1.png",
    "/images/culture_2.png",
    "/images/culture_3.png",
    "/images/culture_4.png",
    "/images/culture_5.png",
    "/images/culture_6.png"
  ];

  return (
    <div className="bg-[#f8fafc] text-slate-900 pb-20">
      <SubpageHero 
        title="Company Culture" 
        subtitle="A high-performance workspace engineered for focus, transparent collaboration, and shared success."
        bgImage="/images/culture_1.png"
      />

      <div className="max-w-7xl mx-auto px-6 mt-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-600 block mb-2">Life at LNRS</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950">Engineering Collaboration</h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            Our culture values focus blocks, peer reviews, and open tech-talks. We keep meetings minimal and outputs clear, ensuring you have the head space to write great code.
          </p>
        </div>

        {/* Masonry image layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="break-inside-avoid rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 transition-all duration-300 group"
            >
              <img src={img} alt={`Culture ${i}`} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ================= PAGE 6: LEARNING & DEVELOPMENT =================
function LearningDevelopment() {
  const events = [
    { title: "Weekly Dev Talks", desc: "Internal developer presentations sharing architecture patterns, optimization metrics, and tech stacks." },
    { title: "AI & ML Upskilling", desc: "Structured cohorts covering GenAI API orchestration, vector stores, and custom pipeline fine-tune setups." },
    { title: "Cloud Certifications", desc: "Full reimbursement and study resources for AWS Solution Architect and Azure certification tracks." },
    { title: "Annual Innovation Sprint", desc: "48-hour internal hackathon to develop custom integrations, workflow scripts, and test-automation setups." }
  ];

  return (
    <div className="bg-white text-slate-900 pb-20">
      <SubpageHero 
        title="Learning & Development" 
        subtitle="Access learning resources, tech bootcamps, and certification tracks to stay at the cutting edge."
        bgImage="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=1200&q=80"
      />

      <div className="max-w-7xl mx-auto px-6 mt-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-600 block mb-2">Our Training Infrastructure</span>
            <h3 className="text-3xl font-extrabold text-slate-950">Scale Your Domain Knowledge</h3>
          </div>

          <div className="space-y-8">
            {events.map((event, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-left flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 font-bold shrink-0 mt-0.5">
                  {idx + 1}
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-950 text-base mb-1">{event.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{event.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ================= PAGE 7: EMPLOYEE BENEFITS =================
function EmployeeBenefits() {
  const benefits = [
    { icon: <FaGraduationCap className="text-blue-600 text-2xl" />, name: "Education Support", desc: "Reimbursements for active technical courses, tech books, and certification vouchers." },
    { icon: <FaUsers className="text-indigo-600 text-2xl" />, name: "Mentorship Frameworks", desc: "Collaborate directly with senior system architects and industry technology leads." },
    { icon: <FaBriefcase className="text-violet-600 text-2xl" />, name: "Milestone Tracking", desc: "Clear, transparent reviews twice a year with performance indicators." },
    { icon: <FaHeart className="text-pink-600 text-2xl" />, name: "Wellness Coverage", desc: "Comprehensive health insurance options for you and your direct dependents." },
    { icon: <FaLightbulb className="text-yellow-600 text-2xl" />, name: "Focus Blocks", desc: "We structure our calendars to preserve developers' coding blocks, keeping meetings short." },
    { icon: <FaRocket className="text-emerald-600 text-2xl" />, name: "Recognition Program", desc: "Spot awards and bonuses for high performers executing core integrations." }
  ];

  return (
    <div className="bg-[#f8fafc] text-slate-900 pb-20">
      <SubpageHero 
        title="Employee Benefits" 
        subtitle="A balanced compensation structure designed to reward ownership, performance, and continuous growth."
        bgImage="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80"
      />

      <div className="max-w-7xl mx-auto px-6 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm text-left hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100 mb-6">
                {benefit.icon}
              </div>
              <h4 className="font-extrabold text-slate-950 text-base mb-2">{benefit.name}</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ================= PAGE 8: INNOVATION AT LNRS =================
function InnovationAtLNRS() {
  const cards = [
    { title: "Artificial Intelligence", desc: "Orchestrating multi-agent architectures, fine-tuning task-specific models, and setting up vector indexes." },
    { title: "Cloud Computing", desc: "Designing multi-zone serverless architectures, custom load balancers, and Terraform state parameters." },
    { title: "Enterprise Software", desc: "Refactoring monolithic modules into highly optimized microservices communicating via event buses." },
    { title: "Digital Transformation", desc: "Replacing legacy systems with modern responsive interfaces, unified data syncs, and REST APIs." }
  ];

  return (
    <div className="bg-white text-slate-900 pb-20">
      <SubpageHero 
        title="Innovation at LNRS" 
        subtitle="How we leverage emerging technologies and cloud infrastructure to create performant enterprise platforms."
        bgImage="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80"
      />

      <div className="max-w-7xl mx-auto px-6 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="text-left space-y-6">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-600 block">Engineering Excellence</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950">Architecting Modern Systems</h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We look past the buzzwords. Our engineering team researches and applies technology with clear focus on performance, system reliability, and long-term codebase health.
            </p>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-video border border-slate-100">
            <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80" alt="Tech" className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cards.map((c, idx) => (
            <div key={idx} className="bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-100 text-left">
              <h4 className="font-extrabold text-slate-950 text-sm sm:text-base mb-2">{c.title}</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ================= PAGE 9: HIRING JOURNEY =================
function HiringJourney() {
  const steps = [
    { title: "Application Review", desc: "Submit your details. Our recruiters screen applications against tech and role parameters." },
    { title: "Initial Conversation", desc: "A brief phone chat regarding your experience, career outlook, and basic expectations." },
    { title: "Technical Review", desc: "A pair-programming session focused on clean code, system architecture, and algorithms." },
    { title: "HR Discussion", desc: "Align expectations, team culture fit, benefits structure, and career milestones." },
    { title: "Offer Extended", desc: "Official offer proposal along with detailed breakdowns of our compensation package." },
    { title: "Onboarding Launch", desc: "Embedded team welcome, device configuration, and mentorship introduction." }
  ];

  return (
    <div className="bg-[#f8fafc] text-slate-900 pb-20">
      <SubpageHero 
        title="Our Hiring Process" 
        subtitle="A transparent, engineer-friendly recruitment pipeline built to assess real capability."
        bgImage="https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=1200&q=80"
      />

      <div className="max-w-7xl mx-auto px-6 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s, idx) => (
            <motion.div 
              key={idx}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-sm text-left relative"
            >
              <div className="absolute top-6 right-6 text-slate-200 text-3xl font-black">{idx + 1}</div>
              <h4 className="font-extrabold text-slate-950 text-base mb-3 pt-4">{s.title}</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ================= PAGE 10: FREQUENTLY ASKED QUESTIONS =================
function FAQItem({ q, a }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden transition-all duration-300 text-left">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 px-6 flex justify-between items-center bg-transparent border-0 font-bold text-slate-950 text-sm sm:text-base cursor-pointer focus:outline-none"
      >
        <span>{q}</span>
        <FaChevronDown className={`text-slate-400 text-xs transition-transform duration-300 ${isOpen ? "rotate-180 text-blue-600" : ""}`} />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium border-t border-slate-100/50 pt-3">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FrequentlyAskedQuestions() {
  const faqs = [
    { q: "How do internships work at LNRS?", a: "Interns are paired with senior guides and embedded inside active client feature sprints. Programs run for 3-6 months with monthly performance milestones and clear pathways for ASE conversions." },
    { q: "How long is the hiring journey?", a: "Typically 2 to 3 weeks. We value your schedule, keeping stages compact: Screening assessment ➔ 1 Technical pair-programming session ➔ Cultural check ➔ Decision." },
    { q: "What technical stacks does LNRS build on?", a: "We build modern microservice systems using Java, Python, Node.js, React, and Next.js, running inside containerized AWS/Azure architectures managed via Terraform." },
    { q: "Are graduates eligible for full-time ASE placements?", a: "Yes, our Freshers Program hires and trains fresh graduates annually, onboarding them through the internal engineering bootcamp." },
    { q: "Do you provide training?", a: "Yes, extensive upskilling programs for all levels, covering backend layers, data pipelines, cloud setups, and custom configurations." }
  ];

  return (
    <div className="bg-white text-slate-900 pb-20">
      <SubpageHero 
        title="Frequently Asked Questions" 
        subtitle="Got questions regarding our intakes, assessments, or workflows? We've got answers."
        bgImage="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=1200&q=80"
      />

      <div className="max-w-4xl mx-auto px-6 mt-20 space-y-4">
        {faqs.map((f, i) => (
          <FAQItem key={i} q={f.q} a={f.a} />
        ))}
      </div>
    </div>
  );
}

// ================= PAGE 11: EMPLOYEE STORIES =================
function EmployeeStories() {
  const stories = [
    {
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
      name: "Divya Sharma",
      role: "Lead Software Architect",
      desc: "Starting as a mid-level engineer, I was given early ownership of our SAP CPI integration layers. The direct mentorship from our principal leads enabled me to design platforms from scratch and advance to architecture roles."
    },
    {
      img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80",
      name: "Amit Patel",
      role: "Senior AI Engineer",
      desc: "At LNRS, we avoid superficial prototypes. I led the deployment of task-specific language models inside automated enterprise ticket classifiers, syncing indexes that directly improved response rates across client platforms."
    },
    {
      img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80",
      name: "Sneha Reddy",
      role: "Associate DevOps Engineer",
      desc: "Coming in via the Freshers bootcamp, I shadowed our AWS leads configuring serverless architectures. The step-by-step training on Terraform setups gave me the confidence to write deployment scripts on active staging environments."
    }
  ];

  return (
    <div className="bg-[#f8fafc] text-slate-900 pb-20">
      <SubpageHero 
        title="Employee Stories" 
        subtitle="Learn how our engineering team has scaled their skill sets and taken ownership of enterprise platforms."
        bgImage="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80"
      />

      <div className="max-w-7xl mx-auto px-6 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm text-left hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <img src={story.img} alt={story.name} className="w-14 h-14 rounded-full object-cover border border-slate-100 shadow-inner" />
                <div>
                  <h4 className="font-extrabold text-slate-950 text-sm sm:text-base leading-tight">{story.name}</h4>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mt-1">{story.role}</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium italic">"{story.desc}"</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ================= PAGE 12: CONTACT HR =================
function ContactHR() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white text-slate-900 pb-20">
      <SubpageHero 
        title="Contact Careers Team" 
        subtitle="Submit your resume or send general inquiries directly to our technology recruitment desk."
        bgImage="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
      />

      <div className="max-w-2xl mx-auto px-6 mt-20 bg-slate-50 border border-slate-100 rounded-3xl p-8 sm:p-10 shadow-sm">
        <div className="text-left mb-8">
          <h3 className="text-xl sm:text-2xl font-black text-slate-950 mb-2">Ready to Start Your Journey?</h3>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">Fill in your information below, and our HR team will review your application within 2-3 business days.</p>
        </div>

        {submitted ? (
          <div className="p-8 rounded-2xl bg-blue-50 border border-blue-100 text-center">
            <h4 className="text-blue-600 font-extrabold text-lg mb-2">Application Received!</h4>
            <p className="text-xs text-slate-600 font-medium">Thank you for applying. We will get in touch with you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-2 block">Full Name</label>
                <input required type="text" className="w-full bg-white border border-slate-200 focus:border-blue-500 focus:outline-none rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-800 font-medium transition-colors" />
              </div>
              <div>
                <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-2 block">Email Address</label>
                <input required type="email" className="w-full bg-white border border-slate-200 focus:border-blue-500 focus:outline-none rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-800 font-medium transition-colors" />
              </div>
            </div>

            <div>
              <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-2 block">Preferred Role</label>
              <select className="w-full bg-white border border-slate-200 focus:border-blue-500 focus:outline-none rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-800 font-medium transition-colors">
                <option>Internship Program</option>
                <option>Freshers Program</option>
                <option>Software Engineer (Mid/Senior)</option>
                <option>Cloud / DevOps Practitioner</option>
                <option>AI / Data Science Specialist</option>
                <option>SAP Consultant</option>
                <option>Other / General Inquiry</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-2 block">Message / Cover Note</label>
              <textarea rows={4} className="w-full bg-white border border-slate-200 focus:border-blue-500 focus:outline-none rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-800 font-medium transition-colors" placeholder="Tell us briefly about your engineering background and interests..." />
            </div>

            <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm shadow-md shadow-blue-500/10 cursor-pointer border-0 transition-colors">
              <FaPaperPlane className="text-xs" /> Submit Application
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

// ================= NEW PAGE: TEAM COLLABORATION =================
function TeamCollaboration() {
  const pillars = [
    {
      title: "Agile Sprints & Scrum Setup",
      desc: "Our cross-functional teams operate in tight agile sprints with daily standups, sprint planning, and retrospective sessions designed to remove blocker queues and streamline workflows.",
      details: ["2-week sprint cycles", "Daily blocker-resolution standups", "Bi-weekly retrospective review sessions"]
    },
    {
      title: "Collaborative Designs & RFCs",
      desc: "We encourage open peer designs. Engineers write Request for Comments (RFCs) for major features, allowing active collaborative design on system components and patterns.",
      details: ["Peer-reviewed design drafts", "Shared software blueprints", "Integrated architectural plans"]
    },
    {
      title: "Continuous Tech Workshops",
      desc: "Through scheduled tech reviews and guides, we share microservice structures, state handlers, and AI optimization systems across teams.",
      details: ["Weekly engineering workshops", "Updated central wiki indexes", "Open-source contribution models"]
    }
  ];

  return (
    <div className="bg-[#f8fafc] text-slate-900 pb-20">
      <SubpageHero 
        title="Team Collaboration" 
        subtitle="How high-performing cross-functional engineering teams collaborate to build systems."
        bgImage="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
      />
      
      <div className="max-w-5xl mx-auto px-6 mt-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-600 block mb-2">Our Operating Model</span>
          <h2 className="text-3xl font-extrabold text-slate-950">How We Build Together</h2>
          <p className="mt-4 text-slate-650 text-sm leading-relaxed">
            At LNRS, collaboration is not about endless meetings. It's about asynchronous documentation, pair programming, structural peer feedback, and shared ownership.
          </p>
        </div>

        <div className="space-y-8 text-left">
          {pillars.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-8 rounded-none border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6"
            >
              <div className="md:w-1/3">
                <span className="text-2xl font-black text-blue-600">0{idx + 1}</span>
                <h3 className="text-lg font-bold text-slate-950 mt-2">{p.title}</h3>
              </div>
              <div className="md:w-2/3 flex flex-col justify-between">
                <p className="text-sm text-slate-650 leading-relaxed font-medium mb-4">{p.desc}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-500 font-semibold list-none p-0">
                  {p.details.map((d, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-600 shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ================= NEW PAGE: WORK ENVIRONMENT =================
function WorkEnvironment() {
  const elements = [
    { title: "Hybrid Workspace Models", desc: "Choose how you work best. We support flexible remote-first configurations alongside high-quality physical workspaces." },
    { title: "Quiet Focus Block Hours", desc: "No meetings between 1:00 PM and 4:00 PM. We reserve afternoon hours for uninterrupted focus and engineering deep work." },
    { title: "Premium Hardware Allowance", desc: "We provide state-of-the-art workstations, high-refresh-rate monitors, and active noise-canceling headsets." },
    { title: "Health & Mind Wellness Days", desc: "Get dedicated quarterly recovery days, wellness application subscriptions, and full mental health assistance access." }
  ];

  return (
    <div className="bg-[#f8fafc] text-slate-900 pb-20">
      <SubpageHero 
        title="Our Work Environment" 
        subtitle="A distraction-free engineering ecosystem designed around focus, health, and developer autonomy."
        bgImage="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80"
      />
      
      <div className="max-w-6xl mx-auto px-6 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {elements.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-8 border border-slate-200 rounded-none shadow-sm flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-slate-950 mb-3">{item.title}</h3>
                <p className="text-sm text-slate-650 font-medium leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ================= NEW PAGE: RECRUITMENT PROCESS =================
function RecruitmentProcess() {
  const stages = [
    { step: "01", name: "Application Submission", details: "Apply through our portal with your portfolio. Recruiters screen candidates within 48 business hours." },
    { step: "02", name: "Recruiter Pre-Screen", details: "A quick 15-minute call to align on compensation, availability, values, and engineering baseline." },
    { step: "03", name: "Hands-on Evaluation", details: "A practical technical coding task designed to test code style, design systems, and database schemas." },
    { step: "04", name: "Technical Interview Review", details: "A 45-minute live panel review with staff engineers focusing on system design and algorithms." },
    { step: "05", name: "Offer Proposal", details: "Structured compensation packages, benefit schedules, equity programs, and onboarding launch." }
  ];

  return (
    <div className="bg-[#f8fafc] text-slate-900 pb-20">
      <SubpageHero 
        title="Recruitment Process" 
        subtitle="A fast, structured, and developer-friendly onboarding funnel designed to respect your time."
        bgImage="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1200&q=80"
      />
      
      <div className="max-w-5xl mx-auto px-6 mt-20 text-left">
        <div className="relative border-l border-slate-200 ml-4 md:ml-10 pl-6 md:pl-12 space-y-12">
          {stages.map((s, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Bullet Node */}
              <span className="absolute -left-[39px] md:-left-[63px] top-1.5 w-6 h-6 md:w-8 md:h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-[10px] md:text-xs font-black shadow-md">
                {s.step}
              </span>
              <h3 className="text-lg font-bold text-slate-950 mb-2">{s.name}</h3>
              <p className="text-sm text-slate-600 font-medium leading-relaxed max-w-3xl">{s.details}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ================= NEW PAGE: INTERVIEW PROCESS =================
function InterviewProcess() {
  return (
    <div className="bg-[#f8fafc] text-slate-900 pb-20">
      <SubpageHero 
        title="Interview Process" 
        subtitle="What to expect during your live technical panel and cultural conversations."
        bgImage="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80"
      />
      
      <div className="max-w-4xl mx-auto px-6 mt-20 text-left space-y-12">
        <div className="bg-white p-8 border border-slate-200 rounded-none shadow-sm space-y-6">
          <h2 className="text-2xl font-black text-slate-950">How We Interview</h2>
          <p className="text-sm text-slate-650 font-medium leading-relaxed">
            We don't believe in stressful brainteasers or whiteboard puzzles. Our interviews focus on typical problems you'll solve daily at LNRS Technologies: API performance, database indexing, async states, and microservice infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <h3 className="text-base font-bold text-blue-600 uppercase tracking-wider">1. Logical Review</h3>
            <p className="text-sm text-slate-600 font-medium leading-relaxed">
              We review your design decisions, architectural preferences, clean coding practices, and how you handle technology debt.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-base font-bold text-blue-600 uppercase tracking-wider">2. System Collaboration</h3>
            <p className="text-sm text-slate-600 font-medium leading-relaxed">
              A peer architectural review session to design a simple distributed platform, evaluating constraints, scale bottlenecks, and APIs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ================= NEW PAGE: TECHNICAL ASSESSMENT =================
function TechnicalAssessment() {
  return (
    <div className="bg-[#f8fafc] text-slate-900 pb-20">
      <SubpageHero 
        title="Technical Assessment" 
        subtitle="Practical coding evaluations focused on real-world engineering capability."
        bgImage="https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=1200&q=80"
      />
      
      <div className="max-w-5xl mx-auto px-6 mt-20 text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-white p-8 border border-slate-200 rounded-none shadow-sm space-y-6">
            <h3 className="text-lg font-black text-slate-950">Option A: Practical Take-Home</h3>
            <p className="text-sm text-slate-650 font-medium leading-relaxed">
              Build a small, production-grade microservice or web application based on a clean technical prompt. You submit a GitHub repository containing your implementation, unit tests, and structural notes.
            </p>
            <ul className="text-xs text-slate-500 font-semibold space-y-1.5 list-none p-0">
              <li>✓ Evaluation timeframe: 3-5 days</li>
              <li>✓ Clean git log architecture</li>
              <li>✓ Complete unit test coverage</li>
            </ul>
          </div>

          <div className="bg-white p-8 border border-slate-200 rounded-none shadow-sm space-y-6">
            <h3 className="text-lg font-black text-slate-950">Option B: Pair Programming</h3>
            <p className="text-sm text-slate-650 font-medium leading-relaxed">
              Work live side-by-side with one of our staff engineers. Together, we debug a sample API, build out simple feature loops, and optimize server-side database connections.
            </p>
            <ul className="text-xs text-slate-500 font-semibold space-y-1.5 list-none p-0">
              <li>✓ Interactive 60-minute duration</li>
              <li>✓ Focus on technical communication</li>
              <li>✓ Real-world problem context</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// ================= NEW PAGE: HR DISCUSSION =================
function HRDiscussion() {
  return (
    <div className="bg-[#f8fafc] text-slate-900 pb-20">
      <SubpageHero 
        title="HR & Cultural Alignment" 
        subtitle="Confirming core values, package benchmarks, benefits, and long-term milestones."
        bgImage="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80"
      />
      
      <div className="max-w-4xl mx-auto px-6 mt-20 text-left space-y-10">
        <div className="bg-white p-8 border border-slate-200 rounded-none shadow-sm">
          <h3 className="text-xl font-bold text-slate-950 mb-3">Aligning Your Future at LNRS</h3>
          <p className="text-sm text-slate-655 font-medium leading-relaxed mb-6">
            The final HR discussion is a direct, mutual alignment session. We review our compensation models, equity grants, healthcare policies, training stipends, and match them directly with your short-term and long-term career goals.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-slate-600">
            <div className="p-4 bg-slate-50 border border-slate-100">
              <span className="text-blue-600 block mb-1">Growth Tracking</span>
              Structured feedback review cycles every 6 months.
            </div>
            <div className="p-4 bg-slate-50 border border-slate-100">
              <span className="text-blue-600 block mb-1">Benefits Setup</span>
              Comprehensive family medical insurance plans and retirement accounts.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ================= NEW PAGE: OFFER & ONBOARDING =================
function OfferOnboarding() {
  const steps = [
    { title: "Day 1-15: Basic Integration", desc: "Setting up your high-end local development setup, credentials, and pairing with a senior engineering buddy to walk through our code repositories." },
    { title: "Day 16-45: Micro Features", desc: "Ship small bug fixes and localized code optimizations directly to production to learn our CI/CD delivery pipelines and testing standards." },
    { title: "Day 46-90: System Ownership", desc: "Take core structural charge of product components and start designing features with your agile scrum team." }
  ];

  return (
    <div className="bg-[#f8fafc] text-slate-900 pb-20">
      <SubpageHero 
        title="Onboarding Roadmap" 
        subtitle="Our 30-60-90 day engineer integration plan designed to build confidence."
        bgImage="https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&w=1200&q=80"
      />
      
      <div className="max-w-5xl mx-auto px-6 mt-20 text-left">
        <h2 className="text-2xl font-black text-slate-950 mb-10 text-center">Your First 90 Days at LNRS</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s, idx) => (
            <div key={idx} className="bg-white p-8 border border-slate-200 rounded-none shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-black uppercase text-blue-600 tracking-wider mb-2 block">Phase 0{idx + 1}</span>
                <h3 className="text-base font-bold text-slate-950 mb-4">{s.title}</h3>
                <p className="text-xs sm:text-sm text-slate-650 leading-relaxed font-medium">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ================= NEW PAGE: OUR TECHNOLOGY TEAMS =================
function TechnologyTeams() {
  const teams = [
    { name: "Frontend Platform Group", stack: "React, Next.js, TailwindCSS, TypeScript", scope: "Building highly interactive web applications, component libraries, and visual design systems focusing on speed and accessibility." },
    { name: "Backend Infrastructure", stack: "Go, Python, Node.js, PostgreSQL, Redis", scope: "Designing microservices, REST & gRPC API layers, distributed transaction handlers, and event messaging brokers." },
    { name: "AI & Data Engineering", stack: "Python, PyTorch, Snowflake, AWS, Azure", scope: "Deploying machine learning models, managing large Snowflake analytics warehouses, and integrating Generative AI LLM interfaces." },
    { name: "Cloud DevOps & Security", stack: "Terraform, Kubernetes, AWS, GitLab CI/CD", scope: "Automating cloud provisioning, managing high-availability Kubernetes groups, and conducting automated vulnerability checks." }
  ];

  return (
    <div className="bg-[#f8fafc] text-slate-900 pb-20">
      <SubpageHero 
        title="Our Technology Teams" 
        subtitle="Explore our specialized engineering divisions, tech stacks, and product focus areas."
        bgImage="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80"
      />
      
      <div className="max-w-6xl mx-auto px-6 mt-20 text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {teams.map((t, idx) => (
            <motion.div
              key={idx}
              className="bg-white p-8 border border-slate-200 rounded-none shadow-sm flex flex-col justify-between"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <div>
                <h3 className="text-lg font-bold text-slate-950 mb-2">{t.name}</h3>
                <span className="text-[10px] text-blue-600 font-extrabold uppercase tracking-wider block mb-4">{t.stack}</span>
                <p className="text-xs sm:text-sm text-slate-650 leading-relaxed font-medium">{t.scope}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ================= NEW PAGE: CAREER GROWTH =================
function CareerGrowth() {
  const tracks = [
    { title: "Technical Excellence Track", details: ["Associate Software Engineer", "Software Engineer II", "Senior Software Systems Engineer", "Principal Software Architect", "Fellow / Chief Architect"] },
    { title: "Engineering Leadership Track", details: ["Associate Software Engineer", "Software Engineer II", "Technical Scrum Lead", "Engineering Manager", "Director of Software Engineering"] }
  ];

  return (
    <div className="bg-[#f8fafc] text-slate-900 pb-20">
      <SubpageHero 
        title="Career Growth & Paths" 
        subtitle="Dual-track career milestones that empower you to choose technical excellence or team leadership."
        bgImage="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80"
      />
      
      <div className="max-w-5xl mx-auto px-6 mt-20 text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tracks.map((t, idx) => (
            <div key={idx} className="bg-white p-8 border border-slate-200 rounded-none shadow-sm">
              <h3 className="text-lg font-black text-slate-950 mb-6 pb-2 border-b border-slate-100">{t.title}</h3>
              <div className="space-y-4">
                {t.details.map((step, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-blue-50 border border-blue-100 text-blue-600 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0">{i + 1}</span>
                    <span className="text-xs sm:text-sm text-slate-700 font-semibold">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ================= CONTROLLER COMPONENT =================
function CareersPage({ tab, onTabChange, onBack }) {

  useEffect(() => {
    // Reset window scroll when active tab switches
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [tab]);

  const renderContent = () => {
    switch (tab) {
      case "why-join": return <WhyJoin />;
      case "internship": return <Internship />;
      case "freshers": return <Freshers />;
      case "experienced": return <Experienced />;
      case "culture": return <CompanyCulture />;
      case "learning": return <LearningDevelopment />;
      case "benefits": return <EmployeeBenefits />;
      case "innovation": return <InnovationAtLNRS />;
      case "hiring-journey": return <HiringJourney />;
      case "faq": return <FrequentlyAskedQuestions />;
      case "stories": return <EmployeeStories />;
      case "contact-hr": return <ContactHR />;
      
      // New routes
      case "team-collaboration": return <TeamCollaboration />;
      case "work-environment": return <WorkEnvironment />;
      case "recruitment": return <RecruitmentProcess />;
      case "interview": return <InterviewProcess />;
      case "assessment": return <TechnicalAssessment />;
      case "hr-discussion": return <HRDiscussion />;
      case "onboarding": return <OfferOnboarding />;
      case "tech-teams": return <TechnologyTeams />;
      case "career-growth": return <CareerGrowth />;
      
      default: return <WhyJoin />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-white">
      {/* Top sticky sub-nav wrapper */}
      <div className="sticky top-16 lg:top-20 w-full bg-slate-950 text-white border-b border-white/10 z-40 px-6 py-3.5 flex justify-between items-center shadow-md select-none">
        <div className="flex items-center gap-4">
          {/* Careers Breadcrumbs */}
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400">
            <span className="cursor-pointer hover:text-white" onClick={onBack}>Home</span>
            <span className="text-slate-600 font-normal">/</span>
            <span className="text-cyan-400 flex items-center gap-1">
              Careers
              <span className="text-[8px] text-cyan-400">▼</span>
            </span>
          </div>
        </div>
        <span className="text-xs font-black uppercase tracking-[0.25em] text-cyan-400 hidden sm:inline">
          Careers Academy
        </span>
      </div>

      <div className="w-full">
        {renderContent()}
      </div>

      {/* Footer CTA */}
      {tab !== "contact-hr" && (
        <div className="bg-slate-950 text-white py-20 px-6 text-center border-t border-white/10 relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <h3 className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-tight">Ready to Start Your Journey?</h3>
            <p className="text-xs sm:text-sm text-slate-300 font-medium max-w-md mx-auto leading-relaxed">
              If you're passionate about software systems, architecture, and technology innovation, we would love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
              <button 
                onClick={() => onTabChange("contact-hr")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/10 cursor-pointer border-0 transition-colors"
              >
                Contact HR
              </button>
              <button 
                onClick={() => onTabChange("contact-hr")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-transparent border border-white/20 hover:bg-white/5 text-white font-bold text-xs cursor-pointer transition-colors"
              >
                Send Resume
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CareersPage;
