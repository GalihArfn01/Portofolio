import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";

const NAV_SECTIONS = ["about", "showcase", "gallery", "contact"];

export default function Navbar() {
  const { profile } = usePortfolio();
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const onScroll = () => {
      const trigger = window.scrollY + window.innerHeight * 0.35;
      let current = NAV_SECTIONS[0];
      for (const id of NAV_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= trigger) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-4 z-40 mx-auto max-w-5xl px-4"
    >
      <div className="flex items-center justify-between rounded-2xl border border-sky-500/20 bg-[#0B132B]/80 px-6 py-3.5 shadow-lg shadow-sky-950/40 backdrop-blur-md">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500/20 text-sky-400 transition-transform duration-300 group-hover:scale-105 group-hover:shadow-[0_0_12px_rgba(56,189,248,0.5)]">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="font-semibold tracking-tight text-white group-hover:text-sky-300 transition-colors">
            Galih<span className="text-sky-400">.Arfn</span>
          </span>
        </a>

        {/* Smooth navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
          <a
            href="#about"
            className={`transition-colors ${activeSection === "about" ? "text-sky-400" : "hover:text-sky-400"}`}
          >
            About
          </a>
          <a
            href="#showcase"
            className={`transition-colors ${activeSection === "showcase" ? "text-sky-400" : "hover:text-sky-400"}`}
          >
            Showcase
          </a>
          <a
            href="#gallery"
            className={`transition-colors ${activeSection === "gallery" ? "text-sky-400" : "hover:text-sky-400"}`}
          >
            Galeri
          </a>
          <a
            href="#contact"
            className={`transition-colors ${activeSection === "contact" ? "text-sky-400" : "hover:text-sky-400"}`}
          >
            Kontak
          </a>
        </nav>

        {/* Actions: View CV only (Edit Mode dibuka via URL #/edit) */}
        <div className="flex items-center gap-2.5">
          <a
            href={profile.cvGoogleDriveUrl || "#"}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-sky-400/30 bg-sky-950/60 px-3.5 py-1.5 text-xs font-semibold text-sky-300 transition-all hover:bg-sky-900/60 hover:text-sky-200 hover:border-sky-400/60"
          >
            <span>View CV</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </motion.header>
  );
}
