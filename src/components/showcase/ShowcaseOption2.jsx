import React, { useState } from "react";
import { motion } from "motion/react";
import { Layers, Award, ArrowUpRight } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";

export default function ShowcaseOption2() {
  const { projects, certificates, setActivePreviewItem } = usePortfolio();
  const [hoveredId, setHoveredId] = useState(null);

  const featuredProject = projects[0] || {};
  const secondaryProjects = projects.slice(1);

  return (
    <div className="w-full">
      <div className="grid gap-6 md:grid-cols-3">
        {/* Featured Big Bento Card */}
        {featuredProject.id && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onMouseEnter={() => setHoveredId(featuredProject.id)}
            onMouseLeave={() => setHoveredId(null)}
            className={`group relative col-span-full md:col-span-2 flex flex-col justify-between rounded-3xl border bg-[#0B132B]/85 p-8 shadow-xl backdrop-blur-md transition-all duration-300 ${
              hoveredId === featuredProject.id
                ? "border-sky-400 shadow-[0_0_25px_rgba(56,189,248,0.25)]"
                : "border-sky-500/20"
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-sky-950 border border-sky-400/40 px-3 py-1 text-xs font-bold text-sky-300 shadow-[0_0_10px_rgba(56,189,248,0.2)]">
                  ★ FEATURED SHOWCASE
                </span>
                <span className="text-xs text-slate-400">Skripsi Research</span>
              </div>
              <h3 className="mt-4 text-2xl font-black text-white group-hover:text-sky-300 transition-colors">
                {featuredProject.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {featuredProject.summary}
              </p>
              {featuredProject.highlights && (
                <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
                  {featuredProject.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-sky-400 font-bold">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {featuredProject.techStack?.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-sky-500/30 bg-sky-950/70 px-2.5 py-1 text-xs font-semibold text-sky-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <button
                onClick={() => setActivePreviewItem(featuredProject)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 shadow-md hover:bg-sky-400 transition-all shadow-sky-500/25"
              >
                <span>Buka Detail Lengkap</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Certificate highlight in Bento */}
        {certificates[0] && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col justify-between rounded-3xl border border-emerald-500/25 bg-[#0B132B]/85 p-6 shadow-lg backdrop-blur-md hover:border-emerald-400/50"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                  <Award className="h-4 w-4" />
                </span>
                <span className="text-xs font-bold text-emerald-300 uppercase">
                  Top Certification
                </span>
              </div>
              <h4 className="mt-3 text-base font-bold text-white">
                {certificates[0].title}
              </h4>
              <p className="mt-1 text-xs font-medium text-slate-400">
                {certificates[0].issuer} ({certificates[0].issueDate})
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {certificates[0].summary}
              </p>
            </div>

            <button
              onClick={() => setActivePreviewItem(certificates[0])}
              className="mt-6 inline-flex items-center justify-center gap-1 rounded-xl border border-emerald-500/40 bg-emerald-950/60 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-900/60"
            >
              <span>Verifikasi Kredensial</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}

        {/* Secondary project cards in Bento */}
        {secondaryProjects.map((p, idx) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + idx * 0.05 }}
            className="flex flex-col justify-between rounded-3xl border border-sky-500/20 bg-[#0B132B]/85 p-6 shadow-md backdrop-blur-md hover:border-sky-400/50 transition-all"
          >
            <div>
              <span className="text-[11px] font-bold text-sky-400 uppercase tracking-wider">
                {p.category}
              </span>
              <h4 className="mt-1.5 text-base font-bold text-white">
                {p.title}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 line-clamp-3">
                {p.summary}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-3">
              <span className="text-xs text-slate-400">
                {p.techStack?.[0]} • {p.techStack?.[1]}
              </span>
              <button
                onClick={() => setActivePreviewItem(p)}
                className="text-xs font-semibold text-sky-400 hover:text-sky-200"
              >
                Pratinjau →
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
