import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ArrowDown, ArrowUpRight, Code } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";

export default function HeroSection() {
  const { profile, theme } = usePortfolio();
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const photoScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.9]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const photoYSpring = useSpring(photoY, { damping: 30, stiffness: 200 });
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative z-10 flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-10 pb-16 text-center"
    >
      {/* Parallax cosmic ambient ring */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -100]) }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[560px] w-[560px] rounded-full bg-gradient-radial from-sky-500/15 via-indigo-500/10 to-transparent blur-3xl" />
      </motion.div>

      {/* Tipografi utama: PORTOFOLIO → nama, dengan foto cutout menimpa bagian tengah */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 w-full max-w-6xl"
      >
        <div className="relative mt-[8vh]">
          <motion.h1
            initial={{ opacity: 0, y: -24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display whitespace-nowrap text-[clamp(2.4rem,10vw,8.5rem)] font-black uppercase leading-[0.9] tracking-[0.01em] text-white drop-shadow-[0_6px_28px_rgba(2,6,23,0.85)]"
          >
            PORTOFOLIO
          </motion.h1>

          {/* Outline transparan di atas foto: huruf yang tertutup tetap terlihat */}
          <motion.h1
            aria-hidden="true"
            initial={{ opacity: 0, y: -24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ WebkitTextStroke: "1.5px rgba(224, 242, 254, 0.85)" }}
            className="font-display pointer-events-none absolute inset-0 z-30 whitespace-nowrap text-[clamp(2.4rem,10vw,8.5rem)] font-black uppercase leading-[0.9] tracking-[0.01em] text-transparent"
          >
            PORTOFOLIO
          </motion.h1>
        </div>

        <motion.img
          src="./images/foto-non-formal.png"
          alt={profile.name}
          draggable="false"
          initial={{ opacity: 0, y: 40, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.02 }}
          style={{ x: "-50%", scale: photoScale, y: photoYSpring }}
          className="absolute left-1/2 top-[16vh] z-20 h-[56vh] max-h-[680px] w-auto max-w-full object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.75)]"
          onError={(e) => {
            e.currentTarget.src = "./foto.jpeg";
          }}
        />

        {/* Ruang untuk foto cutout yang menimpa sebagian judul */}
        <div aria-hidden="true" className="h-[56vh]" />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="font-casual mt-4 text-[clamp(0.7rem,2vw,1.15rem)] font-medium uppercase tracking-[0.38em] text-sky-300"
        >
          {profile.name}
        </motion.p>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.45 }}
        className="relative z-30 mt-4 flex flex-wrap items-center justify-center gap-3.5"
      >
        <a
          href="#showcase"
          style={{ backgroundColor: theme.primaryAccent || "#38BDF8" }}
          className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-casual text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 transition-all hover:brightness-110 hover:-translate-y-0.5"
        >
          <Code className="h-4 w-4" />
          <span>lihat portofolio</span>
        </a>

        <a
          href={profile.cvGoogleDriveUrl || "#"}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-sky-500/30 bg-[#0B132B]/80 px-5 py-3 font-casual text-sm font-semibold text-slate-200 shadow-sm transition-all hover:bg-sky-900/40 hover:border-sky-400 hover:text-white hover:-translate-y-0.5"
        >
          <span>lihat cv (google drive)</span>
          <ArrowUpRight className="h-4 w-4 text-sky-400" />
        </a>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        style={{ opacity: scrollOpacity }}
        className="relative z-30 mt-10 flex flex-col items-center gap-1.5 text-slate-400"
      >
        <span className="font-hand text-lg lowercase">scroll buat lanjut, yuk ↓</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4 text-sky-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
