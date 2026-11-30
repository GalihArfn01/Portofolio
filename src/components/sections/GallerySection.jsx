import React, { useEffect, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Image as ImageIcon, ZoomIn, ArrowRight } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import { MoonHorizon } from "./PlanetHorizons";

// The Lunar Regolith — palet khusus halaman Galeri
const CARD = "group relative h-72 shrink-0 snap-center overflow-hidden rounded-3xl border border-[#6c757d] bg-[#212529]/70 shadow-2xl shadow-black/60 backdrop-blur-xl transition-colors duration-300 hover:border-[#79F1F8] hover:shadow-[0_0_26px_rgba(121,241,248,0.22)]";

function GalleryCard({ photo, index, onOpen }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const cardY = useTransform(scrollYProgress, [0, 0.5, 1], [46, 0, -46]);
  const cardScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1, 0.97]);
  const cardRotate = useTransform(scrollYProgress, [0, 0.5, 1], [index % 2 ? 2.2 : -2.2, 0, index % 2 ? -1.2 : 1.2]);
  const imageX = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <motion.div
      ref={ref}
      style={{
        y: cardY,
        scale: cardScale,
        rotate: cardRotate,
        zIndex: index + 2,
        marginLeft: index > 0 ? -34 : 0,
      }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      onClick={() => onOpen(photo)}
      className={CARD}
    >
      <motion.img
        src={photo.imageUrl}
        alt={photo.title}
        style={{ x: imageX }}
        className="h-full w-full scale-110 object-cover"
        whileHover={{ scale: 1.16 }}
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
  );
}

export default function GallerySection() {
  const { gallery, setActiveLightboxImage } = usePortfolio();
  const scrollRef = useRef(null);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 24, restDelta: 0.001 });

  const backgroundY = useTransform(smooth, [0, 1], [-120, 120]);
  const titleY = useTransform(smooth, [0, 0.5, 1], [80, -20, -80]);
  const titleScale = useTransform(smooth, [0, 0.5, 1], [0.93, 1.05, 0.98]);
  const ghostY = useTransform(smooth, [0, 1], [60, -100]);
  const stripY = useTransform(smooth, [0, 1], [60, -60]);

  // Saat kursor di dalam area galeri, scroll mouse dipetakan ke sumbu horizontal.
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
    <section id="gallery" ref={sectionRef} className="relative isolate mx-auto min-h-[75vh] max-w-5xl px-4 py-20">
      <MoonHorizon backgroundY={backgroundY} />

      {/* Teks raksasa di belakang kartu ikut bergeser (parallax) */}
      <motion.span
        aria-hidden="true"
        style={{ y: ghostY }}
        className="pointer-events-none absolute left-1/2 top-28 z-0 -translate-x-1/2 whitespace-nowrap font-display text-[clamp(4rem,17vw,12rem)] font-black uppercase tracking-tighter text-white/[0.06]"
      >
        GALLERY
      </motion.span>

      {/* Section header */}
      <motion.div
        style={{ y: titleY, scale: titleScale }}
        className="relative z-20 mb-10 origin-left text-center"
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

      {/* Photo strip — kartu saling menimpa + parallax, scroll mouse horizontal */}
      <motion.div
        ref={scrollRef}
        style={{ y: stripY }}
        className="gallery-scroll relative z-10 flex snap-x snap-proximity gap-5 overflow-x-auto pb-10 pl-4 pr-8"
      >
        {gallery.map((photo, index) => (
          <GalleryCard
            key={photo.id}
            photo={photo}
            index={index}
            onOpen={setActiveLightboxImage}
          />
        ))}
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.4 }}
        className="font-casual relative z-20 mt-1 flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#79F1F8]/70"
      >
        arahkan kursor ke galeri · scroll mouse untuk horizontal <ArrowRight className="h-3.5 w-3.5" />
      </motion.p>
    </section>
  );
}
