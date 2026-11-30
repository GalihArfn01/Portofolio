import React from "react";
import { motion, useScroll, useTransform } from "motion/react";

/**
 * Cakrawala planet reusable: gambar PNG transparan memenuhi lebar layar,
 * melengkung di atas seperti ∩ di posisi footer/bawah section.
 */
function PlanetLandscape({ src, fadeFrom, dustColor, backgroundY }) {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rise = useTransform(scrollYProgress, [0, 0.7], [80, 0]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-1/2 z-0 h-[55vh] min-h-[340px] w-screen -translate-x-1/2 overflow-hidden"
    >
      <motion.div style={{ y: backgroundY || rise }} className="absolute inset-0">
        <div className={`absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t ${fadeFrom} to-transparent`} />

        <img
          src={src}
          alt=""
          draggable="false"
          onError={(e) => { e.currentTarget.style.display = "none"; }}
          className="absolute bottom-[-34%] left-0 w-full max-w-none origin-center rotate-180 opacity-95 drop-shadow-[0_-20px_60px_rgba(0,0,0,0.3)]"
        />

        <div className={`absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t ${fadeFrom} to-transparent`} />

        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.span
            key={i}
            className="absolute rounded-full blur-[2px]"
            style={{
              left: `${12 + i * 15}%`,
              bottom: `${70 + (i % 3) * 22}px`,
              width: 4 + (i % 3) * 2,
              height: 4 + (i % 3) * 2,
              backgroundColor: dustColor,
            }}
            animate={{ x: [0, 26, -8, 0], y: [0, -14, 6, 0], opacity: [0.15, 0.5, 0.2] }}
            transition={{ duration: 8 + i, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </motion.div>
    </div>
  );
}

/** Bumi — dipakai di section Showcase, memakai foto lanskap bumi.jpeg. */
export function EarthHorizon({ backgroundY }) {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rise = useTransform(scrollYProgress, [0, 0.7], [70, 0]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-1/2 z-0 h-[75vh] min-h-[420px] w-screen -translate-x-1/2 overflow-hidden"
    >
      <motion.div style={{ y: backgroundY || rise }} className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('./images/bumi.jpeg')" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#04121f] to-transparent" />
      </motion.div>
    </div>
  );
}

/** Bulan — dipakai di section Galeri. */
export function MoonHorizon({ backgroundY }) {
  return <PlanetLandscape src="./images/bulan.png" fadeFrom="from-[#0f172a]" dustColor="rgba(226,232,240,0.35)" backgroundY={backgroundY} />;
}

/** Mars — dipakai di section Kontak (footer). */
export function MarsHorizon() {
  return <PlanetLandscape src="./images/mars.png" fadeFrom="from-[#1a090d]" dustColor="rgba(253,186,116,0.45)" />;
}
