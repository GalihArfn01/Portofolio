import React from "react";
import { motion, useMotionTemplate, useScroll, useSpring, useTransform } from "motion/react";

/**
 * Latar yang saling menimpa secara vertikal:
 * Space → Bumi (Showcase) → Bulan (Galeri) → Mars (Kontak).
 * Setiap latar baru masuk dari atas dan menutupi latar sebelumnya.
 */
function BackgroundLayer({ src, progress, enter, overlay, tint }) {
  // 100% → 0%: lapisan baru dibuka dari atas ke bawah, menutupi lapisan lama.
  const inset = useTransform(progress, enter, [100, 0]);
  const clipPath = useMotionTemplate`inset(0 0 ${inset}% 0)`;

  return (
    <motion.div
      style={{ clipPath }}
      className="absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${src}')` }} />
      <div className={`absolute inset-0 ${overlay}`} style={{ backgroundColor: tint }} />
    </motion.div>
  );
}

export default function StackedBackgrounds() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <BackgroundLayer
        src="./images/bumi.jpeg"
        progress={progress}
        enter={[0.05, 0.2]}
        overlay="bg-gradient-to-b from-[#04121f]/25 via-transparent to-[#030712]/70"
      />
      <BackgroundLayer
        src="./images/moon-lanscape.png"
        progress={progress}
        enter={[0.72, 0.86]}
        overlay="bg-gradient-to-b from-black/40 via-black/25 to-black/75"
      />
      <BackgroundLayer
        src="./images/mars-landscape.jpeg"
        progress={progress}
        enter={[0.9, 0.96]}
        overlay="bg-gradient-to-b from-[#150609]/45 via-transparent to-[#150609]/80"
      />
    </div>
  );
}
