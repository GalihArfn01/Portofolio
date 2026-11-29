import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Sparkles } from "lucide-react";

export default function PortfolioZoomTransition() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Zoom straight through the center of "O" — no rotation (rotate: 0)
  // Transisi diganti: zoom (scale) → fade (opacity) saja
  const textOpacity = useTransform(scrollYProgress, [0, 0.6, 0.9], [1, 0.9, 0]);
  const letterSpacing = useTransform(scrollYProgress, [0, 0.5], ["0.15em", "0em"]);

  // Scroll hint fades out early
  const hintOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const hintY = useTransform(scrollYProgress, [0, 0.2], [0, -12]);

  return (
    <div ref={containerRef} className="relative h-[180vh] w-full">
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        <div className="relative flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ opacity: hintOpacity }}
            className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-950/70 px-3.5 py-1 text-xs font-semibold text-sky-300"
          >
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
            <span>Koleksi Karya &amp; Sertifikasi</span>
          </motion.div>

          {/* 1-Line PORTOFOLIO Text — straight center zoom through "O" */}
          <motion.div
            style={{
              opacity: textOpacity,
              letterSpacing,
              rotate: 0,
              transformOrigin: "center center",
            }}
            className="select-none font-black whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-500 text-5xl sm:text-7xl md:text-8xl leading-none drop-shadow-[0_0_30px_rgba(56,189,248,0.4)]"
          >
            <span>PORT</span>
            <span className="relative inline-block text-sky-300 drop-shadow-[0_0_25px_rgba(56,189,248,0.8)]">
              O
            </span>
            <span>FOLIO</span>
          </motion.div>

          <motion.p
            style={{ opacity: hintOpacity, y: hintY }}
            className="mt-6 text-xs font-medium uppercase tracking-widest text-slate-400"
          >
            Scroll ke bawah untuk menembus portal portofolio ↓
          </motion.p>
        </div>
      </div>
    </div>
  );
}
