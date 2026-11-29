import React from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

/**
 * Planet yang "menggantung" di kanan atas. Urutan siklus:
 * About = Bumi → Showcase = Bulan → Galeri = Mars → Kontak = tanpa planet (lanscape penuh).
 * Saat pindah section, planet sebelumnya di-zoom-in lalu memudar agar seolah menjadi lanscape.
 */
export default function HangingPlanet() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 24, restDelta: 0.001 });

  const earthOpacity = useTransform(smooth, [0, 0.1, 0.58, 0.64, 0.7], [0, 0.9, 0.9, 0.5, 0]);
  const earthScale = useTransform(smooth, [0, 0.58, 0.64, 0.7], [0.75, 1, 3.2, 6]);

  const moonOpacity = useTransform(smooth, [0.65, 0.72, 0.85, 0.9], [0, 0.9, 0.9, 0]);
  const moonScale = useTransform(smooth, [0.85, 0.9], [1, 5]);

  const marsOpacity = useTransform(smooth, [0.86, 0.9, 0.95, 0.97, 1], [0, 0.9, 0.9, 0.5, 0]);
  const marsScale = useTransform(smooth, [0.9, 0.95, 0.97, 1], [0.9, 1, 3, 6]);

  const items = [
    { src: "./images/bumi.png", opacity: earthOpacity, scale: earthScale },
    { src: "./images/bulan.png", opacity: moonOpacity, scale: moonScale },
    { src: "./images/mars.png", opacity: marsOpacity, scale: marsScale },
  ];

  return (
    <div className="pointer-events-none absolute top-[6%] right-[6%] sm:right-[10%] select-none">
      <div className="relative h-40 w-40 sm:h-56 sm:w-56 md:h-64 md:w-64">
        {items.map((item, i) => (
          <motion.img
            key={i}
            src={item.src}
            alt=""
            aria-hidden="true"
            draggable="false"
            style={{ opacity: item.opacity, scale: item.scale }}
            className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_0_35px_rgba(56,189,248,0.25)]"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
        ))}
      </div>
    </div>
  );
}
