import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { GraduationCap, Briefcase, FileText, ArrowUpRight } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import { scrollVariants, viewportOnce } from "../../hooks/useScrollAnimation";

export default function AboutSection() {
  const { profile, setIsEditDrawerOpen } = usePortfolio();
  const [hoveredEduId, setHoveredEduId] = useState(null);
  const [hoveredExpId, setHoveredExpId] = useState(null);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "center center"] });
  const headerY = useTransform(scrollYProgress, [0, 1], [30, 0]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.4], [0, 1]);

  return (
    <section id="about" ref={sectionRef} className="relative z-10 mx-auto max-w-6xl px-4 py-20">
      {/* Scroll-driven section badge */}
      <motion.div style={{ y: headerY, opacity: headerOpacity }} className="relative z-10 mb-10 text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-950/60 px-3.5 py-1 text-xs font-semibold text-sky-300">
          <span>✦ Tentang Saya</span>
        </div>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={viewportOnce}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
        className="relative z-10 rounded-3xl border border-sky-500/20 bg-[#0B132B]/85 p-8 text-center shadow-xl shadow-black/40 backdrop-blur-md"
      >
        <div className="relative mx-auto mb-5 h-28 w-28 overflow-hidden rounded-full border-2 border-sky-400/60 shadow-lg ring-4 ring-sky-500/20">
          <img
            src={profile.avatarUrl || "./images/profile.jpeg"}
            alt={profile.name}
            className="h-full w-full object-cover object-top"
            onError={(e) => { e.currentTarget.src = "./foto.jpeg"; }}
          />
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{profile.name}</h2>
        <p className="mt-1 text-sm font-semibold text-sky-400">{profile.roleHeadline}</p>
        <p className="mx-auto mt-4 max-w-4xl text-sm leading-relaxed text-slate-300 sm:text-base">{profile.aboutBio}</p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={profile.cvGoogleDriveUrl || "#"}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-md shadow-sky-500/25 transition-all hover:bg-sky-400 hover:-translate-y-0.5"
          >
            <FileText className="h-4 w-4" />
            <span>Lihat CV Lengkap (Google Drive)</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            onClick={() => setIsEditDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#111A36] px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400 hover:text-sky-300"
          >
            Edit Bio &amp; CV Link
          </button>
        </div>
      </motion.div>

      {/* Two-column grid — slide in from opposite sides */}
      <div className="relative z-10 mt-14 grid gap-8 md:grid-cols-2">
        {/* Experience */}
        <motion.div
          variants={scrollVariants}
          initial="hiddenLeft"
          whileInView="visibleLeft"
          viewport={viewportOnce}
          custom={0.1}
          className="rounded-3xl border border-sky-500/20 bg-[#0B132B]/80 p-6 shadow-md backdrop-blur-md"
        >
          <div className="mb-5 flex items-center gap-2.5 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/20 text-sky-400">
              <Briefcase className="h-4 w-4" />
            </span>
            <h3 className="text-lg font-bold">Pengalaman Kerja</h3>
          </div>

          <div className="space-y-3" onMouseLeave={() => setHoveredExpId(null)}>
            {profile.experience?.map((exp, i) => {
              const isHovered = hoveredExpId === exp.id;
              const isOtherHovered = hoveredExpId !== null && !isHovered;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.3, delay: 0.1 + i * 0.08 }}
                  onMouseEnter={() => setHoveredExpId(exp.id)}
                  className={`group relative rounded-2xl border p-4 transition-all duration-300 cursor-default ${
                    isHovered
                      ? "border-sky-400 bg-sky-950/60 translate-x-1 shadow-lg shadow-sky-500/10 opacity-100"
                      : isOtherHovered
                      ? "border-transparent bg-slate-900/40 opacity-40 scale-[0.98]"
                      : "border-slate-800 bg-[#0F1A3B]/60 opacity-100"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-semibold text-white group-hover:text-sky-300 transition-colors">{exp.role}</h4>
                    <span className="shrink-0 rounded-full bg-sky-950 px-2.5 py-0.5 text-[11px] font-medium text-sky-300 border border-sky-500/30">{exp.period}</span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-slate-400">{exp.company}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">{exp.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          variants={scrollVariants}
          initial="hiddenRight"
          whileInView="visibleRight"
          viewport={viewportOnce}
          custom={0.2}
          className="rounded-3xl border border-sky-500/20 bg-[#0B132B]/80 p-6 shadow-md backdrop-blur-md"
        >
          <div className="mb-5 flex items-center gap-2.5 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/20 text-sky-400">
              <GraduationCap className="h-4 w-4" />
            </span>
            <h3 className="text-lg font-bold">Pendidikan</h3>
          </div>

          <div className="space-y-3" onMouseLeave={() => setHoveredEduId(null)}>
            {profile.education?.map((edu, i) => {
              const isHovered = hoveredEduId === edu.id;
              const isOtherHovered = hoveredEduId !== null && !isHovered;
              return (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.3, delay: 0.1 + i * 0.08 }}
                  onMouseEnter={() => setHoveredEduId(edu.id)}
                  className={`group relative rounded-2xl border p-4 transition-all duration-300 cursor-default ${
                    isHovered
                      ? "border-sky-400 bg-sky-950/60 translate-x-1 shadow-lg shadow-sky-500/10 opacity-100"
                      : isOtherHovered
                      ? "border-transparent bg-slate-900/40 opacity-40 scale-[0.98]"
                      : "border-slate-800 bg-[#0F1A3B]/60 opacity-100"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-semibold text-white group-hover:text-sky-300 transition-colors">{edu.degree}</h4>
                    <span className="shrink-0 rounded-full bg-sky-950 px-2.5 py-0.5 text-[11px] font-medium text-sky-300 border border-sky-500/30">{edu.period}</span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-slate-400">{edu.institution}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">{edu.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
