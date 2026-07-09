import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LuMic, 
  LuRefreshCw, 
  LuBell, 
  LuBellOff,
  LuVolume2,
  LuX, 
  LuPaperclip, 
  LuSend, 
  LuMessageSquare, 
  LuThumbsUp, 
  LuThumbsDown, 
  LuCopy, 
  LuRotateCcw,
  LuTerminal,
  LuCpu,
  LuServer,
  LuShieldAlert,
  LuDatabase,
  LuGlobe,
  LuExternalLink
} from "react-icons/lu";

// Speech Recognition & Synthesis APIs
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const synth = window.speechSynthesis;

// Dynamic response datasets for intelligent replies
const getAIResponse = (input) => {
  const query = input.toLowerCase().trim();

  if (query.includes("service") || query.includes("deliver") || query.includes("what does lnrs provide")) {
    return {
      text: "LNRS Technologies delivers end-to-end digital transformation through our six core business capabilities:",
      richType: "services",
      data: [
        { title: "Artificial Intelligence", desc: "Enterprise LLM integration, predictive modelling, and autonomous AI agents.", icon: <LuCpu /> },
        { title: "Enterprise Software", desc: "Secure, scalable high-load backend architectures and custom SaaS.", icon: <LuTerminal /> },
        { title: "Cloud & DevOps", desc: "AWS/Azure cloud migrations, Kubernetes deployment, and CI/CD pipelines.", icon: <LuServer /> },
        { title: "Cybersecurity", desc: "Threat management, compliance auditing, and penetration testing.", icon: <LuShieldAlert /> }
      ]
    };
  }

  if (query.includes("ai") || query.includes("artificial") || query.includes("intelligence")) {
    return {
      text: "We engineer intelligent cognitive systems to automate workflows and optimize decision making:",
      richType: "ai-info",
      data: {
        capabilities: ["Large Language Model (LLM) Tuning", "Agentic Workflow Orchestration", "Vector Databases & RAG Pipelines", "Predictive Analytics Systems"],
        tech: ["OpenAI API", "LangChain", "Hugging Face", "Pinecone"]
      }
    };
  }

  if (query.includes("cloud") || query.includes("devops") || query.includes("infrastructure")) {
    return {
      text: "Our cloud operations focus on modernizing infrastructure for scale, speed, and continuous integration:",
      richType: "timeline",
      data: [
        { phase: "Assessment & Planning", desc: "Evaluate cloud readiness, dependencies, and sizing." },
        { phase: "Infrastructure-as-Code", desc: "Build modular terraform files and cloud setups." },
        { phase: "Containerization", desc: "Dockerize microservices and deploy via Kubernetes." },
        { phase: "Automation Pipeline", desc: "Configure continuous integrations (GitHub Actions/Jenkins)." }
      ]
    };
  }

  if (query.includes("contact") || query.includes("consultation") || query.includes("book") || query.includes("where is lnrs")) {
    return {
      text: "We would love to partner with you on your next engineering initiative. Here is how you can connect with us:",
      richType: "contact-card",
      data: {
        office: "Flat No 101, Meta Towers, Street 5, Hitech City, Hyderabad, 500081",
        email: "info@lnrstechnologies.com",
        phone: "+91 8897862586",
        mapLink: "https://maps.google.com"
      }
    };
  }

  if (query.includes("career") || query.includes("job") || query.includes("intern") || query.includes("opportunity")) {
    return {
      text: "Join a high-performance engineering culture built for growth, peer review focus blocks, and innovation:",
      richType: "careers",
      data: [
        { role: "Software Engineer", depth: "AI & Full Stack", link: "careers" },
        { role: "Cloud Developer", depth: "DevOps & IaC", link: "careers" },
        { role: "Research Intern", depth: "AI Models & Analytics", link: "careers" }
      ]
    };
  }

  if (query.includes("internship")) {
    return {
      text: "Yes, we run structured, project-driven internship programs designed to build industry-ready technical talents in React, Next.js, Node.js, Cloud, and AI. Outstanding student interns receive priority full-time corporate hires.",
      richType: "general"
    };
  }

  if (query.includes("collaborate") || query.includes("partner")) {
    return {
      text: "We partner with startups, SMEs, and large organizations through a structured process: 1. Consultation, 2. Architecture, 3. Agile Sprints, and 4. Continuous Deployment. We also align with premier strategic partners such as Konnect Here and Needs2U.",
      richType: "general"
    };
  }

  if (query.includes("stack") || query.includes("technology") || query.includes("ecosystem")) {
    return {
      text: "Our engineers build using modern, robust enterprise stacks engineered for scale and speed:",
      richType: "stack-grid",
      data: ["React & Node.js", "Python & PyTorch", "Salesforce Apex", "AWS & Azure Cloud", "Kubernetes", "MongoDB & Postgres"]
    };
  }

  return {
    text: `Thank you for asking about "${input}". LNRS Technologies is an enterprise software development and consulting firm delivering AI systems, cloud-native engineering, custom applications, and cybersecurity compliance strategies.`,
    richType: "general"
  };
};

// Synthesize a beautiful pop/bubble sound using Web Audio API
const playBubbleSound = (isInput) => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    
    // Synthesize a beautiful pop/bubble sound
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    if (isInput) {
      // User input sound: light high-pitch chime (sine wave, sliding up)
      osc.type = "sine";
      osc.frequency.setValueAtTime(450, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(700, ctx.currentTime + 0.12);
      
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.12);
    } else {
      // AI output sound: double-tone clean chime (frequency shifts down slightly)
      osc.type = "sine";
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.18);
      
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
      
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.18);
    }
  } catch (e) {
    console.error("Audio Context failed:", e);
  }
};

function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Welcome to LNRS AI Assistant. Your intelligent guide for software development, AI solutions, cloud services, enterprise platforms, careers, and digital transformation. How can I help you today?",
      id: "welcome-msg",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  
  // Voice states
  const [isListening, setIsListening] = useState(false);
  const [voiceStatusText, setVoiceStatusText] = useState("Listening...");
  
  // Speech synthesize active state
  const [activeSpeechMsgId, setActiveSpeechMsgId] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  // Sound FX active state
  const [soundOn, setSoundOn] = useState(false);
  
  // Reset confirm dialog
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Message ratings (thumbs up/down)
  const [ratings, setRatings] = useState({});

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll messages list
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isThinking]);

  // Handle SpeechSynthesis completion checks
  useEffect(() => {
    const handleSpeechEnd = () => {
      setIsSpeaking(false);
      setActiveSpeechMsgId(null);
    };

    if (synth) {
      synth.cancel(); // Reset any ongoing speech
    }

    return () => {
      if (synth) {
        synth.cancel();
      }
    };
  }, []);

  // Submit text input as message
  const handleSendMessage = (textToSend = inputValue) => {
    if (!textToSend.trim()) return;

    const userMsg = {
      sender: "user",
      text: textToSend,
      id: `msg-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (soundOn) {
      playBubbleSound(true);
    }
    setInputValue("");
    setIsThinking(true);

    // Simulate AI thinking and outputting response
    setTimeout(() => {
      const responseObj = getAIResponse(textToSend);
      const aiMsg = {
        sender: "ai",
        text: responseObj.text,
        richType: responseObj.richType,
        richData: responseObj.data,
        id: `msg-${Date.now() + 1}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
      if (soundOn) {
        playBubbleSound(false);
      }
      setIsThinking(false);
    }, 1200);
  };

  // Trigger Speech Recognition (Voice Mode)
  const startVoiceMode = () => {
    if (!SpeechRecognition) {
      setIsListening(true);
      setVoiceStatusText("Speech API not supported in browser.");
      setTimeout(() => setIsListening(false), 2500);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setIsListening(true);
      setVoiceStatusText("Speak naturally. I'm listening...");
    };

    recognition.onerror = (e) => {
      console.error(e);
      setVoiceStatusText("Failed to recognize speech.");
      setTimeout(() => setIsListening(false), 1500);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onresult = (event) => {
      const speechToText = event.results[0][0].transcript;
      setVoiceStatusText("Processing...");
      setTimeout(() => {
        setIsListening(false);
        handleSendMessage(speechToText);
      }, 800);
    };

    recognition.start();
  };

  // Text to Speech Response speaker
  const toggleSpeechRead = (msgId, textContent) => {
    if (!synth) return;

    if (isSpeaking && activeSpeechMsgId === msgId) {
      synth.cancel();
      setIsSpeaking(false);
      setActiveSpeechMsgId(null);
      return;
    }

    synth.cancel(); // Stop any current synthesis
    const utterance = new SpeechSynthesisUtterance(textContent);
    
    utterance.onend = () => {
      setIsSpeaking(false);
      setActiveSpeechMsgId(null);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setActiveSpeechMsgId(null);
    };

    setActiveSpeechMsgId(msgId);
    setIsSpeaking(true);
    synth.speak(utterance);
  };

  // Reset entire conversation with confirming transitions
  const confirmResetChat = () => {
    setShowResetConfirm(false);
    setMessages([]);
    setTimeout(() => {
      setMessages([
        {
          sender: "ai",
          text: "Welcome to LNRS AI Assistant. Your intelligent guide for software development, AI solutions, cloud services, enterprise platforms, careers, and digital transformation. How can I help you today?",
          id: "welcome-msg",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 400);
  };

  // Copy message text to clipboard helper
  const copyMessageToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  // Handle rating thumb toggle
  const handleRateMessage = (msgId, type) => {
    setRatings((prev) => ({
      ...prev,
      [msgId]: prev[msgId] === type ? null : type
    }));
  };

  // Textarea dynamic sizing helper
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const suggestionChips = [
    "What services does LNRS provide?",
    "Tell me about AI Solutions",
    "Cloud & DevOps Services",
    "HRMS & Enterprise Platforms",
    "Technology Stack",
    "Career Opportunities",
    "Contact LNRS",
    "Book Consultation"
  ];

  const floatingQuickActions = [
    { label: "AI & ML", text: "Tell me about AI Solutions" },
    { label: "Cloud Services", text: "Cloud & DevOps Services" },
    { label: "Software Dev", text: "What services does LNRS provide?" },
    { label: "Internships", text: "Do you provide internships?" },
    { label: "Tech Stack", text: "Which technologies does LNRS use?" },
    { label: "Collaboration", text: "How can enterprises collaborate with LNRS?" },
    { label: "Our Partners", text: "Who are LNRS's partners?" },
    { label: "Careers", text: "Career Opportunities" },
    { label: "Contact Us", text: "Contact LNRS" }
  ];

  return (
    <>
      {/* FLOATING BOT TRIGGER BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-5 md:bottom-6 right-5 md:right-6 z-50 w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-blue-600 to-sky-500 shadow-[0_6px_25px_rgba(37,99,235,0.3)] hover:scale-105 transition-all duration-300 border border-white/20 flex items-center justify-center overflow-hidden group cursor-pointer"
      >
        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition duration-300" />
        <img
          src="https://cdn-icons-png.flaticon.com/512/8943/8943377.png"
          alt="AI Bot"
          className="w-6 h-6 md:w-8 md:h-8 object-contain relative z-10"
        />
      </button>

      {/* DETAILED CHATWINDOW FRAME */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-20 md:bottom-24 right-4 md:right-6 z-50 w-[86vw] sm:w-[315px] md:w-[330px] h-[60vh] sm:h-[430px] md:h-[460px] bg-white rounded-[20px] shadow-[0_20px_60px_rgba(15,23,42,0.12)] overflow-hidden border border-slate-200/80 flex flex-col justify-between font-sans"
          >
            {/* STICKY HEADER */}
            <div className="bg-slate-950 text-white px-4 py-3.5 flex items-center justify-between border-b border-white/10 select-none relative z-20 font-sans">
              <div className="flex items-center gap-3">
                {/* AI Pulsing avatar logo */}
                <div className="relative w-8 h-8 rounded-full bg-blue-600/20 border border-blue-500/35 flex items-center justify-center">
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/8943/8943377.png"
                    alt="AI Avatar"
                    className="w-5 h-5 object-contain"
                  />
                  <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-slate-950 shadow-[0_0_8px_#10b981]" />
                </div>
                <div className="text-left">
                  <h2 className="text-xs sm:text-sm font-black tracking-tight leading-none text-white">
                    LNRS AI Assistant
                  </h2>
                  <p className="text-[9px] text-slate-400 uppercase tracking-widest font-semibold mt-1">
                    Enterprise Support
                  </p>
                </div>
              </div>

              {/* Action Controls */}
              <div className="flex items-center gap-3 text-slate-400">
                <button
                  onClick={() => setSoundOn(!soundOn)}
                  title={soundOn ? "Mute Sounds" : "Enable Sound FX"}
                  className={`hover:scale-115 transition-all bg-transparent border-0 cursor-pointer ${soundOn ? "text-blue-400 font-bold" : "text-slate-400"}`}
                >
                  {soundOn ? <LuBell className="w-4 h-4" /> : <LuBellOff className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setShowResetConfirm(true)}
                  title="Refresh Chat"
                  className="hover:text-blue-400 hover:scale-115 transition-all bg-transparent border-0 cursor-pointer"
                >
                  <LuRefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setOpen(false)}
                  title="Close Assistant"
                  className="hover:text-red-400 hover:scale-115 transition-all bg-transparent border-0 cursor-pointer"
                >
                  <LuX className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* MESSAGES & CONTENT WINDOW SCROLLER */}
            <div className="flex-grow overflow-y-auto px-4 py-4.5 bg-[#f8fafc] space-y-4 scroll-smooth relative">
              
              {/* WELCOME GRAPHICS (Show when only initial message exists) */}
              {messages.length === 1 && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4 pt-1 pb-3 text-center select-none"
                >
                  {/* Floating avatar icon */}
                  <div className="relative w-12 h-12 mx-auto bg-gradient-to-tr from-blue-600 to-sky-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/10 overflow-hidden">
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/8943/8943377.png"
                      alt="AI Bot Logo"
                      className="w-7 h-7 object-contain brightness-0 invert"
                    />
                  </div>
                  <div>
                    <h3 className="text-xs font-black text-slate-900 tracking-tight">Welcome to LNRS Assistant</h3>
                    <p className="text-[9.5px] text-slate-400 font-medium max-w-[240px] mx-auto leading-normal mt-1">
                      How can I help you build, scale, or modernize today? Ask me about services, tech stacks, or consultation scheduling.
                    </p>
                  </div>

                  {/* Suggestion Grid */}
                  <div className="grid grid-cols-2 gap-1.5 text-left pt-1">
                    {suggestionChips.map((chip, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(chip)}
                        className="p-2 bg-white border border-slate-200/60 hover:border-blue-400/50 hover:shadow-sm text-[9px] font-bold text-slate-700 rounded-[10px] transition-all duration-300 cursor-pointer select-none text-left leading-normal"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* MESSAGE BALLOONS LIST */}
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"} space-y-1.5`}
                >
                  {/* Main Bubble */}
                  <div
                    className={`max-w-[85%] px-4 py-2.5 text-xs font-sans tracking-tight rounded-[18px] shadow-sm select-text text-left leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-br-none"
                        : "bg-white text-slate-800 rounded-bl-none border border-slate-200/50"
                    }`}
                  >
                    {/* Text copy */}
                    <p className="m-0 leading-relaxed font-sans">{msg.text}</p>

                    {/* RICH RESPONSES GRAPHICS BLOCKS */}
                    {msg.sender === "ai" && msg.richType && (
                      <div className="mt-3.5 pt-3 border-t border-slate-100 space-y-3.5">
                        
                        {/* 1. Services Cards */}
                        {msg.richType === "services" && (
                          <div className="grid grid-cols-1 gap-2">
                            {msg.richData.map((item, idx) => (
                              <div key={idx} className="p-2 bg-slate-50/80 border border-slate-100 rounded-xl flex items-start gap-2">
                                <div className="w-7 h-7 rounded-md bg-blue-50 border border-blue-100/50 text-blue-600 flex items-center justify-center text-sm shrink-0">
                                  {item.icon}
                                </div>
                                <div className="text-left">
                                  <h4 className="text-[10px] font-black text-slate-900 leading-none mb-1">{item.title}</h4>
                                  <p className="text-[8px] text-slate-500 leading-normal font-medium">{item.desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* 2. Interactive AI details block */}
                        {msg.richType === "ai-info" && (
                          <div className="p-2 bg-indigo-50/40 border border-indigo-100/50 rounded-[12px] text-left space-y-1.5">
                            <h4 className="text-[10px] font-black text-indigo-950">AI Integration Pillars</h4>
                            <ul className="space-y-1">
                              {msg.richData.capabilities.map((cap, cIdx) => (
                                <li key={cIdx} className="text-[8px] font-semibold text-indigo-700/90 flex items-center gap-1.5">
                                  <span className="w-1 h-1 rounded-full bg-indigo-400" />
                                  {cap}
                                </li>
                              ))}
                            </ul>
                            <div className="flex flex-wrap gap-1 pt-1.5 border-t border-indigo-100/50">
                              {msg.richData.tech.map((tc, tIdx) => (
                                <span key={tIdx} className="text-[7px] font-black px-1.5 py-0.5 bg-indigo-100/60 text-indigo-800 rounded">
                                  {tc}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* 3. Cloud roadmaps timeline */}
                        {msg.richType === "timeline" && (
                          <div className="relative border-l border-sky-200/50 pl-2.5 ml-1 space-y-2.5 text-left">
                            {msg.richData.map((step, sIdx) => (
                              <div key={sIdx} className="relative group">
                                <span className="absolute -left-[14.5px] top-1 w-1.5 h-1.5 rounded-full bg-sky-500 ring-2 ring-white" />
                                <h4 className="text-[9px] font-black text-sky-950 leading-none mb-0.5">Phase 0{sIdx+1}: {step.phase}</h4>
                                <p className="text-[8px] text-slate-500 font-medium leading-normal">{step.desc}</p>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* 4. Contact visual card */}
                        {msg.richType === "contact-card" && (
                          <div className="p-2.5 bg-gradient-to-b from-white to-slate-50 border border-slate-100 rounded-[12px] text-left space-y-1.5 shadow-sm">
                            <h4 className="text-[10px] font-black text-slate-900">LNRS Corporate Office</h4>
                            <p className="text-[8px] text-slate-500 font-medium leading-normal">{msg.richData.office}</p>
                            <div className="pt-1.5 border-t border-slate-100 text-[8px] font-bold text-slate-700 space-y-1">
                              <div>Email: <span className="font-medium text-slate-500 select-all">{msg.richData.email}</span></div>
                              <div>Phone: <span className="font-medium text-slate-500 select-all">{msg.richData.phone}</span></div>
                            </div>
                            <div className="pt-1 flex gap-2">
                              <a 
                                href={msg.richData.mapLink} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="inline-flex items-center gap-1 text-[8px] font-black uppercase text-blue-600 hover:text-blue-700"
                              >
                                View Location <LuExternalLink className="text-[8px]" />
                              </a>
                            </div>
                          </div>
                        )}

                        {/* 5. Careers index list */}
                        {msg.richType === "careers" && (
                          <div className="grid grid-cols-1 gap-1.5">
                            {msg.richData.map((role, rIdx) => (
                              <div 
                                key={rIdx} 
                                onClick={() => {
                                  // Find Careers Page trigger from navbar if possible
                                  window.location.hash = "#career";
                                  const event = new CustomEvent("navigate-section", { detail: "career" });
                                  window.dispatchEvent(event);
                                  setOpen(false);
                                }}
                                className="p-2.5 bg-slate-50 hover:bg-slate-100/80 border border-slate-100 hover:border-slate-200 rounded-lg flex items-center justify-between cursor-pointer transition-colors group"
                              >
                                <div className="text-left">
                                  <h4 className="text-[10px] font-black text-slate-900 leading-none mb-0.5">{role.role}</h4>
                                  <p className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">{role.depth}</p>
                                </div>
                                <span className="text-[10px] font-bold text-blue-600 group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* 6. Technology Stacks Badges */}
                        {msg.richType === "stack-grid" && (
                          <div className="flex flex-wrap gap-1">
                            {msg.richData.map((badge, bIdx) => (
                              <span key={bIdx} className="text-[9px] font-bold px-2 py-0.5 bg-blue-50/60 border border-blue-100/50 text-blue-700 rounded">
                                {badge}
                              </span>
                            ))}
                          </div>
                        )}

                      </div>
                    )}
                  </div>

                  {/* Reaction ratings & message actions block (For AI Messages only) */}
                  {msg.sender === "ai" && (
                    <div className="flex items-center gap-2 px-1 text-slate-400 select-none">
                      <span className="text-[8px] font-bold uppercase tracking-wider text-slate-400 mr-2">
                        {msg.timestamp}
                      </span>
                      <button
                        onClick={() => handleRateMessage(msg.id, "up")}
                        className={`hover:text-blue-500 transition bg-transparent border-0 cursor-pointer ${ratings[msg.id] === "up" ? "text-blue-500" : ""}`}
                      >
                        <LuThumbsUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleRateMessage(msg.id, "down")}
                        className={`hover:text-red-500 transition bg-transparent border-0 cursor-pointer ${ratings[msg.id] === "down" ? "text-red-500" : ""}`}
                      >
                        <LuThumbsDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => copyMessageToClipboard(msg.text)}
                        className="hover:text-blue-500 transition bg-transparent border-0 cursor-pointer"
                        title="Copy to Clipboard"
                      >
                        <LuCopy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => toggleSpeechRead(msg.id, msg.text)}
                        className={`hover:text-blue-500 transition bg-transparent border-0 cursor-pointer ${activeSpeechMsgId === msg.id ? "text-blue-500" : ""}`}
                        title="Read Response Aloud"
                      >
                        <LuVolume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleSendMessage(messages[messages.length - 2]?.text || "What services does LNRS provide?")}
                        className="hover:text-blue-500 transition bg-transparent border-0 cursor-pointer"
                        title="Regenerate Response"
                      >
                        <LuRotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </motion.div>
              ))}

              {/* THINKING JUMPING DOTS INDICATOR */}
              {isThinking && (
                <div className="flex flex-col items-start space-y-1.5 font-sans">
                  <div className="bg-white border border-slate-200/50 text-slate-500 rounded-[18px] rounded-bl-none px-4 py-2.5 text-xs tracking-tight shadow-sm text-left flex items-center gap-2">
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0s" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0.2s" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0.4s" }} />
                    </div>
                    <span className="text-[10px] font-semibold text-slate-400 font-sans">LNRS AI is thinking...</span>
                  </div>
                </div>
              )}

              {/* Auto scroll bottom block anchor */}
              <div ref={messagesEndRef} />
            </div>

            {/* FLOATING VOICE ACTIVE OVERLAY DIALOG */}
            <AnimatePresence>
              {isListening && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute inset-x-4 bottom-24 bg-white/85 backdrop-blur-md border border-slate-200/50 shadow-2xl p-6 z-40 rounded-[24px] text-center select-none space-y-4"
                >
                  <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center mx-auto shadow-inner text-blue-600 animate-ping">
                    <LuMic className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900 tracking-tight uppercase">Voice Active Mode</h4>
                    <p className="text-[10px] text-slate-500 font-medium leading-relaxed max-w-[220px] mx-auto mt-1">
                      {voiceStatusText}
                    </p>
                  </div>
                  {/* Mock voice waveform animation */}
                  <div className="flex justify-center items-end gap-1 h-6">
                    <span className="w-1 bg-blue-500 rounded-full animate-[bounce_0.6s_infinite]" style={{ height: "40%" }} />
                    <span className="w-1 bg-sky-400 rounded-full animate-[bounce_0.6s_infinite_0.15s]" style={{ height: "80%" }} />
                    <span className="w-1 bg-cyan-400 rounded-full animate-[bounce_0.6s_infinite_0.3s]" style={{ height: "60%" }} />
                    <span className="w-1 bg-blue-600 rounded-full animate-[bounce_0.6s_infinite_0.45s]" style={{ height: "90%" }} />
                    <span className="w-1 bg-slate-400 rounded-full animate-[bounce_0.6s_infinite_0.6s]" style={{ height: "30%" }} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* CLEAR CHAT CONFIRM OVERLAY DIALOG */}
            <AnimatePresence>
              {showResetConfirm && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-6 select-none"
                >
                  <motion.div
                    initial={{ scale: 0.92, y: 15 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.92, y: 15 }}
                    className="bg-white border border-slate-100 w-full max-w-[280px] p-5 rounded-[24px] shadow-2xl text-center space-y-4"
                  >
                    <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center mx-auto text-blue-600">
                      <LuRefreshCw className="w-4.5 h-4.5 animate-spin" style={{ animationDuration: "3s" }} />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xs sm:text-sm font-black text-slate-900 tracking-tight">Start a New Conversation?</h4>
                      <p className="text-[9px] sm:text-[10px] text-slate-400 leading-relaxed font-semibold">
                        This will clear your current conversation while keeping your settings intact.
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setShowResetConfirm(false)}
                        className="flex-1 py-2 text-[10px] font-bold text-slate-500 bg-slate-50 border border-slate-200 rounded-none cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={confirmResetChat}
                        className="flex-1 py-2 text-[10px] font-bold text-white bg-blue-600 hover:bg-blue-700 border-none rounded-none cursor-pointer"
                      >
                        Start New Chat
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* INPUT PANEL AT BOTTOM */}
            <div className="bg-[#f8fafc] border-t border-slate-200/60 p-3 space-y-3 relative z-10 font-sans">
              
              {/* Quick Floating Action Badges Row */}
              <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar select-none">
                {floatingQuickActions.map((act, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(act.text)}
                    className="px-3 py-1 bg-white hover:bg-slate-50 border border-slate-200/60 text-[9px] font-extrabold text-slate-600 hover:text-blue-600 rounded-full cursor-pointer whitespace-nowrap"
                  >
                    {act.label}
                  </button>
                ))}
              </div>

              {/* Input Text Form */}
              <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-2xl pl-3.5 pr-2.5 py-1.5 shadow-sm focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition-all font-sans">
                {/* Textarea with auto-expanding wraps */}
                <textarea
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask anything about LNRS Technologies..."
                  rows={1}
                  className="flex-grow bg-transparent border-0 outline-none text-xs text-slate-800 placeholder-slate-400 resize-none font-sans font-medium leading-normal py-0.5"
                  style={{ maxHeight: "120px" }}
                />

                {/* Send trigger */}
                <button
                  onClick={() => handleSendMessage()}
                  disabled={inputValue.trim() === ""}
                  className={`pb-0.5 cursor-pointer bg-transparent border-none transition-colors ${
                    inputValue.trim() === "" 
                      ? "text-slate-300 cursor-not-allowed" 
                      : "text-blue-600 hover:text-blue-700"
                  }`}
                  title="Send Message"
                >
                  <LuSend className="w-4 h-4" />
                </button>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default ChatBot;