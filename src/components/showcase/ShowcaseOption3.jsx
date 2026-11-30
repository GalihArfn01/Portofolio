import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";

function OverlapRow({ item, index, selected, onSelect }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [26, -6, -24]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.99]);
  const rotate = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [index % 2 === 0 ? -1.4 : 1.4, 0, index % 2 === 0 ? 0.8 : -0.8]
  );

  return (
    <motion.div
      ref={ref}
      onClick={() => onSelect(item.id)}
      style={{
        y,
        scale,
        rotate,
        top: `${84 + index * 7}px`,
        zIndex: index + 2,
        marginTop: index > 0 ? -14 : 0,
      }}
      className={`group sticky flex cursor-pointer items-center justify-between rounded-2xl p-4 backdrop-blur-md transition-colors duration-200 ${
        selected
          ? "bg-[#0F1D4A]/95 border border-sky-400/60 shadow-[0_18px_35px_rgba(2,6,23,0.65)]"
          : "bg-[#0B132B]/85 hover:bg-[#0B132B]/95 border border-slate-700/80 shadow-lg shadow-black/40"
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs font-semibold text-slate-500">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <h4 className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
            {item.title}
          </h4>
          <span className="text-xs text-slate-400">
            {item.itemType === "project" ? item.category : `${item.issuer} • ${item.issueDate}`}
          </span>
        </div>
      </div>
      <ArrowUpRight
        className={`h-4 w-4 transition-transform ${
          selected ? "text-sky-400 translate-x-0.5" : "text-slate-600"
        }`}
      />
    </motion.div>
  );
}

export default function ShowcaseOption3({ previewY }) {
  const { projects, certificates, setActivePreviewItem } = usePortfolio();

  const projectItems = projects.map((p) => ({ ...p, itemType: "project" }));
  const certificateItems = certificates.map((c) => ({ ...c, itemType: "certificate" }));
  const allItems = [...projectItems, ...certificateItems];

  const [selectedId, setSelectedId] = useState(null);
  const selectedItem = allItems.find((i) => i.id === selectedId) || projectItems[0] || certificateItems[0];

  return (
    <div className="grid gap-8 lg:grid-cols-12 items-start">
      {/* Editorial Index Lists — baris saling menimpa saat scroll */}
      <div className="relative lg:col-span-7">
        {projectItems.length > 0 && (
          <div className="space-y-0">
            <h3 className="relative z-40 px-1 pb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
              Projects
            </h3>
            {projectItems.map((item, index) => (
              <OverlapRow
                key={item.id}
                item={item}
                index={index}
                selected={selectedItem?.id === item.id}
                onSelect={setSelectedId}
              />
            ))}
          </div>
        )}

        {certificateItems.length > 0 && (
          <div className="space-y-0 pt-6">
            <h3 className="relative z-40 px-1 pb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
              Certificates
            </h3>
            {certificateItems.map((item, index) => (
              <OverlapRow
                key={item.id}
                item={item}
                index={projectItems.length + index}
                selected={selectedItem?.id === item.id}
                onSelect={setSelectedId}
              />
            ))}
          </div>
        )}
      </div>

      {/* Floating sticky preview ikut bergeser lebih lambat dari deretan kartu */}
      <div className="relative z-30 lg:col-span-5 lg:sticky lg:top-24">
        <motion.div
          key={selectedItem?.id}
          style={previewY ? { y: previewY } : undefined}
          initial={{ opacity: 0, x: 14, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="rounded-3xl border border-sky-500/30 bg-[#0B132B]/90 p-7 shadow-2xl shadow-black/60 backdrop-blur-md"
        >
          <span className="rounded-full bg-sky-950 border border-sky-400/40 px-3 py-1 text-[11px] font-bold text-sky-300 uppercase">
            {selectedItem?.itemType === "project" ? selectedItem.category : "Sertifikasi Kompetensi"}
          </span>

          <h3 className="mt-4 text-xl font-black text-white">{selectedItem?.title}</h3>

          <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{selectedItem?.summary}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {(selectedItem?.techStack || selectedItem?.skills || []).map((t) => (
              <span
                key={t}
                className="rounded-lg border border-sky-500/20 bg-sky-950/60 px-2 py-0.5 text-[11px] font-medium text-sky-300"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4">
            <button
              onClick={() => setActivePreviewItem(selectedItem)}
              className="rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 shadow-md hover:bg-sky-400"
            >
              Buka Detail
            </button>

            <span className="text-xs text-slate-400">
              {selectedItem?.itemType === "project" ? "Interactive Project" : "Verified"}
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
