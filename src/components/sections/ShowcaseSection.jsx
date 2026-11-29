import React from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import { scrollVariants, viewportOnce } from "../../hooks/useScrollAnimation";
import { EarthHorizon } from "./PlanetHorizons";
import ShowcaseOption1 from "../showcase/ShowcaseOption1";
import ShowcaseOption2 from "../showcase/ShowcaseOption2";
import ShowcaseOption3 from "../showcase/ShowcaseOption3";

export default function ShowcaseSection() {
  const { theme, setTheme } = usePortfolio();

  return (
    <section id="showcase" className="relative z-10 mx-auto max-w-5xl px-4 py-20">
      <EarthHorizon />

      {/* Section Header */}
      <motion.div
        variants={scrollVariants}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative z-10 mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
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

        {/* Showcase layout switcher */}
        <motion.div
          variants={scrollVariants}
          initial="hiddenRight"
          whileInView="visibleRight"
          viewport={viewportOnce}
          custom={0.1}
          className="flex items-center gap-2"
        >
          <div className="flex rounded-xl border border-sky-500/20 bg-[#0B132B]/80 p-1 text-xs backdrop-blur-md">
            {[3].map((opt) => (
              <button
                key={opt}
                onClick={() => setTheme((prev) => ({ ...prev, activeShowcaseOption: opt }))}
                className={`rounded-lg px-2.5 py-1 font-medium transition-colors ${
                  theme.activeShowcaseOption === opt
                    ? "bg-sky-500 text-slate-950 font-bold shadow-[0_0_10px_rgba(56,189,248,0.5)]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Opsi {opt}
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Render active showcase option — melayang ringan (low-gravity) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.4 }}
        className="relative z-10"
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          {theme.activeShowcaseOption === 1 && <ShowcaseOption1 />}
          {theme.activeShowcaseOption === 2 && <ShowcaseOption2 />}
          {theme.activeShowcaseOption === 3 && <ShowcaseOption3 />}
        </motion.div>
      </motion.div>
    </section>
  );
}
