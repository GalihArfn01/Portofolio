import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Sparkles } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import { EarthHorizon } from "./PlanetHorizons";
import ShowcaseOption1 from "../showcase/ShowcaseOption1";
import ShowcaseOption2 from "../showcase/ShowcaseOption2";
import ShowcaseOption3 from "../showcase/ShowcaseOption3";

export default function ShowcaseSection() {
  const { theme } = usePortfolio();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 24, restDelta: 0.001 });

  // Latar bergerak paling lambat, teks & kartu lebih cepat → efek saling menimpa.
  const backgroundY = useTransform(smooth, [0, 1], [-110, 110]);
  const titleY = useTransform(smooth, [0, 0.5, 1], [70, -10, -70]);
  const titleScale = useTransform(smooth, [0, 0.5, 1], [0.94, 1.06, 0.98]);
  const titleOpacity = useTransform(smooth, [0, 0.12, 0.85, 1], [0.2, 1, 1, 0.3]);
  const cardsY = useTransform(smooth, [0, 1], [90, -90]);
  const cardsScale = useTransform(smooth, [0, 0.5, 1], [0.96, 1.02, 0.98]);
  const previewY = useTransform(smooth, [0, 1], [-40, 60]);

  return (
    <section id="showcase" ref={sectionRef} className="relative isolate mx-auto max-w-5xl px-4 py-20">
      <EarthHorizon backgroundY={backgroundY} />

      {/* Giant ghost title — lapisan teks yang ditimpa konten */}
      <motion.span
        aria-hidden="true"
        style={{ y: titleY, opacity: useTransform(titleOpacity, (v) => v * 0.09) }}
        className="pointer-events-none absolute left-1/2 top-24 z-0 -translate-x-1/2 whitespace-nowrap font-display text-[clamp(4rem,18vw,13rem)] font-black uppercase tracking-tighter text-white"
      >
        SHOWCASE
      </motion.span>

      {/* Section Header */}
      <motion.div
        style={{ y: titleY, scale: titleScale, opacity: titleOpacity }}
        className="relative z-20 mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 origin-left"
      >
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-950/60 px-3 py-1 text-xs font-semibold text-sky-300 mb-2">
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
            <span>Koleksi Terkurasi</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Projects &amp; Certificates
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Jelajahi studi kasus teknis dan sertifikasi kompetensi. Arahkan kursor ke kartu untuk melihat detail.
          </p>
        </div>
      </motion.div>

      {/* Baris kartu bergerak lebih cepat dari latar & judul */}
      <motion.div
        style={{ y: cardsY, scale: cardsScale }}
        className="relative z-10 origin-center"
      >
        {theme.activeShowcaseOption === 1 && <ShowcaseOption1 />}
        {theme.activeShowcaseOption === 2 && <ShowcaseOption2 />}
        {theme.activeShowcaseOption === 3 && <ShowcaseOption3 previewY={previewY} />}
      </motion.div>
    </section>
  );
}
