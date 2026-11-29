import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/** Intro loading ala space — berjalan ~5 detik sekali per session. */
export default function SpaceLoadingScreen() {
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem("galih_space_intro_seen") !== "1";
    } catch {
      return true;
    }
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const tick = setInterval(() => setProgress((p) => Math.min(100, p + 1)), 50);
    const done = setTimeout(() => {
      try { sessionStorage.setItem("galih_space_intro_seen", "1"); } catch { /* ignore */ }
      setVisible(false);
    }, 5000);
    return () => {
      clearInterval(tick);
      clearTimeout(done);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="space-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#030712]"
        >
          {/* Starfield */}
          <div className="pointer-events-none absolute inset-0 opacity-80">
            {Array.from({ length: 70 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  left: `${(i * 37) % 100}%`,
                  top: `${(i * 61) % 100}%`,
                  width: i % 5 === 0 ? 2 : 1,
                  height: i % 5 === 0 ? 2 : 1,
                }}
                animate={{ opacity: [0.15, 0.9, 0.15] }}
                transition={{ duration: 1.4 + (i % 6), repeat: Infinity, delay: (i % 9) * 0.2 }}
              />
            ))}
          </div>

          {/* Orbit + planet */}
          <div className="relative flex h-56 w-56 items-center justify-center">
            <motion.div
              className="absolute h-56 w-56 rounded-full border border-sky-400/30"
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            >
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-sky-300 shadow-[0_0_12px_#7DD3FC]" />
            </motion.div>
            <motion.div
              className="absolute h-40 w-40 rounded-full border border-dashed border-sky-500/25"
              animate={{ rotate: -360 }}
              transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="h-24 w-24 rounded-full bg-gradient-to-br from-sky-400 via-blue-700 to-[#0b132b] shadow-[0_0_50px_rgba(56,189,248,0.45)]"
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display mt-10 text-lg tracking-[0.35em] text-white sm:text-2xl"
          >
            PORTOFOLIO
          </motion.h2>
          <p className="font-casual mt-2 text-xs uppercase tracking-[0.3em] text-sky-300">
            Loading ... {progress}%
          </p>

          <div className="mt-8 h-1 w-56 overflow-hidden rounded-full bg-slate-800 sm:w-72">
            <div
              className="h-full rounded-full bg-sky-400 shadow-[0_0_12px_#38BDF8]"
              style={{ width: `${progress}%` }}
            />
          </div>

          <button
            onClick={() => {
              try { sessionStorage.setItem("galih_space_intro_seen", "1"); } catch { /* ignore */ }
              setVisible(false);
            }}
            className="font-casual mt-6 text-[11px] uppercase tracking-[0.2em] text-slate-500 transition-colors hover:text-sky-300"
          >
            skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
