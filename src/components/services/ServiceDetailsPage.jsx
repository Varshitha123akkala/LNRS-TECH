import { motion } from "framer-motion";
import { FaArrowLeft, FaCogs, FaTools } from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext";
import { translations } from "../../translations/translations";

const serviceImages = [
  "/images/ai and data.jpeg",                                    // index 0: Data & AI Engineering
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085", // index 1: Website Development
  "/images/cloud.jpeg",                                          // index 2: Cloud Services
  "https://images.unsplash.com/photo-1559028012-481c04fa702d", // index 3: UI/UX Designing
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f", // index 4: Digital Marketing
  "https://images.unsplash.com/photo-1515879218367-8466d910aaa4", // index 5: Full Stack Development
];

function ServiceDetailsPage({ service, onBack }) {
  const { language } = useLanguage();
  const t = translations[language];

  if (!service) return null;

  // Find index of this service to get its image
  const serviceIndex = t.services.cards.findIndex(
    (item) => item.title === service.title
  );
  
  const getVideoSrc = (index) => {
    switch (index) {
      case 0: // Data & AI Engineering
        return "/videos/ai eng video.mp4";
      case 1: // Website Development
        return "/videos/dev video.mp4";
      case 5: // Full Stack Development
        return "/videos/full stack video.mp4";
      default: // Cloud, UI/UX, Marketing
        return "/videos/ai video.mp4";
    }
  };

  const videoSrc = getVideoSrc(serviceIndex !== -1 ? serviceIndex : 0);
  const bgImage = serviceImages[serviceIndex !== -1 ? serviceIndex : 0];

  // Parse process/workflow if it contains arrows
  const workflowSteps = service.process
    ? service.process.split("→").map((step) => step.trim())
    : [];

  return (
    <div className="relative w-full min-h-screen bg-black text-white flex flex-col">
      {/* Background Video */}
      <video
        key={videoSrc}
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover z-0 pointer-events-none"
      >
        <source src={videoSrc} type="video/mp4" />
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${bgImage})` }}
        />
      </video>

      {/* Luxury gradients */}
      <div className="absolute inset-0 bg-black/55 z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/50 z-[2]" />
      
      {/* GLOW DECORATIONS */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none z-[3]" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-sky-500/5 rounded-full blur-[120px] pointer-events-none z-[3]" />

      {/* RENDER CONTENT OVERLAY */}
      <div className="relative z-10 w-full px-6 md:px-12 pt-20 md:pt-24 pb-8 space-y-10">
        
        {/* BACK TO SERVICES LINK */}
        <div className="w-full flex justify-start">
          <motion.button
            onClick={onBack}
            whileHover={{ scale: 1.03, x: -4 }}
            whileTap={{ scale: 0.97 }}
            className="
              flex
              items-center
              gap-2
              px-4
              py-2
              rounded-full
              bg-cyan-500/10
              border
              border-cyan-500/30
              text-cyan-400
              hover:bg-cyan-500
              hover:text-black
              hover:border-cyan-500
              transition-all
              duration-300
              text-xs
              tracking-wider
              uppercase
              font-semibold
              select-none
              cursor-pointer
              backdrop-blur-sm
              shadow-lg
              shadow-cyan-500/5
            "
          >
            <FaArrowLeft className="text-[10px]" />
            <span>{language === "te" ? "సేవలకు తిరిగి వెళ్ళండి" : language === "hi" ? "सेवाओं पर वापस जाएं" : "Back to Services"}</span>
          </motion.button>
        </div>

        {/* MAIN CONTENT CONTAINER */}
        <div className="max-w-5xl mx-auto w-full py-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start w-full"
          >
            {/* LEFT SIDE - HEADER, OVERVIEW & TECHNOLOGIES (6 Columns) */}
            <div className="lg:col-span-6 space-y-6 md:space-y-8 text-left">
              {/* Header Area */}
              <div className="space-y-3">
                <span className="uppercase tracking-[0.35em] text-cyan-400 text-[10px] font-semibold select-none block">
                  {t.services.heading}
                </span>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-white drop-shadow-lg leading-tight">
                  {service.title}
                </h1>
                <p className="text-gray-300 text-xs md:text-sm font-light leading-relaxed">
                  {service.short}
                </p>
                <div className="w-12 h-0.5 bg-cyan-400 rounded-full" />
              </div>

              {/* Overview / Description */}
              <div className="space-y-2">
                <h2 className="text-[10px] font-semibold text-cyan-400 uppercase tracking-widest flex items-center gap-1.5">
                  <FaTools className="text-[10px]" />
                  {language === "te" ? "వివరణ" : language === "hi" ? "विवरण" : "Overview"}
                </h2>
                <p className="text-gray-300 text-xs md:text-sm leading-relaxed font-light">
                  {service.description}
                </p>
              </div>

              {/* Tech Stack List */}
              <div className="space-y-3 flex flex-col justify-start">
                <h3 className="text-[10px] font-semibold text-sky-400 uppercase tracking-widest flex items-center gap-1.5">
                  <FaCogs className="text-sky-400 text-[10px]" />
                  {t.services.technologies}
                </h3>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {service.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="
                        px-2.5
                        py-1
                        rounded-md
                        bg-white/5
                        border
                        border-white/10
                        text-gray-300
                        text-[9px]
                        font-medium
                        hover:border-cyan-400/50
                        transition-colors
                        duration-300
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT SIDE - WORKFLOW TIMELINE (6 Columns) */}
            {workflowSteps.length > 0 && (
              <div className="lg:col-span-6 space-y-6 lg:pl-12 text-left lg:text-right pt-6 lg:pt-0 flex flex-col items-start lg:items-end w-full">
                <h3 className="text-[10px] font-semibold text-cyan-400 uppercase tracking-widest flex items-center gap-1.5 justify-start lg:justify-end w-full select-none">
                  {t.services.workflow}
                </h3>
                
                {/* Dynamic Timeline - Left border on mobile, Right border on desktop */}
                <div className="relative border-l lg:border-l-0 lg:border-r border-cyan-500/20 pl-4 lg:pl-0 lg:pr-5 ml-1 lg:ml-0 mr-0 lg:mr-1 space-y-4 pt-1 w-full max-w-md">
                  {workflowSteps.map((step, idx) => (
                    <div key={idx} className="relative group">
                      {/* Timeline Dot - Left absolute on mobile, Right absolute on desktop */}
                      <span className="absolute -left-[22px] lg:left-auto lg:-right-[26px] top-1.5 w-2 h-2 rounded-full bg-cyan-500 border border-black group-hover:scale-125 transition-transform duration-300 shadow-[0_0_8px_#06b6d4]" />
                      
                      <div className="text-[8px] uppercase tracking-widest text-cyan-400 font-semibold mb-0.5">
                        {language === "te" ? `దశ ${idx + 1}` : language === "hi" ? `चरण ${idx + 1}` : `Phase 0${idx + 1}`}
                      </div>
                      <h4 className="text-white font-medium text-xs leading-snug">
                        {step}
                      </h4>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* FOOTER LICENSE */}
        <div className="text-center pt-2 border-t border-white/5 w-full select-none">
          <p className="text-[9px] text-gray-500">
            LNRS Technologies • AI Powered Enterprise Ecosystem
          </p>
        </div>

      </div>
    </div>
  );
}

export default ServiceDetailsPage;
