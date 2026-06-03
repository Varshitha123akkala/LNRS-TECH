import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ─── Cinematic Entry: fully responsive, logo-first ─────────────── */
function CinematicEntry({ onComplete }) {
  const canvasRef = useRef(null);
  const [phase, setPhase] = useState(0); // 0=dark → 1=rings → 2=logo → 3=exit
  const [done, setDone] = useState(false);

  /* ── Particle canvas — background only ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let nodes = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      nodes = [];
      for (let i = 0; i < 60; i++) {
        nodes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.5 + 0.4,
          alpha: Math.random() * 0.45 + 0.15,
          color: Math.random() > 0.5 ? "34,211,238" : "168,85,247",
        });
      }
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d < 120) {
            ctx.strokeStyle = `rgba(34,211,238,${(1 - d / 120) * 0.1})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }
      nodes.forEach((n) => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0) n.x = canvas.width;
        if (n.x > canvas.width) n.x = 0;
        if (n.y < 0) n.y = canvas.height;
        if (n.y > canvas.height) n.y = 0;
        ctx.fillStyle = `rgba(${n.color},${n.alpha})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => { window.removeEventListener("resize", resize); cancelAnimationFrame(raf); };
  }, []);

  /* ── Timeline ≈ 4s total ── */
  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 300);
    const t2 = setTimeout(() => setPhase(2), 800);
    const t3 = setTimeout(() => setPhase(3), 3400);
    const t4 = setTimeout(() => { setDone(true); onComplete(); }, 4100);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [onComplete]);

  const handleSkip = useCallback(() => { setDone(true); onComplete(); }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            position: "fixed", inset: 0, zIndex: 99999,
            background: "radial-gradient(ellipse at center, #080f2a 0%, #020509 70%, #000 100%)",
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            overflow: "hidden",
            fontFamily: "'Inter', 'Segoe UI', sans-serif",
          }}
        >
          {/* Canvas */}
          <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />

          {/* Ambient glows — vw-based so they never overflow */}
          <div style={{
            position: "absolute",
            width: "55vw", height: "55vw", maxWidth: 600, maxHeight: 600,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(34,211,238,0.07) 0%, transparent 70%)",
            top: "50%", left: "50%", transform: "translate(-50%,-50%)",
            pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute",
            width: "80vw", height: "80vw", maxWidth: 900, maxHeight: 900,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)",
            top: "50%", left: "50%", transform: "translate(-50%,-50%)",
            pointerEvents: "none",
          }} />

          {/* ── LOGO STAGE — single centred column ── */}
          <div style={{
            position: "relative", zIndex: 10,
            display: "flex", flexDirection: "column",
            alignItems: "center",
            /* Push tagline/progress below but keep everything inside viewport */
            gap: "clamp(12px, 2.5vh, 28px)",
            width: "100%",
            padding: "0 16px",
          }}>

            {/* Rotating rings — sized relative to viewport so they never clip */}
            <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <AnimatePresence>
                {phase >= 1 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 360 }}
                    transition={{
                      opacity: { duration: 0.5 },
                      scale: { duration: 0.7, type: "spring" },
                      rotate: { duration: 22, repeat: Infinity, ease: "linear" },
                    }}
                    style={{
                      position: "absolute",
                      width: "min(64vw, 64vh, 540px)",
                      height: "min(64vw, 64vh, 540px)",
                      borderRadius: "50%",
                      border: "1px dashed rgba(34,211,238,0.22)",
                    }}
                  />
                )}
              </AnimatePresence>

              <AnimatePresence>
                {phase >= 1 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1, rotate: -360 }}
                    transition={{
                      opacity: { duration: 0.5, delay: 0.1 },
                      scale: { duration: 0.7, type: "spring", delay: 0.1 },
                      rotate: { duration: 15, repeat: Infinity, ease: "linear" },
                    }}
                    style={{
                      position: "absolute",
                      width: "min(50vw, 50vh, 420px)",
                      height: "min(50vw, 50vh, 420px)",
                      borderRadius: "50%",
                      border: "1px solid rgba(99,102,241,0.18)",
                    }}
                  />
                )}
              </AnimatePresence>

              {/* ─── CRISP LOGO ─── */}
              <AnimatePresence>
                {phase >= 2 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.75 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.65, type: "spring", stiffness: 130, damping: 16 }}
                    style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}
                  >
                    {/* Glow orb behind logo */}
                    <div style={{
                      position: "absolute",
                      width: "min(52vw, 52vh, 440px)",
                      height: "min(52vw, 52vh, 440px)",
                      borderRadius: "50%",
                      background: "radial-gradient(circle, rgba(34,211,238,0.2) 0%, transparent 65%)",
                      filter: "blur(clamp(20px, 3vw, 45px))",
                      pointerEvents: "none",
                    }} />

                    {/* Logo image — crisp, responsive */}
                    <motion.img
                      src="/images/lnrs logo.png"
                      alt="LNRS Technologies"
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      style={{
                        width: "min(44vw, 44vh, 380px)",
                        height: "auto",
                        objectFit: "contain",
                        position: "relative",
                        zIndex: 2,
                        filter: "drop-shadow(0 0 clamp(16px,2.5vw,36px) rgba(34,211,238,0.85)) drop-shadow(0 0 clamp(30px,5vw,80px) rgba(99,102,241,0.5))",
                        imageRendering: "crisp-edges",
                        display: "block",
                      }}
                      draggable={false}
                    />

                    {/* Scan laser */}
                    <AnimatePresence>
                      {phase === 2 && (
                        <motion.div
                          initial={{ top: "15%", opacity: 0.9 }}
                          animate={{ top: "85%", opacity: 0 }}
                          transition={{ duration: 1.1, ease: "linear", delay: 0.2 }}
                          style={{
                            position: "absolute",
                            left: "-10%", right: "-10%",
                            height: 2,
                            background: "linear-gradient(90deg, transparent, rgba(34,211,238,0.9), transparent)",
                            boxShadow: "0 0 10px rgba(34,211,238,0.7)",
                            pointerEvents: "none", zIndex: 5,
                          }}
                        />
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ── Tagline ── */}
            <AnimatePresence>
              {phase >= 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.3 }}
                  style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "clamp(6px,1vh,12px)" }}
                >
                  <div style={{
                    fontSize: "clamp(9px, 1.1vw, 12px)",
                    letterSpacing: "0.38em",
                    color: "rgba(34,211,238,0.72)",
                    fontFamily: "monospace",
                    textTransform: "uppercase",
                    display: "flex", alignItems: "center", gap: 10,
                  }}>
                    <span style={{ width: "clamp(16px,2vw,28px)", height: 1, background: "rgba(34,211,238,0.45)", display: "inline-block" }} />
                    Technology Solutions
                    <span style={{ width: "clamp(16px,2vw,28px)", height: 1, background: "rgba(34,211,238,0.45)", display: "inline-block" }} />
                  </div>

                  <motion.div
                    animate={{ opacity: [0.45, 1, 0.45] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    style={{
                      fontSize: "clamp(8px, 1vw, 11px)",
                      fontFamily: "monospace",
                      color: "rgba(99,102,241,0.6)",
                      letterSpacing: "0.28em",
                      textTransform: "uppercase",
                    }}
                  >
                    ▶ Initializing Systems...
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── Progress bar — pinned near bottom ── */}
          <AnimatePresence>
            {phase >= 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  position: "absolute",
                  bottom: "clamp(20px, 4vh, 48px)",
                  left: "50%", transform: "translateX(-50%)",
                  zIndex: 10,
                  display: "flex", flexDirection: "column", alignItems: "center",
                  gap: 8, width: "clamp(140px, 18vw, 220px)",
                }}
              >
                <div style={{ width: "100%", height: 2, background: "rgba(255,255,255,0.06)", borderRadius: 4, overflow: "hidden" }}>
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: phase >= 3 ? "100%" : phase >= 2 ? "72%" : "30%" }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                    style={{ height: "100%", background: "linear-gradient(90deg, #22d3ee, #6366f1)", borderRadius: 4 }}
                  />
                </div>
                <div style={{
                  fontSize: "clamp(8px, 0.9vw, 10px)",
                  fontFamily: "monospace", letterSpacing: "0.28em",
                  color: "rgba(34,211,238,0.4)", textTransform: "uppercase",
                }}>
                  {phase >= 3 ? "Entering..." : phase >= 2 ? "Systems Online" : "Connecting..."}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Exit flash ── */}
          <AnimatePresence>
            {phase >= 3 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.55, 0] }}
                transition={{ duration: 0.7, times: [0, 0.3, 1] }}
                style={{
                  position: "absolute", inset: 0,
                  background: "radial-gradient(ellipse at center, rgba(34,211,238,0.28) 0%, transparent 70%)",
                  pointerEvents: "none", zIndex: 20,
                }}
              />
            )}
          </AnimatePresence>

          {/* ── Skip button ── */}
          <motion.button
            onClick={handleSkip}
            whileHover={{ scale: 1.06, borderColor: "rgba(34,211,238,0.55)" }}
            whileTap={{ scale: 0.94 }}
            style={{
              position: "absolute",
              top: "clamp(12px, 2.2vh, 24px)",
              right: "clamp(12px, 2vw, 24px)",
              zIndex: 30,
              padding: "clamp(6px,0.8vh,9px) clamp(14px,1.5vw,22px)",
              background: "rgba(8,15,42,0.82)",
              border: "1px solid rgba(34,211,238,0.2)",
              borderRadius: 999,
              color: "rgba(34,211,238,0.82)",
              fontSize: "clamp(9px, 1vw, 11px)",
              fontFamily: "monospace",
              letterSpacing: "0.2em",
              cursor: "pointer", outline: "none",
              backdropFilter: "blur(8px)",
            }}
          >
            SKIP →
          </motion.button>

          {/* ── Status badge ── */}
          <div style={{
            position: "absolute",
            top: "clamp(12px, 2.2vh, 24px)",
            left: "clamp(12px, 2vw, 24px)",
            zIndex: 30,
            display: "flex", alignItems: "center", gap: 8,
            padding: "clamp(5px,0.7vh,8px) clamp(12px,1.2vw,18px)",
            background: "rgba(8,15,42,0.78)",
            border: "1px solid rgba(34,211,238,0.12)",
            borderRadius: 999,
            backdropFilter: "blur(8px)",
          }}>
            <motion.span
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              style={{ width: 6, height: 6, borderRadius: "50%", background: "#22d3ee", display: "inline-block" }}
            />
            <span style={{
              fontSize: "clamp(8px, 0.9vw, 10px)",
              fontFamily: "monospace", letterSpacing: "0.28em",
              color: "rgba(34,211,238,0.6)", textTransform: "uppercase",
            }}>
              LNRS System
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default CinematicEntry;
