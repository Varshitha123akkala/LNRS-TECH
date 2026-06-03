import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { translations } from "../../translations/translations";
import {
  FaTimes,
  FaArrowRight
} from "react-icons/fa";

// ================= DYNAMIC COUNTER COMPONENT =================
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
      
      const duration = 2000; // 2 seconds animation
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

// ================= SPOTLIGHT CARD COMPONENT =================
function SpotlightCard({ children, className = "", isDark = false }) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const themeClasses = isDark
    ? "bg-slate-900/40 border border-slate-800 text-white shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:border-cyan-400/50"
    : "bg-white/75 border border-slate-200/60 text-slate-900 shadow-[0_15px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_25px_50px_rgba(99,102,241,0.08)]";

  const glowColor = isDark ? "rgba(34, 211, 238, 0.12)" : "rgba(99, 102, 241, 0.08)";

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      whileHover={{ y: -8, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 350, damping: 22 }}
      className={`relative backdrop-blur-xl rounded-[30px] p-8 overflow-hidden transition-all duration-300 ${themeClasses} ${className}`}
    >
      <div
        className="absolute pointer-events-none transition-opacity duration-300"
        style={{
          width: "250px",
          height: "250px",
          background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
          left: coords.x - 125,
          top: coords.y - 125,
          opacity,
        }}
      />
      <div className="relative z-10 w-full h-full flex flex-col justify-between">{children}</div>
    </motion.div>
  );
}

// ================= APPLE-STYLE ANIMATED HEADER =================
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
      className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-[1.1] tracking-tight text-slate-900"
    >
      {words.map((word, index) => {
        const isHighlighted = 
          word.includes("AI-Powered") || 
          word.includes("AI") || 
          word.includes("Ecosystem.") ||
          word.includes("EdTech");
          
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

// ================= SKILLS NETWORK GRAPHIC COMPONENT =================
function AIConstellationGraphic() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [activeNode, setActiveNode] = useState(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;

    // Define 3D Nodes (Core Learning Hub + Outer Specialized Tracks)
    const rawNodes = [
      { id: "core", label: "Learn Hub", color: "#6366f1", icon: "🎓", size: 18 },
      { id: "ai", label: "AI & ML", color: "#06b6d4", icon: "🧠", size: 13 },
      { id: "dev", label: "Software Dev", color: "#a855f7", icon: "💻", size: 13 },
      { id: "cloud", label: "Cloud Services", color: "#3b82f6", icon: "☁️", size: 13 },
      { id: "cyber", label: "Cybersecurity", color: "#ec4899", icon: "🛡️", size: 13 },
      { id: "data", label: "Data Science", color: "#14b8a6", icon: "📊", size: 13 },
    ];

    // Spherical Distribution of Nodes
    const radius = 90;
    const nodes3D = rawNodes.map((node, i) => {
      let phi, theta;
      if (i === 0) {
        // Core node in the exact center of the 3D sphere
        return {
          ...node,
          x3d: 0, y3d: 0, z3d: 0,
          x2d: 0, y2d: 0, scale: 1, glowAngle: 0
        };
      } else {
        // Fibonacci spiral spacing for outer nodes
        const index = i - 1;
        const total = rawNodes.length - 1;
        phi = Math.acos(1 - 2 * (index + 0.5) / total);
        theta = Math.PI * (1 + 5 ** 0.5) * (index + 0.5);
        return {
          ...node,
          x3d: radius * Math.sin(phi) * Math.cos(theta),
          y3d: radius * Math.sin(phi) * Math.sin(theta),
          z3d: radius * Math.cos(phi),
          x2d: 0, y2d: 0, scale: 1, glowAngle: Math.random() * Math.PI * 2
        };
      }
    });

    // 3D Drifting Ambient Background Particles
    const particles = Array.from({ length: 25 }, () => {
      const p = Math.random() * Math.PI * 2;
      const t = Math.random() * Math.PI * 2;
      const r = Math.random() * 60 + 80;
      return {
        x3d: r * Math.sin(p) * Math.cos(t),
        y3d: r * Math.sin(p) * Math.sin(t),
        z3d: r * Math.cos(p),
        x2d: 0, y2d: 0, scale: 1,
        color: Math.random() > 0.5 ? "#06b6d4" : "#6366f1"
      };
    });

    // Rotation parameters
    let rx = 0.003;
    let ry = 0.003;
    const mouse = { x: 0, y: 0, targetX: 0.003, targetY: 0.003 };

    const resize = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left - rect.width / 2;
      const my = e.clientY - rect.top - rect.height / 2;
      
      // Control rotation speed based on cursor offset
      mouse.targetX = (mx / (rect.width / 2)) * 0.025;
      mouse.targetY = (my / (rect.height / 2)) * 0.025;
    };
    canvas.addEventListener("mousemove", handleMouseMove);

    const handleMouseLeave = () => {
      // Revert to slow standard auto-rotation
      mouse.targetX = 0.003;
      mouse.targetY = 0.003;
    };
    canvas.addEventListener("mouseleave", handleMouseLeave);

    // Track click triggers
    const handleCanvasClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;

      let clickedNode = null;
      nodes3D.forEach((n) => {
        const dist = Math.hypot(n.x2d - cx, n.y2d - cy);
        if (dist < n.size * n.scale * 1.5) {
          clickedNode = n;
        }
      });
      setActiveNode(clickedNode);
    };
    canvas.addEventListener("click", handleCanvasClick);

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Smoothly interpolate rotation angles towards cursor targets
      rx += (mouse.targetY - rx) * 0.06;
      ry += (mouse.targetX - ry) * 0.06;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);

      // Rotate Nodes
      nodes3D.forEach((n) => {
        if (n.id === "core") {
          n.x2d = cx;
          n.y2d = cy;
          n.scale = 1.1;
          return;
        }

        // Rotate on Y axis
        let x1 = n.x3d * cosY - n.z3d * sinY;
        let z1 = n.z3d * cosY + n.x3d * sinY;

        // Rotate on X axis
        let y2 = n.y3d * cosX - z1 * sinX;
        let z2 = z1 * cosX + n.y3d * sinX;

        n.x3d = x1;
        n.y3d = y2;
        n.z3d = z2;

        // Perspective Projection
        const cameraDistance = 250;
        const scale = cameraDistance / (cameraDistance - z2);
        n.scale = scale;
        n.x2d = cx + x1 * scale;
        n.y2d = cy + y2 * scale;
      });

      // Rotate Particles
      particles.forEach((p) => {
        let x1 = p.x3d * cosY - p.z3d * sinY;
        let z1 = p.z3d * cosY + p.x3d * sinY;
        let y2 = p.y3d * cosX - z1 * sinX;
        let z2 = z1 * cosX + p.y3d * sinX;

        p.x3d = x1;
        p.y3d = y2;
        p.z3d = z2;

        const cameraDistance = 250;
        const scale = cameraDistance / (cameraDistance - z2);
        p.scale = scale;
        p.x2d = cx + x1 * scale;
        p.y2d = cy + y2 * scale;
      });

      // Draw faint background grid lines (3D perspective)
      ctx.strokeStyle = "rgba(0, 0, 0, 0.02)";
      ctx.lineWidth = 1;
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath();
        ctx.moveTo(cx + i * 40, 0);
        ctx.lineTo(cx + i * 40, canvas.height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, cy + i * 40);
        ctx.lineTo(canvas.width, cy + i * 40);
        ctx.stroke();
      }

      // Draw background particles (smaller, lower opacity)
      particles.forEach((p) => {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.25 * Math.max(0.2, p.scale);
        ctx.beginPath();
        ctx.arc(p.x2d, p.y2d, 1.5 * p.scale, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1.0;

      // Draw connecting 3D pathways (Core to Specialized Tracks)
      const coreNode = nodes3D[0];
      nodes3D.slice(1).forEach((n) => {
        // Base synapse connection line
        ctx.strokeStyle = `rgba(203, 213, 225, ${0.45 * Math.min(n.scale, coreNode.scale)})`;
        ctx.lineWidth = 1 * n.scale;
        ctx.beginPath();
        ctx.moveTo(coreNode.x2d, coreNode.y2d);
        ctx.lineTo(n.x2d, n.y2d);
        ctx.stroke();

        // Pulsing cyber light signal tracking along the path
        n.glowAngle += 0.03;
        const progress = (Math.sin(n.glowAngle) + 1) / 2; // 0 to 1 loop
        const glowX = coreNode.x2d + (n.x2d - coreNode.x2d) * progress;
        const glowY = coreNode.y2d + (n.y2d - coreNode.y2d) * progress;

        ctx.fillStyle = n.color;
        ctx.beginPath();
        ctx.arc(glowX, glowY, 2.5 * n.scale, 0, Math.PI * 2);
        ctx.shadowColor = n.color;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0; // reset shadow
      });

      // Sort nodes by Z value to draw back-to-front (Painter's Algorithm)
      const sortedNodes = [...nodes3D].sort((a, b) => a.z3d - b.z3d);

      // Draw Nodes
      sortedNodes.forEach((n) => {
        const radius = n.size * n.scale;

        // Interactive soft glowing backdrop aura
        const glowGrad = ctx.createRadialGradient(n.x2d, n.y2d, 0, n.x2d, n.y2d, radius * 2.2);
        glowGrad.addColorStop(0, `${n.color}35`);
        glowGrad.addColorStop(1, `${n.color}00`);
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(n.x2d, n.y2d, radius * 2.2, 0, Math.PI * 2);
        ctx.fill();

        // White solid node base
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = n.color;
        ctx.lineWidth = 2 * n.scale;
        ctx.beginPath();
        ctx.arc(n.x2d, n.y2d, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Node Inner Icon
        ctx.fillStyle = "#1e293b";
        ctx.font = `bold ${Math.max(7, 10 * n.scale)}px Arial`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(n.icon, n.x2d, n.y2d);
      });

      raf = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      canvas.removeEventListener("click", handleCanvasClick);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-[280px] md:h-[320px] bg-[#f8fafc]/55 backdrop-blur-md rounded-[20px] border border-slate-200/50 overflow-hidden shadow-inner flex items-center justify-center">
      {/* 3D Interactivity Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing z-10" />

      {/* FLOATING MINI CODE BLOCK */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: [0, -8, 0], opacity: 1 }}
        transition={{ y: { duration: 5, repeat: Infinity, ease: "easeInOut" }, opacity: { duration: 0.5 } }}
        className="absolute top-6 left-6 bg-slate-900/95 text-[9px] text-cyan-400 font-mono p-3 rounded-xl border border-slate-800 shadow-2xl z-20 pointer-events-none w-44 select-none"
      >
        <div className="text-gray-500">{"// AI Tutor Initiated"}</div>
        <div>
          <span className="text-purple-400">const</span> learn = () =&gt; &#123;
        </div>
        <div className="pl-3">
          <span className="text-amber-400">return</span> <span className="text-emerald-400">"Future_Secured"</span>;
        </div>
        <div>&#125;;</div>
      </motion.div>

      {/* DYNAMIC TELEMETRY/ACTIVE POPUP OVERLAY */}
      <AnimatePresence>
        {activeNode && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-slate-950/95 text-white backdrop-blur-md rounded-full px-5 py-2 border border-slate-800/80 shadow-2xl z-30 flex items-center gap-3 text-[10px] font-bold tracking-wider select-none uppercase font-mono"
          >
            <span style={{ color: activeNode.color }}>{activeNode.icon}</span>
            <span>SYSTEM ACTIVE:</span>
            <span style={{ color: activeNode.color }}>{activeNode.label}</span>
            <button 
              onClick={() => setActiveNode(null)} 
              className="text-slate-500 hover:text-white transition-colors duration-300 ml-1.5 focus:outline-none cursor-pointer text-xs"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ACTIVE AI TUTOR INDICATOR
      <div className="absolute top-5 right-5 flex items-center gap-2 bg-white/70 backdrop-blur-md border border-slate-200/50 rounded-full px-3 py-1.5 shadow-sm text-[9px] font-bold tracking-widest text-slate-700 select-none z-20">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 absolute" />
        3D SIMULATOR ACTIVE
      </div>
      */}
    </div>
  );
}

// ================= VISION STAT COUNTER =================
function VisionStatCounter({ value }) {
  const [displayValue, setDisplayValue] = useState("");
  const isNumeric = /^\d+/.test(value);
  const numericMatch = value.match(/^\d+/);
  const targetNumber = isNumeric ? parseInt(numericMatch[0], 10) : 0;
  const suffix = isNumeric ? value.replace(/^\d+/, "") : "";

  useEffect(() => {
    if (isNumeric) {
      let start = 0;
      const duration = 1200;
      const steps = 30;
      const stepTime = duration / steps;
      const increment = targetNumber / steps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= targetNumber) {
          setDisplayValue(targetNumber + suffix);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(start) + suffix);
        }
      }, stepTime);

      return () => clearInterval(timer);
    } else {
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$";
      let iterations = 0;
      const timer = setInterval(() => {
        setDisplayValue(
          value
            .split("")
            .map((char, index) => {
              if (char === " ") return " ";
              if (index < iterations) return value[index];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("")
        );

        if (iterations >= value.length) {
          clearInterval(timer);
        }
        iterations += 1 / 3;
      }, 40);

      return () => clearInterval(timer);
    }
  }, [value, isNumeric, targetNumber, suffix]);

  return <span>{displayValue || value}</span>;
}

// ================= PREMIUM VISION CARD =================
function PremiumVisionCard({ card, idx }) {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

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
    setRotateX(-(mouseY / (height / 2)) * 6);
    setRotateY((mouseX / (width / 2)) * 6);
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
      variants={{
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, delay: idx * 0.1 } }
      }}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${isHovered ? 1.015 : 1}, ${isHovered ? 1.015 : 1}, 1)`,
        transition: isHovered ? "none" : "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), border-color 0.3s ease",
        transformStyle: "preserve-3d",
      }}
      className="relative bg-white/70 backdrop-blur-xl border border-slate-200 hover:border-cyan-400/50 rounded-[20px] p-4 md:p-5 shadow-[0_15px_45px_rgba(0,0,0,0.02)] hover:shadow-[0_0_25px_rgba(6,182,212,0.08)] transition-all duration-300 flex flex-col justify-between h-full select-none cursor-pointer overflow-hidden text-left"
    >
      {/* Spotlight light follow */}
      <div
        className="absolute pointer-events-none transition-opacity duration-300 z-0"
        style={{
          width: "200px",
          height: "200px",
          background: "radial-gradient(circle, rgba(34,211,238,0.12) 0%, transparent 70%)",
          left: coords.x - 100,
          top: coords.y - 100,
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Shine light sweep */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-transparent via-white/20 to-transparent w-[200%] -skew-x-12 translate-x-[-100%] transition-transform"
        style={{
          transform: isHovered ? "translateX(100%)" : "translateX(-100%)",
          transitionDuration: "1.2s",
          transitionTimingFunction: "cubic-bezier(0.25, 1, 0.5, 1)"
        }}
      />

      {/* Card Content */}
      <div className="relative z-20 space-y-1.5 md:space-y-2" style={{ transform: "translateZ(20px)" }}>
        {/* Animated Statistics */}
        <h3 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 bg-clip-text text-transparent tracking-tight">
          <VisionStatCounter value={card.title} />
        </h3>
        <p className="uppercase tracking-[0.2em] text-[10px] font-bold text-cyan-500">
          {card.label}
        </p>
        <p className="text-slate-500 text-[11px] md:text-xs leading-relaxed font-light">
          {card.desc}
        </p>
      </div>
    </motion.div>
  );
}

// ================= PREMIUM VISION TITLE =================
function PremiumVisionTitle({ text }) {
  const words = text.split(" ");
  return (
    <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold tracking-tight text-slate-950 mt-2 md:mt-3 leading-tight select-none">
      {words.map((word, index) => {
        const isHighlighted = word.includes("Intelligent") || word.includes("Enterprises.");
        return (
          <span
            key={index}
            className={`inline-block mr-3 ${
              isHighlighted
                ? "bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent font-semibold drop-shadow-[0_0_15px_rgba(6,182,212,0.08)]"
                : ""
            }`}
          >
            {word}
          </span>
        );
      })}
    </h2>
  );
}

// ================= VISION MODAL BACKDROP =================
function VisionModalBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-gradient-to-tr from-[#f1f5f9] via-[#ffffff] to-[#ecfeff]">
      {/* Premium minimal cyber light grid */}
      <div className="absolute inset-0 opacity-[0.95] vision-grid-light" />

      {/* Floating lazy soft glows */}
      <motion.div
        animate={{
          x: [0, 60, -30, 0],
          y: [0, -40, 30, 0],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-cyan-300/25 rounded-full blur-[100px]"
      />
      <motion.div
        animate={{
          x: [0, -50, 60, 0],
          y: [0, 45, -35, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-10 right-1/4 w-[600px] h-[600px] bg-indigo-300/20 rounded-full blur-[120px]"
      />

      {/* Floating particles */}
      {[...Array(28)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -120, 0],
            x: [0, Math.random() * 60 - 30, 0],
            opacity: [0.25, 0.85, 0.25],
            scale: [1, 1.35, 1],
          }}
          transition={{
            duration: Math.random() * 8 + 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            width: Math.random() * 5 + 3 + "px",
            height: Math.random() * 5 + 3 + "px",
            left: Math.random() * 100 + "%",
            top: Math.random() * 100 + "%",
          }}
          className="absolute rounded-full bg-cyan-500/45 blur-[0.5px]"
        />
      ))}
    </div>
  );
}

// ================= MAIN INNOVATIONBLOCK COMPONENT =================
function InnovationBlock() {
  const { language } = useLanguage();
  const t = translations[language];
  const [openVision, setOpenVision] = useState(false);

  useEffect(() => {
    if (openVision) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [openVision]);

  return (
    <>
      <style>{`
        #about {
          background-image: radial-gradient(rgba(99, 102, 241, 0.04) 1px, transparent 1px);
          background-size: 24px 24px;
        }
        @keyframes dash {
          to {
            stroke-dashoffset: -20;
          }
        }
        .pulsing-pathway {
          animation: dash 3s linear infinite !important;
        }
        .vision-grid {
          background-size: 40px 40px;
          background-image: linear-gradient(to right, rgba(0, 0, 0, 0.02) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(0, 0, 0, 0.02) 1px, transparent 1px);
        }
        .vision-grid-light {
          background-size: 50px 50px;
          background-image: linear-gradient(to right, rgba(6, 182, 212, 0.09) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(6, 182, 212, 0.09) 1px, transparent 1px);
        }
        .scrollbar-none::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-none {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* MAIN SECTION */}
      <section
        id="about"
        className="bg-white text-black overflow-hidden py-8 lg:py-12 relative z-10"
      >
        {/* Glow Spheres */}
        <div className="absolute top-1/4 left-10 w-[450px] h-[450px] bg-cyan-300/10 rounded-full blur-[110px] pointer-events-none z-0" />
        <div className="absolute bottom-1/4 right-10 w-[450px] h-[450px] bg-cyan-300/5 rounded-full blur-[110px] pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            {/* LEFT COLUMN - CONTENT */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-6"
            >
              <div className="space-y-3">
                <span className="uppercase tracking-[0.35em] text-cyan-500 font-semibold text-[10px] bg-cyan-500/5 px-3.5 py-1.5 rounded-full border border-cyan-400/20 select-none">
                  {t.innovation.tag}
                </span>
                <div className="pt-1">
                  <AnimatedTitle text={t.innovation.title} />
                </div>
              </div>

              <p className="text-sm md:text-base text-slate-500 leading-relaxed font-light max-w-2xl pt-1">
                {t.innovation.description}
              </p>

              {/* Decorative brand slogan */}
              <div className="text-[10px] uppercase tracking-[0.45em] text-slate-400 font-semibold border-l-2 border-cyan-400 pl-4 py-1">
                Learn. Grow. Transform. Build the Future.
              </div>

              {/* CTAS */}
              <div className="flex flex-wrap gap-4 pt-2">
                <motion.button
                  onClick={() => setOpenVision(true)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="
                    flex
                    items-center
                    gap-2.5
                    px-7
                    py-3.5
                    rounded-full
                    bg-black
                    text-white
                    font-semibold
                    text-sm
                    shadow-md
                    shadow-black/5
                    hover:bg-cyan-400
                    hover:text-black
                    hover:shadow-cyan-300/10
                    transition-all
                    duration-300
                    group
                  "
                >
                  {t.innovation.button}
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300 text-xs" />
                </motion.button>
              </div>
            </motion.div>

            {/* RIGHT COLUMN - VISUAL GRAPHIC AND METRICS */}
            <div className="space-y-6">
              {/* Animated Skill Tree Graphic */}
              <AIConstellationGraphic />

              {/* STATS METRICS CARDS */}
              <div className="grid sm:grid-cols-3 gap-4">
                {/* Metric 1 */}
                <SpotlightCard className="text-center sm:text-left py-4 px-4 flex flex-col justify-center rounded-[20px]">
                  <h3 className="text-xl md:text-2xl font-semibold text-slate-900 bg-gradient-to-r from-cyan-400 to-sky-500 bg-clip-text text-transparent">
                    <Counter endValue="200" suffix="+" />
                  </h3>
                  <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest mt-1">
                    {t.innovation.skilled}
                  </p>
                </SpotlightCard>

                {/* Metric 2 */}
                <SpotlightCard className="text-center sm:text-left py-4 px-4 flex flex-col justify-center rounded-[20px]">
                  <h3 className="text-xl md:text-2xl font-semibold text-slate-900 bg-gradient-to-r from-cyan-400 to-sky-500 bg-clip-text text-transparent">
                    Global
                  </h3>
                  <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest mt-1">
                    {t.innovation.ecosystem}
                  </p>
                </SpotlightCard>

                {/* Metric 3 */}
                <SpotlightCard className="text-center sm:text-left py-4 px-4 flex flex-col justify-center rounded-[20px]">
                  <h3 className="text-xl md:text-2xl font-semibold text-slate-900 bg-gradient-to-r from-cyan-400 to-sky-500 bg-clip-text text-transparent">
                    24/7
                  </h3>
                  <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest mt-1">
                    {t.innovation.infrastructure}
                  </p>
                </SpotlightCard>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= VISION MODAL ================= */}
      <AnimatePresence>
        {openVision && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-white overflow-hidden px-6 py-6 md:py-8 flex justify-center items-center"
          >
            {/* Intelligent Background */}
            <VisionModalBackdrop />

            {/* Close Button */}
            <motion.button
              onClick={() => setOpenVision(false)}
              whileHover={{ scale: 1.05, rotate: 90 }}
              whileTap={{ scale: 0.95 }}
              className="fixed top-8 right-8 w-12 h-12 rounded-full bg-slate-900/90 hover:bg-black text-white flex items-center justify-center border border-slate-200/20 shadow-lg z-50 transition-all duration-300 backdrop-blur-md cursor-pointer"
            >
              <FaTimes className="text-sm" />
            </motion.button>

            {/* Content */}
            <div className="max-w-5xl mx-auto w-full relative z-10">
              
              {/* Heading Section with fade-up staggered animations */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  show: { opacity: 1, y: 0, transition: { staggerChildren: 0.12 } }
                }}
                initial="hidden"
                animate="show"
                className="text-center max-w-3xl mx-auto space-y-2 md:space-y-3"
              >
                {/* Future Vision Badge */}
                <motion.div
                  variants={{
                    hidden: { opacity: 0, scale: 0.95 },
                    show: { opacity: 1, scale: 1 }
                  }}
                  className="w-fit mx-auto"
                >
                  <span className="uppercase tracking-[0.45em] text-cyan-500 font-semibold text-[9px] bg-cyan-500/5 px-3.5 py-1.5 rounded-full border border-cyan-400/20 select-none">
                    Future Vision
                  </span>
                </motion.div>

                {/* Main Heading */}
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    show: { opacity: 1, y: 0 }
                  }}
                >
                  <PremiumVisionTitle text="Engineering The Next Generation Of Intelligent Enterprises." />
                </motion.div>

                {/* Description Text */}
                <motion.p
                  variants={{
                    hidden: { opacity: 0 },
                    show: { opacity: 1, transition: { delay: 0.2 } }
                  }}
                  className="text-slate-500 leading-relaxed text-[11px] md:text-xs font-light max-w-2xl mx-auto mt-2"
                >
                  LNRS Technologies is focused on building scalable AI ecosystems, enterprise cloud infrastructures, automated business workflows, and modern digital platforms that redefine the future of educational technology innovation.
                </motion.p>
              </motion.div>

              {/* Modal Cards Grid with staggered entry */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0 },
                  show: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.12
                    }
                  }
                }}
                initial="hidden"
                animate="show"
                className="grid md:grid-cols-3 gap-3 md:gap-4 mt-4 md:mt-5"
              >
                {[
                  {
                    title: "50+ Solutions",
                    label: "Enterprise Solutions",
                    desc: "Delivering scalable enterprise-grade platforms, AI systems, and intelligent digital ecosystems globally.",
                    color: "from-cyan-400 to-sky-500"
                  },
                  {
                    title: "ML & AI",
                    label: "Powered Innovation",
                    desc: "Integrating automation, machine learning models, and intelligent neural workflows into modern enterprises.",
                    color: "from-cyan-500 to-blue-500"
                  },
                  {
                    title: "Global Tech",
                    label: "Technology Network",
                    desc: "Collaborating with global cloud providers, enterprise ecosystems, and AI research platforms worldwide.",
                    color: "from-sky-400 to-blue-600"
                  }
                ].map((card, idx) => (
                  <PremiumVisionCard key={idx} card={card} idx={idx} />
                ))}
              </motion.div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default InnovationBlock;