import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";

export default function ShowcaseOption3() {
  const { projects, certificates, setActivePreviewItem } = usePortfolio();

  const projectItems = projects.map((p) => ({ ...p, itemType: "project" }));
  const certificateItems = certificates.map((c) => ({ ...c, itemType: "certificate" }));
  const allItems = [...projectItems, ...certificateItems];

  const [selectedId, setSelectedId] = useState(null);
  const selectedItem = allItems.find((i) => i.id === selectedId) || projectItems[0] || certificateItems[0];

  const handleSelect = (id) => setSelectedId(id);

  const renderRow = (item, index) => (
    <div
      key={item.id}
      onClick={() => handleSelect(item.id)}
      className={`group flex cursor-pointer items-center justify-between rounded-2xl p-4 transition-all duration-200 ${
        selectedItem && selectedItem.id === item.id
          ? "bg-[#0F1D4A]/90 border border-sky-400/60 shadow-[0_0_15px_rgba(56,189,248,0.2)]"
          : "bg-[#0B132B]/60 hover:bg-[#0B132B]/90 border border-slate-800"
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
      <ArrowUpRight className={`h-4 w-4 transition-transform ${selectedItem && selectedItem.id === item.id ? "text-sky-400 translate-x-0.5" : "text-slate-600"}`} />
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-12 items-start">
      {/* Editorial Index Lists (Left Column) — Projects & Certificates kept separate */}
      <div className="lg:col-span-7 space-y-6">
        {projectItems.length > 0 && (
          <div className="space-y-2">
            <h3 className="px-1 text-xs font-bold uppercase tracking-wider text-slate-400">Projects</h3>
            {projectItems.map((item, index) => renderRow(item, index))}
          </div>
        )}

        {certificateItems.length > 0 && (
          <div className="space-y-2">
            <h3 className="px-1 text-xs font-bold uppercase tracking-wider text-slate-400">Certificates</h3>
            {certificateItems.map((item, index) => renderRow(item, index))}
          </div>
        )}
      </div>

      {/* Floating Sticky Side Preview Card (Right Column) */}
      <div className="lg:col-span-5 sticky top-24">
        {selectedItem && (
          <motion.div
            key={selectedItem.id}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className="rounded-3xl border border-sky-500/30 bg-[#0B132B]/90 p-7 shadow-2xl backdrop-blur-md"
          >
            <span className="rounded-full bg-sky-950 border border-sky-400/40 px-3 py-1 text-[11px] font-bold text-sky-300 uppercase">
              {selectedItem.itemType === "project" ? selectedItem.category : "Certificate Kredensial"}
            </span>

            <h3 className="mt-4 text-xl font-black text-white">
              {selectedItem.title}
            </h3>

            <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
              {selectedItem.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {(selectedItem.techStack || selectedItem.skills || []).map((t) => (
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
                {selectedItem.itemType === "project" ? "Interactive Project" : "Verified"}
              </span>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
