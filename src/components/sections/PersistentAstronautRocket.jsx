import React, { useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { usePortfolio } from "../../context/PortfolioContext";

/**
 * PersistentAstronautRocket
 * Roket astronot yang melayang mengikuti scroll global (Bumi -> Bulan -> Mars).
 * Wrapper luar pointer-events-none; hanya hitbox helm yang pointer-events-auto.
 */
// Keyframe diselaraskan dengan posisi asli section: About ~0.15, Showcase ~0.72, Contact ~0.97.
const PROGRESS_POINTS = [0, 0.15, 0.3, 0.48, 0.62, 0.72, 0.8, 0.94, 1];
// Koordinat di tepi/bawah layar agar roket tidak menutupi teks maupun kartu.
const X_POINTS = ["75vw", "8vw", "6vw", "6vw", "52vw", "96vw", "96vw", "96vw", "6vw"];
const Y_POINTS = ["12vh", "76vh", "88vh", "88vh", "22vh", "58vh", "84vh", "84vh", "88vh"];
const ROTATE_POINTS = [-135, -10, 0, 0, 32, -15, 0, 0, 0];
const VISOR = { left: "47%", top: "13%", width: "20%", height: "19%" };

export default function PersistentAstronautRocket() {
  const { profile } = usePortfolio();
  const [isHovered, setIsHovered] = useState(false);
  const [isTapped, setIsTapped] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    restDelta: 0.001,
  });

  const rocketX = useTransform(smoothProgress, PROGRESS_POINTS, X_POINTS);
  const rocketY = useTransform(smoothProgress, PROGRESS_POINTS, Y_POINTS);
  const rawRotate = useTransform(smoothProgress, PROGRESS_POINTS, ROTATE_POINTS);
  // Aset referensi mengarah ~45deg ke kanan atas; dikalibrasi agar rotate=0 = hidung ke atas.
  const rocketRotate = useTransform(rawRotate, (value) => value - 45);
  const thrustOpacity = useTransform(
    smoothProgress,
    PROGRESS_POINTS,
    [0.85, 0.12, 0.1, 0.1, 0.9, 0.6, 0.1, 0.1, 0.1]
  );

  const revealed = isHovered || isTapped;
  const avatar = profile.avatarUrl || "./images/profile.jpeg";

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      <motion.div
        style={{ x: rocketX, y: rocketY, rotate: rocketRotate }}
        className="absolute left-0 top-0 aspect-square w-[clamp(110px,14vw,180px)] will-change-transform"
      >
        <div className="rocket-art relative h-full w-full">
          {/* Api pendorong: menyala saat terbang, meredup saat mendarat */}
          <motion.div
            style={{ opacity: thrustOpacity }}
            className="absolute -bottom-3 -left-5 h-24 w-24 rounded-full bg-gradient-to-tr from-orange-600 via-yellow-400 to-transparent blur-2xl"
          />

          <img
            src="./images/astronaut-rocket.svg"
            alt=""
            draggable="false"
            className="relative z-10 h-full w-full select-none drop-shadow-[0_12px_28px_rgba(0,0,0,0.5)]"
          />

          {/* Foto wajah di balik kaca helm */}
          <motion.div
            style={VISOR}
            className="absolute z-20 overflow-hidden rounded-full"
          >
            <motion.img
              src={avatar}
              alt=""
              draggable="false"
              initial={false}
              animate={{
                opacity: revealed ? 0.95 : 0.2,
                scale: revealed ? 1.04 : 1,
                filter: revealed
                  ? "brightness(1.05) contrast(1.02)"
                  : "brightness(0.75) contrast(1.1)",
              }}
              transition={{ type: "spring", stiffness: 180, damping: 22 }}
              className="h-full w-full object-cover object-top"
              onError={(e) => {
                e.currentTarget.src = "./foto.jpeg";
              }}
            />
          </motion.div>

          {/* Pendar cahaya tepi helm */}
          <motion.div
            style={VISOR}
            initial={false}
            animate={{
              boxShadow: revealed
                ? "0 0 22px rgba(56,189,248,0.75)"
                : "0 0 0 rgba(56,189,248,0)",
            }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none absolute z-30 rounded-full"
          />

          {/* Hitbox interaktif helmet */}
          <button
            type="button"
            style={VISOR}
            aria-label="Tampilkan foto di balik visor helm"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocus={() => setIsHovered(true)}
            onBlur={() => setIsHovered(false)}
            onClick={() => setIsTapped((prev) => !prev)}
            className="pointer-events-auto absolute z-40 cursor-pointer rounded-full outline-none ring-sky-300/60 focus-visible:ring-2"
          />

          {/* Kilau kaca helm (selalu di atas foto) */}
          <img
            src="./images/visor-glass.svg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-50 h-full w-full"
          />
        </div>
      </motion.div>
    </div>
  );
}
