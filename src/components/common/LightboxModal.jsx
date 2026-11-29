import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";

export default function LightboxModal() {
  const { activeLightboxImage, setActiveLightboxImage } = usePortfolio();

  if (!activeLightboxImage) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Dark backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActiveLightboxImage(null)}
          className="fixed inset-0 bg-[#02040a]/90 backdrop-blur-md"
        />

        {/* Image content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 max-w-3xl overflow-hidden rounded-3xl border border-sky-500/30 bg-[#0B132B] shadow-2xl text-white"
        >
          <button
            onClick={() => setActiveLightboxImage(null)}
            className="absolute top-4 right-4 z-20 rounded-full bg-black/60 p-2 text-white hover:bg-black transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          <img
            src={activeLightboxImage.imageUrl}
            alt={activeLightboxImage.title}
            className="max-h-[75vh] w-full object-contain"
            onError={(e) => {
              e.currentTarget.src = "./foto.jpeg";
            }}
          />

          <div className="p-5 border-t border-slate-800">
            <h4 className="text-base font-bold text-white">{activeLightboxImage.title}</h4>
            <p className="mt-1 text-xs text-slate-300">
              {activeLightboxImage.caption}
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
