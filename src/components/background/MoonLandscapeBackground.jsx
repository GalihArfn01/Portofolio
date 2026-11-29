import React from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

/** Latar Galeri: lanskap Bulan hitam-putih penuh layar. */
export default function MoonLandscapeBackground() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 24, restDelta: 0.001 });
  const opacity = useTransform(smooth, [0.8, 0.85, 0.94, 0.97], [0, 1, 1, 0]);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        opacity,
        backgroundImage: "url('./images/moon-lanscape.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="pointer-events-none fixed inset-0 z-0 bg-black"
    >
      <div className="absolute inset-0 bg-black/20" />
    </motion.div>
  );
}
