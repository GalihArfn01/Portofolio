import React from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

/**
 * MarsSpaceBackground — atmosfer Mars bergaya "hanging planet" seperti
 * SpaceShowcaseBackground, tetapi memakai warna merah berdebu dan gambar Mars.
 */
export default function MarsSpaceBackground({ marsSrc = "./images/mars.png" }) {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 24, restDelta: 0.001 });
  const opacity = useTransform(smooth, [0.9, 0.97, 1], [0, 1, 1]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity }}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#150609]"
    >
      {/* Gradasi atmosfer Mars: merah tua → amber redup */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 82% 8%, rgba(251, 146, 60, 0.22) 0%, rgba(69, 26, 26, 0.7) 40%, rgba(21, 6, 9, 0.98) 78%)",
        }}
      />

      {/* Debu kosmik halus */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: `
            radial-gradient(1.5px 1.5px at 12% 18%, rgba(253, 230, 138, 0.75), transparent),
            radial-gradient(1px 1px at 28% 72%, rgba(251, 146, 60, 0.6), transparent),
            radial-gradient(2px 2px at 46% 24%, rgba(255, 237, 213, 0.6), transparent),
            radial-gradient(1px 1px at 63% 64%, rgba(234, 88, 12, 0.7), transparent),
            radial-gradient(1.5px 1.5px at 74% 38%, rgba(253, 186, 116, 0.7), transparent),
            radial-gradient(1px 1px at 91% 79%, rgba(255, 237, 213, 0.6), transparent)
          `,
          backgroundSize: "380px 380px",
        }}
      />

      {/* Planet Mars menggantung di pojok kanan atas */}
      <motion.div
        initial={{ opacity: 0, y: -36, scale: 0.96 }}
        animate={{ opacity: 1, y: [0, -8, 0], scale: 1 }}
        transition={{
          opacity: { duration: 0.8, ease: "easeOut" },
          scale: { duration: 0.8, ease: "easeOut" },
          y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute -top-24 -right-24 h-[290px] w-[290px] sm:-top-32 sm:-right-32 sm:h-[410px] sm:w-[410px] md:h-[470px] md:w-[470px]"
      >
        <div
          className="absolute inset-4 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle, rgba(251, 146, 60, 0.3) 0%, rgba(234, 88, 12, 0.1) 55%, transparent 75%)",
          }}
        />

        <img
          src={marsSrc}
          alt=""
          draggable="false"
          onError={(e) => { e.currentTarget.style.display = "none"; }}
          className="relative h-full w-full rounded-full object-cover shadow-[0_0_60px_rgba(234,88,12,0.28)]"
        />
      </motion.div>

      {/* Vignette bawah agar kontras kartu tetap terjaga */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#150609] via-[#150609]/50 to-transparent" />
    </motion.div>
  );
}
