import React, { useEffect, useRef, useState, useMemo } from "react";
import { motion, useScroll, useSpring, useMotionValue, useTransform } from "motion/react";
import { usePortfolio } from "../../context/PortfolioContext";

/**
 * CosmicBackground & Fluid Tapered Shooting Star Trail
 * - Deep Space canvas (rich deep navy / cosmic midnight)
 * - Twinkling Starfield, Nebulae, & Realistic Full Moon
 * - Dense Twinkling Starfield (rich background star detail)
 * - Seamless Tapered Shooting Star Trail:
 *   - Follows mouse position exactly as a continuous fluid luminous ribbon
 *   - Bright glowing head with soft cyan/white aura
 *   - Smoothly tapers in width and fades in opacity along the path
 *   - Emits tiny glittering star embers (sparkles) along the tail
 *   - Optimized 60fps via requestAnimationFrame with path interpolation
 * - Autonomous Falling Stars (repeat endlessly at random intervals):
 *   - Spawn from random upper-sky positions with randomized trajectories
 *   - Tapered glowing tail + bright head core that fade out on exit
 *   - Spawn rate synced with theme.shootingStarFrequency
 * - Synced with theme.auroraEnabled, theme.shootingStarsEnabled, theme.shootingStarFrequency
 */
export default function InteractiveAuroraBackground() {
  const { theme } = usePortfolio();
  const [mounted, setMounted] = useState(false);

  // ─── Atmosfer antar-planet mengikuti scroll global ───
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    restDelta: 0.001,
  });
  // Diselaraskan dengan section: About ~0.14, Showcase ~0.67, Galeri ~0.9, Kontak ~0.97.
  // About tetap luar angkasa; biru Bumi muncul saat Showcase, debu Mars di Kontak.
  const earthOpacity = useTransform(smoothProgress, [0, 0.12, 0.58, 0.66, 0.76], [0, 0.1, 0.15, 0.85, 0.2]);
  const moonOpacity = useTransform(smoothProgress, [0, 0.14, 0.62, 0.7, 0.9, 0.97, 1], [0.9, 0.9, 0.9, 0.5, 0.8, 0.35, 0.35]);
  const marsOpacity = useTransform(smoothProgress, [0.9, 0.97, 1], [0, 1, 1]);

  // Normalized cursor offset (-1 to 1) for multi-layer parallax
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  // Spring physics for starfield parallax
  const starfieldParallaxX = useSpring(useTransform(normX, [-1, 1], [-12, 12]), { damping: 35, stiffness: 60 });
  const starfieldParallaxY = useSpring(useTransform(normY, [-1, 1], [-12, 12]), { damping: 35, stiffness: 60 });

  // ─── Tapered Shooting Star Ribbon & Sparkle Trail System ───
  const canvasRef = useRef(null);
  const trailPointsRef = useRef([]);
  const sparklesRef = useRef([]);
  const lastPosRef = useRef({ x: 0, y: 0, time: 0 });

  // ─── Autonomous Falling Stars (repeat forever) ───
  const autoStarsRef = useRef([]);
  const lastAutoSpawnRef = useRef(0);

  // Deterministic Starfield Generation (denser field for richer cosmic detail)
  const stars = useMemo(() => {
    const list = [];
    for (let i = 0; i < 220; i++) {
      list.push({
        id: i,
        x: Math.sin(i * 997) * 50 + 50,
        y: Math.cos(i * 733) * 50 + 50,
        size: (i % 4 === 0 ? 2.6 : i % 2 === 0 ? 2.1 : i % 3 === 0 ? 1.6 : 1.2),
        opacity: Math.min(0.95, 0.22 + ((i * 13) % 10) * 0.075),
        duration: 2 + (i % 6) * 0.9,
        delay: (i % 8) * 0.6,
        color: i % 5 === 0 ? "#7DD3FC" : i % 9 === 0 ? "#C084FC" : i % 3 === 0 ? "#FDE68A" : "#FFFFFF",
      });
    }
    return list;
  }, []);

  const shootingStarsEnabled = theme.shootingStarsEnabled !== false;
  const frequency = theme.shootingStarFrequency || "medium";
  const isReducedMotion = theme.motionIntensity === "reduced";

  // Configuration tuned to frequency
  const config = useMemo(() => {
    if (frequency === "high") {
      return { maxPoints: 36, pointLife: 320, sparkleRate: 0.55, baseWidth: 6.5, autoSpawnInterval: 2400 };
    }
    if (frequency === "low") {
      return { maxPoints: 18, pointLife: 180, sparkleRate: 0.25, baseWidth: 4.5, autoSpawnInterval: 5200 };
    }
    return { maxPoints: 26, pointLife: 250, sparkleRate: 0.4, baseWidth: 5.5, autoSpawnInterval: 3600 };
  }, [frequency]);

  useEffect(() => {
    setMounted(true);

    const onMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      const now = performance.now();

      const halfW = window.innerWidth / 2;
      const halfH = window.innerHeight / 2;
      normX.set((x - halfW) / halfW);
      normY.set((y - halfH) / halfH);

      if (!shootingStarsEnabled) return;

      const dx = x - lastPosRef.current.x;
      const dy = y - lastPosRef.current.y;
      const dist = Math.hypot(dx, dy);

      // Only add trail points if there's actual motion
      if (dist > 2) {
        lastPosRef.current = { x, y, time: now };

        // Add to continuous ribbon path
        trailPointsRef.current.push({
          x,
          y,
          time: now,
          dx,
          dy,
        });

        // Limit points count for smooth buffer
        if (trailPointsRef.current.length > config.maxPoints) {
          trailPointsRef.current.shift();
        }

        // Spawn glittering star sparkles along the path
        if (Math.random() < config.sparkleRate) {
          const spreadAngle = Math.random() * Math.PI * 2;
          const spreadDist = 4 + Math.random() * 12;
          sparklesRef.current.push({
            x: x + Math.cos(spreadAngle) * spreadDist,
            y: y + Math.sin(spreadAngle) * spreadDist,
            vx: (Math.random() - 0.5) * 1.2,
            vy: (Math.random() - 0.5) * 1.2 + 0.3, // slight natural drift
            size: 1.0 + Math.random() * 2.2,
            life: 1.0,
            decay: 0.035 + Math.random() * 0.03,
            color: Math.random() > 0.4 ? "#38BDF8" : "#E0F2FE",
            fourPointed: Math.random() > 0.5,
          });

          if (sparklesRef.current.length > 35) {
            sparklesRef.current.shift();
          }
        }
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [normX, normY, shootingStarsEnabled, config]);

  // Canvas render loop: continuous tapered ribbon, glittering embers,
  // & autonomous repeating falling stars
  useEffect(() => {
    if (!shootingStarsEnabled) return;

    let animId;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Reset autonomous falling star state whenever the effect (re)starts
    autoStarsRef.current = [];
    lastAutoSpawnRef.current = performance.now();

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const now = performance.now();
      const points = trailPointsRef.current;

      // Filter out points older than pointLife
      while (points.length > 0 && now - points[0].time > config.pointLife) {
        points.shift();
      }

      // ─── Autonomous Falling Star Spawner (repeats endlessly) ───
      if (!isReducedMotion && now - lastAutoSpawnRef.current > config.autoSpawnInterval) {
        lastAutoSpawnRef.current = now;

        const angle = Math.PI * (0.45 + Math.random() * 0.25); // mostly downward trajectory
        const speed = 0.28 + Math.random() * 0.35; // px per ms
        autoStarsRef.current.push({
          x: canvas.width * (0.08 + Math.random() * 0.82),
          y: canvas.height * (0.05 + Math.random() * 0.35),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          bornAt: now,
          maxLife: 1100 + Math.random() * 900,
          color: Math.random() > 0.5 ? "#7DD3FC" : "#E0F2FE",
        });

        if (autoStarsRef.current.length > 3) {
          autoStarsRef.current.shift();
        }
      }

      // Draw Tapered Shooting Star Ribbon
      if (points.length >= 2) {
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        // Draw multiple passes for ethereal outer glow & solid white core
        for (let i = 0; i < points.length - 1; i++) {
          const p1 = points[i];
          const p2 = points[i + 1];

          // Progress along the trail: 0 at tail tip, 1 at active cursor
          const progress = (i + 1) / points.length;
          const ageRatio = Math.max(0, 1 - (now - p2.time) / config.pointLife);
          const alpha = Math.pow(progress, 1.4) * ageRatio;
          const width = progress * config.baseWidth;

          if (alpha <= 0.01) continue;

          // Outer Cyan Glow Line
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha * 0.65})`;
          ctx.lineWidth = width * 2.8;
          ctx.shadowColor = "#38BDF8";
          ctx.shadowBlur = 14;
          ctx.stroke();

          // Mid Sky-Blue Trail
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(186, 230, 253, ${alpha * 0.85})`;
          ctx.lineWidth = width * 1.5;
          ctx.shadowBlur = 0;
          ctx.stroke();

          // Core Crisp White Shooting Star Core
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.95})`;
          ctx.lineWidth = Math.max(1, width * 0.7);
          ctx.stroke();
        }

        // Draw Shooting Star Head (The Lead Spark at Cursor)
        const head = points[points.length - 1];
        if (head && now - head.time < 120) {
          // Soft outer corona
          const corona = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, 16);
          corona.addColorStop(0, "rgba(255, 255, 255, 0.95)");
          corona.addColorStop(0.3, "rgba(56, 189, 248, 0.7)");
          corona.addColorStop(0.7, "rgba(14, 165, 233, 0.25)");
          corona.addColorStop(1, "transparent");

          ctx.beginPath();
          ctx.arc(head.x, head.y, 16, 0, Math.PI * 2);
          ctx.fillStyle = corona;
          ctx.fill();

          // Brilliant star center dot
          ctx.beginPath();
          ctx.arc(head.x, head.y, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = "#FFFFFF";
          ctx.shadowColor = "#38BDF8";
          ctx.shadowBlur = 16;
          ctx.fill();
        }

        ctx.restore();
      }

      // Draw Autonomous Falling Stars (repeat spawn logic above)
      const autoStars = autoStarsRef.current;
      for (let i = autoStars.length - 1; i >= 0; i--) {
        const s = autoStars[i];
        const age = Math.min(1, (now - s.bornAt) / s.maxLife);

        if (age >= 1) {
          autoStars.splice(i, 1);
          continue;
        }

        const x = s.x + s.vx * (now - s.bornAt);
        const y = s.y + s.vy * (now - s.bornAt);
        const tailLength = age * s.maxLife;
        const tailX = x - s.vx * tailLength;
        const tailY = y - s.vy * tailLength;
        const alpha = Math.max(0, 1 - age);
        const width = Math.max(0.6, (1 - age) * 5 + 0.5);

        // Tapered glowing tail
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(x, y);
        ctx.strokeStyle = `rgba(56, 189, 248, ${alpha * 0.6})`;
        ctx.lineWidth = width * 2.8;
        ctx.shadowColor = "#38BDF8";
        ctx.shadowBlur = 12;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(x, y);
        ctx.strokeStyle = `rgba(186, 230, 253, ${alpha * 0.85})`;
        ctx.lineWidth = width * 1.5;
        ctx.shadowBlur = 0;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(x, y);
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.lineWidth = Math.max(0.6, width * 0.7);
        ctx.stroke();
        ctx.restore();

        // Head glow + brilliant core
        const corona = ctx.createRadialGradient(x, y, 0, x, y, 14);
        corona.addColorStop(0, `rgba(255, 255, 255, ${alpha * 0.95})`);
        corona.addColorStop(0.3, `rgba(56, 189, 248, ${alpha * 0.7})`);
        corona.addColorStop(0.7, `rgba(14, 165, 233, ${alpha * 0.25})`);
        corona.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(x, y, 14, 0, Math.PI * 2);
        ctx.fillStyle = corona;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x, y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.shadowColor = "#38BDF8";
        ctx.shadowBlur = 16;
        ctx.fill();
      }

      // Render Glittering Star Embers (Sparkles)
      const sparkles = sparklesRef.current;
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.life);

        if (s.fourPointed) {
          // 4-Pointed Star Sparkle
          ctx.fillStyle = s.color;
          ctx.shadowColor = s.color;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          const r = s.size * 1.6;
          ctx.moveTo(s.x, s.y - r);
          ctx.lineTo(s.x + r * 0.25, s.y);
          ctx.lineTo(s.x, s.y + r);
          ctx.lineTo(s.x - r * 0.25, s.y);
          ctx.closePath();
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(s.x - r, s.y);
          ctx.lineTo(s.x, s.y + r * 0.25);
          ctx.lineTo(s.x + r, s.y);
          ctx.lineTo(s.x, s.y - r * 0.25);
          ctx.closePath();
          ctx.fill();
        } else {
          // Circular Shimmering Particle
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fillStyle = s.color;
          ctx.shadowColor = s.color;
          ctx.shadowBlur = 6;
          ctx.fill();
        }

        ctx.restore();

        // Physics update
        s.x += s.vx;
        s.y += s.vy;
        s.life -= s.decay;

        if (s.life <= 0) {
          sparkles.splice(i, 1);
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [shootingStarsEnabled, config, isReducedMotion]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#030712]">
      {/* ─── 1. Deep Cosmic Midnight Gradient Base ─── */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#080d21] to-[#040816]" />

      {/* ─── 2. Atmosfer Bumi: langit biru cerah ─── */}
      <motion.div
        style={{ opacity: earthOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-[#04121f] via-[#0284c7]/70 to-[#7dd3fc]/60"
      >
        <div className="absolute left-[12%] top-[18%] h-40 w-[420px] rounded-full bg-white/20 blur-[90px]" />
        <div className="absolute right-[8%] top-[34%] h-36 w-[360px] rounded-full bg-sky-100/20 blur-[80px]" />
      </motion.div>

      {/* ─── 2. Atmosfer Mars: merah berdebu ─── */}
      <motion.div
        style={{ opacity: marsOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-[#1a090d] via-[#451a1a] to-[#9a3412]"
      >
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#7c2d12]/60 to-transparent blur-2xl" />
        <img
          src="./images/mars.png"
          alt=""
          aria-hidden="true"
          className="absolute -right-16 top-[6%] w-[300px] max-w-[45vw] opacity-25 sm:w-[420px]"
          onError={(e) => { e.currentTarget.style.display = "none"; }}
        />
      </motion.div>

      {/* ─── 4. Cosmic Nebulae (Deep Cerulean & Soft Cosmic Glow) ─── */}
      {theme.auroraEnabled !== false && (
        <motion.div style={{ opacity: moonOpacity }} className="absolute inset-0">
          <div className="absolute inset-0">
            <div
              className="absolute -top-36 -left-36 w-[700px] h-[700px] rounded-full blur-[110px] opacity-35"
              style={{
                background: "radial-gradient(circle, rgba(14, 165, 233, 0.45) 0%, rgba(3, 105, 161, 0.2) 50%, transparent 75%)",
              }}
            />
            <div
              className="absolute top-1/3 -right-36 w-[750px] h-[750px] rounded-full blur-[120px] opacity-30"
              style={{
                background: "radial-gradient(circle, rgba(124, 58, 237, 0.35) 0%, rgba(56, 189, 248, 0.18) 55%, transparent 75%)",
              }}
            />
            <div
              className="absolute -bottom-24 left-1/3 w-[650px] h-[650px] rounded-full blur-[120px] opacity-25"
              style={{
                background: "radial-gradient(circle, rgba(6, 182, 212, 0.35) 0%, rgba(30, 58, 138, 0.2) 60%, transparent 80%)",
              }}
            />
          </div>

          {/* ─── 3. Twinkling Starfield Layer (Parallax on Mouse) ─── */}
          <motion.div
            style={!isReducedMotion ? { x: starfieldParallaxX, y: starfieldParallaxY } : undefined}
            className="absolute inset-0"
          >
            {stars.map((s) => (
              <motion.div
                key={s.id}
                className="absolute rounded-full"
                style={{
                  left: `${s.x}%`,
                  top: `${s.y}%`,
                  width: s.size,
                  height: s.size,
                  backgroundColor: s.color,
                  boxShadow: s.size > 2 ? `0 0 8px ${s.color}` : "none",
                }}
                animate={!isReducedMotion ? {
                  opacity: [s.opacity * 0.35, s.opacity, s.opacity * 0.35],
                  scale: [0.85, 1.25, 0.85],
                } : { opacity: s.opacity }}
                transition={{
                  duration: s.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: s.delay,
                }}
              />
            ))}
          </motion.div>

        </motion.div>
      )}

      {/* ─── 6. Subtle Cosmic Dot-Grid & Constellation Lines ─── */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(125, 211, 252, 0.35) 1.2px, transparent 0)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* ─── 7. Fluid Tapered Shooting Star Ribbon & Sparkles Canvas Layer ─── */}
      {shootingStarsEnabled && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-20"
        />
      )}
    </div>
  );
}
