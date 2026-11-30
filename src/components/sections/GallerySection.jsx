import React, { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Image as ImageIcon, ZoomIn, Plus, ArrowRight } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import { viewportOnce } from "../../hooks/useScrollAnimation";

// The Lunar Regolith — palet khusus halaman Galeri
const CARD = "group relative h-64 shrink-0 snap-center overflow-hidden rounded-3xl border border-[#6c757d] bg-[#212529]/70 shadow-lg backdrop-blur-xl transition-all duration-300 hover:border-[#79F1F8] hover:shadow-[0_0_24px_rgba(121,241,248,0.18)]";

export default function GallerySection() {
  const { gallery, setActiveLightboxImage, setIsEditDrawerOpen } = usePortfolio();
  const scrollRef = useRef(null);

  // Saat kursor di dalam area galeri, scroll mouse dipetakan ke sumbu horizontal.
  // Di luar area, event dilepas sehingga scroll halaman tetap vertikal normal.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let target = el.scrollLeft;
    let raf = 0;

    const animate = () => {
      const diff = target - el.scrollLeft;
      if (Math.abs(diff) < 0.5) {
        el.scrollLeft = target;
        raf = 0;
        return;
      }
      el.scrollLeft += diff * 0.22;
      raf = requestAnimationFrame(animate);
    };

    const onWheel = (e) => {
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (delta === 0) return;
      e.preventDefault();

      const max = el.scrollWidth - el.clientWidth;
      target = Math.max(0, Math.min(max, target + delta));
      if (!raf) raf = requestAnimationFrame(animate);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="gallery" className="relative z-10 mx-auto min-h-[75vh] max-w-5xl px-4 py-20">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mb-10 text-center"
      >
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#6c757d] bg-[#212529]/70 px-3.5 py-1 text-xs font-semibold text-[#79F1F8]">
          <ImageIcon className="h-3.5 w-3.5 text-[#79F1F8]" />
          <span>Snapshot &amp; Moments</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-4xl">Galeri Visual</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#adb5bd]">
          Dokumentasi aktivitas, eksplorasi teknologi, dan sudut workspace kerja harian.
        </p>
      </motion.div>

      {/* Photo strip — horizontal scroll via mouse wheel */}
      <div
        ref={scrollRef}
        className="gallery-scroll relative z-10 flex snap-x snap-proximity gap-5 overflow-x-auto pb-5"
      >
        {gallery.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.35, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setActiveLightboxImage(photo)}
            className={`${CARD} min-w-[280px] sm:min-w-[360px] lg:min-w-[440px]`}
          >
            <motion.img
              src={photo.imageUrl}
              alt={photo.title}
              className="h-full w-full object-cover"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              onError={(e) => { e.currentTarget.src = "./foto.jpeg"; }}
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileHover={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/95 via-black/50 to-transparent p-5"
            >
              <span className="flex items-center gap-1 text-[11px] font-medium text-[#79F1F8]">
                <ZoomIn className="h-3.5 w-3.5" />
                <span>Klik untuk perbesar</span>
              </span>
              <h4 className="mt-1 text-sm font-bold text-[#FFFFFF]">{photo.title}</h4>
              <p className="mt-0.5 text-xs text-[#adb5bd] line-clamp-2">{photo.caption}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={viewportOnce}
        transition={{ delay: 0.4, duration: 0.4 }}
        className="font-casual mt-1 flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#79F1F8]/70"
      >
        arahkan kursor ke galeri · scroll mouse untuk horizontal <ArrowRight className="h-3.5 w-3.5" />
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={viewportOnce}
        transition={{ delay: 0.4, duration: 0.4 }}
        className="relative z-10 mt-6 text-center"
      >
        <button
          onClick={() => setIsEditDrawerOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#79F1F8]/50 bg-[#212529]/70 px-4 py-2 text-xs font-semibold text-[#79F1F8] backdrop-blur-xl transition-colors hover:border-[#79F1F8] hover:bg-[#212529] hover:text-[#FFFFFF]"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Kelola Foto Galeri via Edit Mode</span>
        </button>
      </motion.div>
    </section>
  );
}
