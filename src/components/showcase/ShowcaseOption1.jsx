import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, GitBranch, Award, Layers, ArrowUpRight } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import { viewportOnce } from "../../hooks/useScrollAnimation";

export default function ShowcaseOption1() {
  const { projects, certificates, setActivePreviewItem } = usePortfolio();
  const [activeTab, setActiveTab] = useState("all");
  const [hoveredItemId, setHoveredItemId] = useState(null);

  const combinedItems = [
    ...projects.map((p) => ({ ...p, itemType: "project" })),
    ...certificates.map((c) => ({ ...c, itemType: "certificate" })),
  ];

  const filteredItems = combinedItems.filter((item) => {
    if (activeTab === "all") return true;
    if (activeTab === "projects") return item.itemType === "project";
    if (activeTab === "certificates") return item.itemType === "certificate";
    return true;
  });

  return (
    <div className="w-full">
      {/* Tab bar */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10 flex justify-center"
      >
        <div className="inline-flex rounded-2xl border border-sky-500/25 bg-[#0B132B]/80 p-1.5 shadow-lg shadow-black/40 backdrop-blur-md">
          {[
            { id: "all", label: "Semua Koleksi", count: combinedItems.length },
            { id: "projects", label: "Projects", count: projects.length },
            { id: "certificates", label: "Certificates", count: certificates.length },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
                  isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabPill"
                    className="absolute inset-0 rounded-xl bg-sky-500/30 border border-sky-400/40 shadow-sm"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span>{tab.label}</span>
                  <span className={`rounded-full px-1.5 text-[10px] ${isActive ? "bg-sky-400 text-slate-950 font-bold" : "bg-slate-800 text-slate-400"}`}>
                    {tab.count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Grid of Cards */}
      <motion.div
        layout
        className="grid gap-6 md:grid-cols-2"
        onMouseLeave={() => setHoveredItemId(null)}
      >
        <AnimatePresence>
          {filteredItems.map((item, index) => (
            <CardItem
              key={item.id}
              item={item}
              index={index}
              isHovered={hoveredItemId === item.id}
              isAnyHovered={hoveredItemId !== null}
              onHover={() => setHoveredItemId(item.id)}
              onPreview={() => setActivePreviewItem(item)}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function CardItem({ item, index, isHovered, isAnyHovered, onHover, onPreview }) {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setRotateX(((y - rect.height / 2) / (rect.height / 2)) * -6);
    setRotateY(((x - rect.width / 2) / (rect.width / 2)) * 6);
  };

  const isDimmed = isAnyHovered && !isHovered;
  const isProject = item.itemType === "project";

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: isDimmed ? 0.35 : 1, y: 0, scale: isDimmed ? 0.98 : 1 }}
      viewport={viewportOnce}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={onHover}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { setRotateX(0); setRotateY(0); }}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: "transform 0.15s ease-out, opacity 0.3s, scale 0.3s",
      }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-[#0B132B]/85 p-7 shadow-lg backdrop-blur-md transition-all duration-300 ${
        isHovered
          ? "border-sky-400/80 shadow-[0_0_25px_rgba(56,189,248,0.2)] ring-1 ring-sky-400/40"
          : "border-sky-500/20 hover:border-sky-500/40"
      }`}
    >
      {/* Glow shimmer on hover */}
      <div className={`pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-r from-sky-500/15 via-indigo-500/10 to-transparent transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`} />

      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {isProject ? (
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-sky-500/20 text-sky-400">
                <Layers className="h-3.5 w-3.5" />
              </span>
            ) : (
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                <Award className="h-3.5 w-3.5" />
              </span>
            )}
            <span className="text-xs font-semibold tracking-wide text-sky-300 uppercase">
              {isProject ? item.category : `Sertifikasi • ${item.issueDate}`}
            </span>
          </div>

          <button onClick={onPreview} className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-sky-950 hover:text-sky-300">
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <h3 className="mt-3.5 text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
          {item.title}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.summary}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {(item.techStack || item.skills || []).map((tech) => (
            <span key={tech} className="rounded-lg border border-sky-500/20 bg-sky-950/50 px-2 py-0.5 text-[11px] font-medium text-sky-300">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
        {isProject ? (
          <div className="flex items-center gap-2">
            <a
              href={item.githubUrl || "#"}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => {
                if (item.isPlaceholder) {
                  e.preventDefault();
                  alert("Placeholder: Repository ini sedang dalam persiapan.");
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-500/30 bg-[#0F1A3B]/80 px-3 py-1.5 text-xs font-medium text-slate-200 shadow-sm transition-colors hover:border-sky-400 hover:text-white"
            >
              <GitBranch className="h-3.5 w-3.5 text-sky-400" />
              <span>{item.isPlaceholder ? "GitHub (Placeholder)" : "Repository"}</span>
            </a>
            {item.demoUrl && (
              <a
                href={item.demoUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => { if (item.demoUrl === "#") { e.preventDefault(); alert("Demo link dalam persiapan."); }}}
                className="inline-flex items-center gap-1 rounded-xl bg-sky-950/60 border border-sky-500/25 px-3 py-1.5 text-xs font-medium text-sky-300 transition-colors hover:bg-sky-900/60"
              >
                <ExternalLink className="h-3.5 w-3.5" /><span>Demo</span>
              </a>
            )}
          </div>
        ) : (
          <a
            href={item.verifyUrl || "#"}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => {
              if (!item.verifyUrl || item.verifyUrl.includes("example.com")) {
                e.preventDefault();
                alert(`Pratinjau Kredensial: ${item.credentialId} (${item.issuer})`);
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-950/50 px-3 py-1.5 text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-900/50"
          >
            <Award className="h-3.5 w-3.5 text-emerald-400" />
            <span>Verifikasi Sertifikat</span>
          </a>
        )}
        <button onClick={onPreview} className="text-xs font-medium text-sky-400 hover:text-sky-200 transition-colors">
          Lihat Detail →
        </button>
      </div>
    </motion.div>
  );
}
