import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, GitBranch, Award, Layers } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";

export default function QuickPreviewModal() {
  const { activePreviewItem, setActivePreviewItem } = usePortfolio();

  if (!activePreviewItem) return null;

  const isProject = activePreviewItem.itemType === "project";

  // Sertifikat dari Google Drive ditampilkan sebagai preview embed di dalam modal.
  const driveUrl = !isProject && activePreviewItem.verifyUrl && activePreviewItem.verifyUrl.includes("drive.google.com")
    ? activePreviewItem.verifyUrl
    : null;
  const drivePreviewUrl = driveUrl ? driveUrl.replace(/\/view(\?.*)?$/, "/preview") : null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActivePreviewItem(null)}
          className="fixed inset-0 bg-[#020617]/80 backdrop-blur-md"
        />

        {/* Modal Window: header tetap, hanya konten yang digulir */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.25 }}
          className="preview-modal-shell relative z-10 flex w-full max-w-xl flex-col rounded-3xl border border-sky-500/30 bg-[#0B132B] shadow-2xl text-slate-100"
        >
          <div className="flex shrink-0 items-center justify-between border-b border-slate-800 bg-[#0B132B] px-7 py-4">
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-400">
              {isProject ? <Layers className="h-4 w-4" /> : <Award className="h-4 w-4" />}
              <span>{isProject ? activePreviewItem.category : "Sertifikasi Kompetensi"}</span>
            </span>

            <button
              onClick={() => setActivePreviewItem(null)}
              className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="preview-modal-scroll min-h-0 flex-1 px-7 pt-5 pb-7">
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0B132B]">
              {drivePreviewUrl ? (
                <iframe
                  src={drivePreviewUrl}
                  title={`Pratinjau ${activePreviewItem.title}`}
                  allow="autoplay; fullscreen"
                  referrerPolicy="no-referrer"
                  className="h-[340px] w-full border-0 bg-white"
                />
              ) : (
                <img
                  src={isProject ? activePreviewItem.image || "./images/planet.png" : activePreviewItem.image || "./images/sun.png"}
                  alt={activePreviewItem.title}
                  className="h-56 w-full object-contain bg-[#070B18]"
                  onError={(e) => {
                    e.currentTarget.src = "./foto.jpeg";
                  }}
                />
              )}
            </div>

            <div className="mt-5">
              <h3 className="text-xl font-bold text-white">
                {activePreviewItem.title}
              </h3>

              {activePreviewItem.issuer && (
                <p className="mt-1 text-xs font-semibold text-emerald-400">
                  Penerbit: {activePreviewItem.issuer} ({activePreviewItem.issueDate})
                </p>
              )}

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {activePreviewItem.summary}
              </p>

              {activePreviewItem.highlights && (
                <div className="mt-4 rounded-2xl bg-sky-950/40 border border-sky-500/20 p-4">
                  <h4 className="text-xs font-bold text-sky-300 uppercase tracking-wider mb-2">
                    Highlight Utama:
                  </h4>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {activePreviewItem.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-sky-400 font-bold">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Badges */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {(activePreviewItem.techStack || activePreviewItem.skills || []).map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-sky-500/20 bg-sky-950/60 px-2.5 py-1 text-xs font-medium text-sky-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Footer action */}
              <div className="mt-7 flex items-center justify-end gap-3 border-t border-slate-800 pt-4">
                <button
                  onClick={() => setActivePreviewItem(null)}
                  className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800"
                >
                  Tutup
                </button>

                {isProject ? (
                  <a
                    href={activePreviewItem.githubUrl || "#"}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => {
                      if (activePreviewItem.isPlaceholder) {
                        e.preventDefault();
                        alert("Placeholder: Proyek ini belum dipindahkan ke repositori GitHub publik.");
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 shadow-md"
                  >
                    <GitBranch className="h-3.5 w-3.5" />
                    <span>Buka Repository</span>
                  </a>
                ) : (
                  <a
                    href={activePreviewItem.verifyUrl || "#"}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => {
                      if (!activePreviewItem.verifyUrl || activePreviewItem.verifyUrl.includes("example.com")) {
                        e.preventDefault();
                        alert(`Kredensial ID: ${activePreviewItem.credentialId}`);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 shadow-md"
                  >
                    <Award className="h-3.5 w-3.5" />
                    <span>{driveUrl ? "Buka Sertifikat" : "Verifikasi Kredensial"}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
