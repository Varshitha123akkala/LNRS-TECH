import { useState, useRef } from "react";
import { motion } from "framer-motion";

// ================= MAGNETIC HOVER WRAPPER =================
function MagneticWrapper({ children, className, onClick }) {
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

function ContactSection({ onGetInTouch }) {
  return (
    <section
      id="contact"
      className="bg-white py-8 relative overflow-hidden z-10 flex justify-center"
    >
      <div className="max-w-7xl w-full mx-auto px-6 lg:px-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[24px] bg-white border border-[#e6eef8] shadow-[0_10px_35px_rgba(15,23,42,0.03)] min-h-[240px] md:min-h-[280px] flex items-center"
        >
          {/* Right Side Background Corporate Meeting Image */}
          <div className="absolute right-0 top-0 bottom-0 w-full md:w-[55%] lg:w-[50%] h-full pointer-events-none select-none z-0">
            {/* Blending Gradient Mask - only fades the left border of the image */}
            <div className="absolute left-0 top-0 bottom-0 w-[100px] md:w-[150px] bg-gradient-to-r from-white to-transparent z-10" />
            <img
              src="/images/corporate_meeting.png"
              alt="Corporate Meeting"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Left Side Content */}
          <div className="relative z-20 max-w-md p-6 sm:p-8 md:p-10 text-left flex flex-col gap-4 justify-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#0f172a] leading-tight tracking-tight">
              Let's Build Something Amazing Together
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed max-w-xs">
              Have a project in mind? Let's discuss how we can help you turn your ideas into reality.
            </p>
            <div className="pt-1">
              <MagneticWrapper
                onClick={onGetInTouch}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/10 cursor-pointer transition-colors border-none"
              >
                Get In Touch &rarr;
              </MagneticWrapper>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ContactSection;