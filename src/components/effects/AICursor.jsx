import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

function AICursor() {
  const [theme, setTheme] = useState("dark"); // "dark" or "light"
  const [isHovered, setIsHovered] = useState(false); // Hovering clickable elements

  // Position of mouse cursor (exact)
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Fast, tight spring physics for a responsive but buttery-smooth tracking experience
  const springConfig = { damping: 30, stiffness: 450, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;

      mouseX.set(x);
      mouseY.set(y);

      // Determine background color theme at cursor position
      let isDarkTheme = true;
      let el = document.elementFromPoint(x, y);

      if (el) {
        // Detect clickable elements for custom size upscale on hover
        const isClickable = el.closest("button, a, [role='button'], input, select, textarea");
        setIsHovered(!!isClickable);

        // Traverse up to find computed background color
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
              // Calculate perceived brightness
              const brightness = 0.2126 * r + 0.7152 * g + 0.0722 * b;
              isDarkTheme = brightness < 140;
              foundColor = true;
              break;
            }
          }
          currentEl = currentEl.parentElement;
        }

        // Fallback checks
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

      setTheme(isDarkTheme ? "dark" : "light");
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  const isDark = theme === "dark";
  const color = isDark ? "#00e5ff" : "#0f172a";
  const glowFilter = isDark 
    ? "drop-shadow(0 0 4px #00e5ff) drop-shadow(0 0 8px #00b0ff)" 
    : "drop-shadow(0 0 2px rgba(15, 23, 42, 0.3))";

  return (
    <>
      {/* HIDE DEFAULT CURSOR GLOBALLY FOR PREMIUM FEEL (ONLY ON DESKTOPS) */}
      <style>{`
        @media (pointer: fine) {
          body, a, button, input, [role='button'] {
            cursor: none !important;
          }
        }
      `}</style>

      {/* CUSTOM MINI CIRCLE CURSOR */}
      <div className="fixed inset-0 pointer-events-none z-[99999] overflow-hidden hidden md:block">
        <motion.div
          style={{
            x: smoothX,
            y: smoothY,
            translateX: "-50%",
            translateY: "-50%",
            width: 40,
            height: 40,
            position: "absolute",
          }}
        >
          <svg width="40" height="40" viewBox="0 0 40 40">
            {/* SINGLE SLEEK MINIMALIST OUTLINE CIRCLE */}
            <motion.circle
              cx="20"
              cy="20"
              r="7"
              fill="none"
              stroke={color}
              strokeWidth="2"
              style={{ filter: glowFilter }}
              animate={{
                r: isHovered ? 11 : 7,
                strokeWidth: isHovered ? 2.5 : 2,
              }}
              transition={{ duration: 0.15 }}
            />
          </svg>
        </motion.div>
      </div>
    </>
  );
}

export default AICursor;
