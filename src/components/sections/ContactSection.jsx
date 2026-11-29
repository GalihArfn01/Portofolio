import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Send, CheckCircle2, AlertCircle, Mail, GitBranch, Share2, Camera, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import { scrollVariants, viewportOnce } from "../../hooks/useScrollAnimation";

// The Martian Dust — palet khusus halaman Kontak
const CARD = "rounded-3xl border border-[#CC5500]/70 bg-[#2C2525]/60 shadow-2xl shadow-black/50 backdrop-blur-xl";
const FIELD = "w-full rounded-xl border border-[#CC5500]/30 bg-[#140F0F]/70 px-4 py-2.5 text-xs text-[#F8F9FA] outline-none transition-colors placeholder:text-[#DDE6ED]/40 focus:border-[#E2725B] focus:ring-2 focus:ring-[#E2725B]/25";
const LABEL = "block text-xs font-semibold text-[#DDE6ED] mb-1";
const LINK_ROW = "flex items-center justify-between rounded-xl border border-[#CC5500]/25 bg-[#140F0F]/50 p-3 text-xs font-medium text-[#A7E6FF] transition-colors hover:border-[#A7E6FF]/60 hover:bg-[#2C2525]/70 hover:text-[#F8F9FA]";

export default function ContactSection() {
  const { profile } = usePortfolio();
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [feedbackMsg, setFeedbackMsg] = useState("");

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const orbY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const orbOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.4, 0.4, 0]);

  const handleChange = (e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    const accessKey = import.meta.env.VITE_CONTACT_FORM_KEY;

    if (accessKey && accessKey !== "your_web3forms_or_formspree_key_here") {
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ access_key: accessKey, ...formData }),
        });
        const result = await response.json();
        if (result.success) {
          setStatus("success");
          setFeedbackMsg("Pesan berhasil terkirim! Terima kasih telah menghubungi.");
          setFormData({ name: "", email: "", subject: "", message: "" });
        } else {
          setStatus("error");
          setFeedbackMsg("Gagal mengirim pesan: " + (result.message || "Silakan coba lagi."));
        }
      } catch {
        setStatus("error");
        setFeedbackMsg("Terjadi kendala jaringan saat pengiriman pesan.");
      }
    } else {
      setTimeout(() => {
        setStatus("success");
        setFeedbackMsg("Mode Simulasi: Pesan Anda berhasil dikirim (kunci API masih dalam placeholder env).");
        setFormData({ name: "", email: "", subject: "", message: "" });
      }, 900);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="relative z-10 mx-auto max-w-4xl px-4 py-20">
      {/* Parallax warm nebula decoration */}
      <motion.div
        style={{ y: orbY, opacity: orbOpacity }}
        className="pointer-events-none absolute -right-32 top-10 h-[500px] w-[500px] rounded-full bg-gradient-radial from-[#E2725B]/15 via-[#CC5500]/10 to-transparent blur-3xl"
      />

      {/* Section Header */}
      <motion.div
        variants={scrollVariants}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative z-10 mb-12 text-center"
      >
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#CC5500]/50 bg-[#2C2525]/60 px-3.5 py-1 text-xs font-semibold text-[#A7E6FF] mb-2">
          <Mail className="h-3.5 w-3.5 text-[#A7E6FF]" />
          <span>Get in Touch</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight text-[#F8F9FA] sm:text-4xl">
          Kontak &amp; Kolaborasi
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#DDE6ED]">
          Tertarik bekerja sama atau ingin berdiskusi mengenai proyek web? Kirimkan pesan langsung melalui formulir di bawah ini.
        </p>
      </motion.div>

      <div className="grid gap-10 md:grid-cols-12 items-start">
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, filter: "blur(8px)", x: -24 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", x: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={`relative z-10 md:col-span-8 p-7 sm:p-8 ${CARD}`}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={LABEL}>Nama Anda *</label>
                <input
                  type="text" name="name" required value={formData.name} onChange={handleChange}
                  placeholder="e.g. John Doe"
                  className={FIELD}
                />
              </div>
              <div>
                <label className={LABEL}>Alamat Email *</label>
                <input
                  type="email" name="email" required value={formData.email} onChange={handleChange}
                  placeholder="name@company.com"
                  className={FIELD}
                />
              </div>
            </div>
            <div>
              <label className={LABEL}>Subjek Pesan *</label>
              <input
                type="text" name="subject" required value={formData.subject} onChange={handleChange}
                placeholder="Penawaran Proyek / Diskusi Teknis"
                className={FIELD}
              />
            </div>
            <div>
              <label className={LABEL}>Isi Pesan *</label>
              <textarea
                name="message" required rows={4} value={formData.message} onChange={handleChange}
                placeholder="Tuliskan detail kebutuhan atau pertanyaan Anda di sini..."
                className={FIELD}
              />
            </div>

            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2 rounded-xl border border-[#A7E6FF]/40 bg-[#A7E6FF]/10 p-3 text-xs font-medium text-[#A7E6FF]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{feedbackMsg}</span>
              </motion.div>
            )}

            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2 rounded-xl border border-[#E2725B]/50 bg-[#E2725B]/15 p-3 text-xs font-medium text-[#F8F9FA]"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-[#E2725B]" />
                <span>{feedbackMsg}</span>
              </motion.div>
            )}

            <motion.button
              type="submit"
              disabled={status === "sending"}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E2725B] py-3 text-xs font-semibold text-[#140A07] shadow-md shadow-[#E2725B]/30 transition-all hover:bg-[#F08A73] disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              <span>{status === "sending" ? "Mengirim Pesan..." : "Kirim Pesan Sekarang"}</span>
            </motion.button>
          </form>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, filter: "blur(8px)", x: 24 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", x: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 md:col-span-4 space-y-3"
        >
          <div className={`p-6 ${CARD}`}>
            <h4 className="mb-3 text-sm font-bold text-[#F8F9FA]">Tautan Profesional</h4>

            {profile.location && (
              <div className="mb-3 flex items-center gap-2 rounded-xl border border-[#CC5500]/25 bg-[#140F0F]/50 p-3 text-xs font-medium text-[#DDE6ED]">
                <MapPin className="h-4 w-4 shrink-0 text-[#A7E6FF]" />
                <span>{profile.location}</span>
              </div>
            )}

            <div className="space-y-2">
              {[
                { label: "GitHub Profile", href: profile.socialLinks?.github, icon: GitBranch },
                { label: "LinkedIn Connect", href: profile.socialLinks?.linkedin, icon: Share2 },
                { label: "Instagram", href: profile.socialLinks?.instagram, icon: Camera },
                { label: "Kirim Email Langsung", href: profile.socialLinks?.email ? `mailto:${profile.socialLinks.email}` : "", icon: Mail },
                { label: "Telepon", href: profile.phone ? `tel:${profile.phone.replace(/[^\d+]/g, "")}` : "", icon: Phone },
              ].filter((link) => link.href).map((link, i) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={link.label}
                    href={link.href || "#"}
                    target={link.href && !link.href.startsWith("mailto") ? "_blank" : undefined}
                    rel="noreferrer"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                    whileHover={{ x: 3 }}
                    className={LINK_ROW}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-[#A7E6FF]" />
                      <span>{link.label}</span>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A7E6FF]/70" />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={viewportOnce}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-20 border-t border-[#CC5500]/30 pt-8 text-center text-xs text-[#DDE6ED]/70"
      >
        <p>© {new Date().getFullYear()} {profile.name} • Built with React, Vite, Tailwind CSS &amp; Framer Motion (Cosmic Edition)</p>
      </motion.footer>
    </section>
  );
}
