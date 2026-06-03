import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

function AIClickEffect() {
  const [effects, setEffects] = useState([]);

  useEffect(() => {
    const handleGlobalClick = (e) => {
      // Don't spawn effect if clicked on a heavy interactive element that does its own visual action (like chatbots)
      if (e.target.closest(".chat-bot-container")) return;

      const x = e.clientX;
      const y = e.clientY;

      // Determine clicked element theme (dark or light background)
      let isDarkTheme = true;
      let el = document.elementFromPoint(x, y);
      
      if (el) {
        // Traverse up to findcomputed background color brightness
        let currentEl = el;
        let foundColor = false;
        
        while (currentEl && currentEl !== document.body) {
          const style = window.getComputedStyle(currentEl);
          const bg = style.backgroundColor;
          
          if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") {
            const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
            if (match) {
              const r = parseInt(match[1], 10);
              const g = parseInt(match[2], 10);
              const b = parseInt(match[3], 10);
              // Calculate perceived brightness (ITU-R BT.709)
              const brightness = 0.2126 * r + 0.7152 * g + 0.0722 * b;
              isDarkTheme = brightness < 140; // under 140 is considered dark/medium bg
              foundColor = true;
              break;
            }
          }
          currentEl = currentEl.parentElement;
        }

        // Fallback checks based on common section classes if parent color wasn't fully parsed
        if (!foundColor) {
          const section = el.closest("section, footer, main");
          if (section) {
            const classList = section.className;
            if (classList.includes("bg-white") || classList.includes("bg-[#f5f7fa]") || classList.includes("bg-gray-")) {
              isDarkTheme = false;
            }
          }
        }
      }

      const newEffect = {
        id: Date.now() + Math.random(),
        x,
        y,
        theme: isDarkTheme ? "dark" : "light",
      };

      setEffects((prev) => [...prev, newEffect]);
    };

    window.addEventListener("mousedown", handleGlobalClick);
    return () => {
      window.removeEventListener("mousedown", handleGlobalClick);
    };
  }, []);

  // Remove effect after animation completes
  const handleAnimationComplete = (id) => {
    setEffects((prev) => prev.filter((effect) => effect.id !== id));
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-[99999] overflow-hidden">
      <AnimatePresence>
        {effects.map((effect) => {
          const isDark = effect.theme === "dark";
          const centerColor = isDark ? "#00e5ff" : "#0f172a";
          const ringColor = isDark ? "#00e5ff" : "#1e293b";
          const glowStyle = isDark 
            ? { filter: "drop-shadow(0 0 6px #00e5ff) drop-shadow(0 0 12px #00b0ff)" }
            : { filter: "drop-shadow(0 0 3px rgba(15, 23, 42, 0.3))" };

          // 4 distinct neural paths radiating out
          const nodePaths = [
            { dx: -45, dy: -25, r: 3 },
            { dx: 55, dy: -15, r: 4 },
            { dx: -20, dy: 50, r: 3.5 },
            { dx: 45, dy: 40, r: 3 },
          ];

          return (
            <motion.div
              key={effect.id}
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              onAnimationComplete={() => handleAnimationComplete(effect.id)}
              style={{
                position: "absolute",
                left: effect.x - 75,
                top: effect.y - 75,
                width: 150,
                height: 150,
              }}
            >
              <svg width="150" height="150" viewBox="0 0 150 150">
                {/* 1. NEURAL CONNECTIONS & FLOATING NODES */}
                {nodePaths.map((path, idx) => {
                  const targetX = 75 + path.dx;
                  const targetY = 75 + path.dy;

                  return (
                    <g key={idx}>
                      {/* Outer Neural Node */}
                      <motion.circle
                        cx={targetX}
                        cy={targetY}
                        r={path.r}
                        fill={centerColor}
                        style={glowStyle}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{
                          opacity: [0, 0.9, 0],
                          scale: [0, 1.2, 0.5],
                        }}
                        transition={{
                          duration: 0.7,
                          ease: "easeOut",
                        }}
                      />
                    </g>
                  );
                })}

                {/* 2. EXPANDING OUTER RING */}
                <motion.circle
                  cx="75"
                  cy="75"
                  r="8"
                  fill="none"
                  stroke={ringColor}
                  strokeWidth="2"
                  style={glowStyle}
                  animate={{
                    r: [8, 38],
                    strokeWidth: [3, 0.5],
                    opacity: [1, 0],
                  }}
                  transition={{
                    duration: 0.75,
                    ease: "easeOut",
                  }}
                />

                {/* 3. CENTER GLOWING NODE */}
                <motion.circle
                  cx="75"
                  cy="75"
                  r="5.5"
                  fill={centerColor}
                  style={glowStyle}
                  animate={{
                    scale: [0.5, 1.3, 0.8],
                    opacity: [1, 0.8, 0],
                  }}
                  transition={{
                    duration: 0.65,
                    ease: "easeOut",
                  }}
                />
              </svg>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

export default AIClickEffect;
