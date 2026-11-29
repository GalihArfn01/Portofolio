import React from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

/** Latar Contact: lanskap Mars penuh layar, muncul hanya di fase kontak. */
export default function MarsLandscapeBackground() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 24, restDelta: 0.001 });
  const opacity = useTransform(smooth, [0.94, 0.975, 1], [0, 1, 1]);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        opacity,
        backgroundImage: "url('./images/mars-landscape.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="pointer-events-none fixed inset-0 z-0 bg-[#150609]"
    >
      {/* Nuansa gelap hampir hitam + butiran debu halus */}
      <div className="absolute inset-0 bg-[hsl(0,0%,6%)]/25" />
      <div
        className="absolute inset-0 opacity-[0.16] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
        }}
      />
    </motion.div>
  );
}
