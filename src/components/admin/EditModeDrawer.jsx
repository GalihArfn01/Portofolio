import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Palette,
  User,
  Layers,
  Award,
  Image as ImageIcon,
  Download,
  RotateCcw,
  Plus,
  Trash2,
  Check,
  Save,
} from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";

export default function EditModeDrawer() {
  const {
    isEditDrawerOpen,
    setIsEditDrawerOpen,
    theme,
    setTheme,
    profile,
    setProfile,
    projects,
    setProjects,
    certificates,
    setCertificates,
    gallery,
    setGallery,
    exportFullConfig,
    resetToDefaults,
  } = usePortfolio();

  const [activeTab, setActiveTab] = useState("theme"); // 'theme' | 'profile' | 'projects' | 'certificates' | 'gallery' | 'export'
  const [saveBanner, setSaveBanner] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState(false);

  const EDIT_PASSWORD = import.meta.env.VITE_EDIT_PASSWORD || "admin";

  const triggerSaveNotification = () => {
    setSaveBanner(true);
    setTimeout(() => setSaveBanner(false), 2000);
  };

  // Edit Mode hanya bisa diakses via URL hash #/edit (dengan password)
  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#/edit") {
        setIsEditDrawerOpen(true);
        if (!isAuthorized) {
          setShowPasswordModal(true);
        }
      } else {
        setIsEditDrawerOpen(false);
        setShowPasswordModal(false);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [isAuthorized, setIsEditDrawerOpen]);

  // Password Gate untuk Edit Mode
  if (showPasswordModal) {
    return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <div className="fixed inset-0 bg-[#020617]/80 backdrop-blur-md" onClick={() => setShowPasswordModal(false)} />
        <div className="relative z-10 w-full max-w-sm rounded-3xl border border-sky-500/30 bg-[#0B132B] p-6 shadow-2xl">
          <h3 className="text-base font-bold text-white">Akses Edit Mode</h3>
          <p className="mt-1 text-xs text-slate-300">Masukkan password untuk membuka panel edit.</p>
          <input
            type="password"
            value={passwordInput}
            onChange={(e) => {
              setPasswordInput(e.target.value);
              setPasswordError(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                if (passwordInput === EDIT_PASSWORD) {
                  setIsAuthorized(true);
                  setIsEditDrawerOpen(true);
                  setShowPasswordModal(false);
                } else {
                  setPasswordError(true);
                }
              }
            }}
            placeholder="Password"
            className="mt-3 w-full rounded-xl border border-slate-700 bg-[#0F1A3B]/80 px-3 py-2.5 text-sm text-white outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
          />
          {passwordError && <p className="mt-2 text-xs font-semibold text-red-400">Password salah. Coba lagi.</p>}
          <div className="mt-5 flex items-center justify-end gap-2">
            <button
              onClick={() => setShowPasswordModal(false)}
              className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800"
            >
              Batal
            </button>
            <button
              onClick={() => {
                if (passwordInput === EDIT_PASSWORD) {
                  setIsAuthorized(true);
                  setIsEditDrawerOpen(true);
                  setShowPasswordModal(false);
                } else {
                  setPasswordError(true);
                }
              }}
              className="rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
            >
              Buka
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isEditDrawerOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsEditDrawerOpen(false)}
          className="fixed inset-0 bg-sky-950/30 backdrop-blur-sm"
        />

        {/* Slide-over Drawer (Right Side) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col bg-white shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Visual Customizer &amp; Editor
              </h2>
              <p className="text-xs text-slate-500">
                Ubah tema, konten, proyek, dan galeri secara real-time.
              </p>
            </div>
            <button
              onClick={() => setIsEditDrawerOpen(false)}
              className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-100 bg-slate-50/60 px-6 overflow-x-auto text-xs font-semibold">
            {[
              { id: "theme", label: "Tema & Opsi", icon: Palette },
              { id: "profile", label: "Profil & CV", icon: User },
              { id: "projects", label: "Proyek", icon: Layers },
              { id: "certificates", label: "Sertifikat", icon: Award },
              { id: "gallery", label: "Galeri", icon: ImageIcon },
              { id: "export", label: "Export JSON", icon: Download },
            ].map((t) => {
              const Icon = t.icon;
              const isActive = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`flex items-center gap-1.5 py-3 px-3 border-b-2 whitespace-nowrap transition-colors ${
                    isActive
                      ? "border-sky-600 text-sky-700 font-bold"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          {/* Content Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* 1. Theme & Showcase Tab */}
            {activeTab === "theme" && (
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                    Aksen Warna Biru Muda Utama
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {[
                      { hex: "#0284C7", label: "Cerulean Blue (Default)" },
                      { hex: "#0EA5E9", label: "Sky Blue" },
                      { hex: "#0284C7", label: "Ocean Blue" },
                      { hex: "#0D9488", label: "Teal Cyan" },
                      { hex: "#38BDF8", label: "Light Sky" },
                    ].map((col) => (
                      <button
                        key={col.hex}
                        onClick={() => {
                          setTheme((prev) => ({ ...prev, primaryAccent: col.hex }));
                          triggerSaveNotification();
                        }}
                        className={`flex items-center gap-2 rounded-xl border p-2 text-xs font-medium transition-all ${
                          theme.primaryAccent === col.hex
                            ? "border-slate-900 bg-slate-50 shadow-sm ring-1 ring-slate-900"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <span
                          className="h-4 w-4 rounded-full shadow-sm"
                          style={{ backgroundColor: col.hex }}
                        />
                        <span>{col.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                    Pilihan Layout Showcase Aktif
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { opt: 1, title: "Opsi 1", desc: "Segmented Tabs (Default)" },
                      { opt: 2, title: "Opsi 2", desc: "Asymmetric Bento Grid" },
                      { opt: 3, title: "Opsi 3", desc: "Editorial Index List" },
                    ].map((item) => (
                      <button
                        key={item.opt}
                        onClick={() => {
                          setTheme((prev) => ({ ...prev, activeShowcaseOption: item.opt }));
                          triggerSaveNotification();
                        }}
                        className={`rounded-2xl border p-3 text-left transition-all ${
                          theme.activeShowcaseOption === item.opt
                            ? "border-sky-500 bg-sky-50/70 shadow-sm ring-1 ring-sky-500"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <span className="block text-xs font-bold text-slate-900">{item.title}</span>
                        <span className="block text-[11px] text-slate-500 mt-0.5">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 rounded-2xl border border-sky-100 bg-sky-50/50 p-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={theme.auroraEnabled !== false}
                      onChange={(e) => {
                        setTheme((prev) => ({ ...prev, auroraEnabled: e.target.checked }));
                        triggerSaveNotification();
                      }}
                      className="rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                    />
                    <span className="text-xs font-semibold text-slate-800">
                      Aktifkan Elemen Luar Angkasa (Bulan, Nebula &amp; Bintang)
                    </span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={theme.shootingStarsEnabled !== false}
                      onChange={(e) => {
                        setTheme((prev) => ({ ...prev, shootingStarsEnabled: e.target.checked }));
                        triggerSaveNotification();
                      }}
                      className="rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                    />
                    <span className="text-xs font-semibold text-slate-800">
                      Efek Bintang Jatuh (Cursor &amp; Alam)
                    </span>
                  </label>

                  {theme.shootingStarsEnabled !== false && (
                    <div className="pl-6 pt-1">
                      <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                        Frekuensi Bintang Jatuh
                      </label>
                      <div className="flex gap-2">
                        {[
                          { id: "low", label: "Tenang (Low)" },
                          { id: "medium", label: "Sedang (Med)" },
                          { id: "high", label: "Aktif (High)" },
                        ].map((lvl) => (
                          <button
                            key={lvl.id}
                            type="button"
                            onClick={() => {
                              setTheme((prev) => ({ ...prev, shootingStarFrequency: lvl.id }));
                              triggerSaveNotification();
                            }}
                            className={`rounded-lg px-2.5 py-1 text-xs font-medium border transition-colors ${
                              (theme.shootingStarFrequency || "medium") === lvl.id
                                ? "bg-sky-600 text-white border-sky-600"
                                : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                            }`}
                          >
                            {lvl.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 2. Profile & CV Tab */}
            {activeTab === "profile" && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Lengkap</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => {
                      setProfile((p) => ({ ...p, name: e.target.value }));
                      triggerSaveNotification();
                    }}
                    className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Headline / Role</label>
                  <input
                    type="text"
                    value={profile.roleHeadline}
                    onChange={(e) => {
                      setProfile((p) => ({ ...p, roleHeadline: e.target.value }));
                      triggerSaveNotification();
                    }}
                    className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tagline Singkat Hero</label>
                  <input
                    type="text"
                    value={profile.tagline}
                    onChange={(e) => {
                      setProfile((p) => ({ ...p, tagline: e.target.value }));
                      triggerSaveNotification();
                    }}
                    className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Domisili</label>
                  <input
                    type="text"
                    value={profile.location || ""}
                    onChange={(e) => {
                      setProfile((p) => ({ ...p, location: e.target.value }));
                      triggerSaveNotification();
                    }}
                    placeholder="Kab. Boyolali, Jawa Tengah"
                    className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Nomor Telepon</label>
                  <input
                    type="text"
                    value={profile.phone || ""}
                    onChange={(e) => {
                      setProfile((p) => ({ ...p, phone: e.target.value }));
                      triggerSaveNotification();
                    }}
                    placeholder="+62 813 26029608"
                    className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tautan View CV (Google Drive)</label>
                  <input
                    type="text"
                    value={profile.cvGoogleDriveUrl}
                    onChange={(e) => {
                      setProfile((p) => ({ ...p, cvGoogleDriveUrl: e.target.value }));
                      triggerSaveNotification();
                    }}
                    placeholder="https://drive.google.com/..."
                    className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Bio About Lengkap</label>
                  <textarea
                    rows={4}
                    value={profile.aboutBio}
                    onChange={(e) => {
                      setProfile((p) => ({ ...p, aboutBio: e.target.value }));
                      triggerSaveNotification();
                    }}
                    className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-900"
                  />
                </div>
              </div>
            )}

            {/* 3. Projects Manager Tab */}
            {activeTab === "projects" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 uppercase">Daftar Proyek ({projects.length})</span>
                  <button
                    onClick={() => {
                      const newProj = {
                        id: `proj-${Date.now()}`,
                        title: "Proyek Baru",
                        category: "Web Development",
                        summary: "Deskripsi singkat proyek baru Anda.",
                        techStack: ["React", "Tailwind CSS"],
                        githubUrl: "https://github.com/placeholder/new",
                        demoUrl: "#",
                        isPlaceholder: true,
                      };
                      setProjects([newProj, ...projects]);
                      triggerSaveNotification();
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-500"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Tambah Proyek</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {projects.map((p, idx) => (
                    <div key={p.id} className="rounded-2xl border border-slate-200 p-4 space-y-2.5 bg-slate-50/50">
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={p.title}
                          onChange={(e) => {
                            const updated = [...projects];
                            updated[idx].title = e.target.value;
                            setProjects(updated);
                            triggerSaveNotification();
                          }}
                          className="w-full rounded-lg border border-slate-200 bg-white p-1.5 text-xs font-bold text-slate-900"
                        />
                        <button
                          onClick={() => {
                            if (window.confirm(`Hapus proyek "${p.title}"?`)) {
                              setProjects(projects.filter((item) => item.id !== p.id));
                              triggerSaveNotification();
                            }
                          }}
                          className="text-red-500 hover:text-red-700 p-1"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={p.category}
                          onChange={(e) => {
                            const updated = [...projects];
                            updated[idx].category = e.target.value;
                            setProjects(updated);
                            triggerSaveNotification();
                          }}
                          placeholder="Kategori"
                          className="rounded-lg border border-slate-200 bg-white p-1.5 text-[11px]"
                        />
                        <input
                          type="text"
                          value={p.githubUrl}
                          onChange={(e) => {
                            const updated = [...projects];
                            updated[idx].githubUrl = e.target.value;
                            setProjects(updated);
                            triggerSaveNotification();
                          }}
                          placeholder="GitHub URL"
                          className="rounded-lg border border-slate-200 bg-white p-1.5 text-[11px]"
                        />
                      </div>

                      <textarea
                        rows={2}
                        value={p.summary}
                        onChange={(e) => {
                          const updated = [...projects];
                          updated[idx].summary = e.target.value;
                          setProjects(updated);
                          triggerSaveNotification();
                        }}
                        placeholder="Ringkasan proyek"
                        className="w-full rounded-lg border border-slate-200 bg-white p-1.5 text-[11px]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. Certificates Manager Tab */}
            {activeTab === "certificates" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 uppercase">Daftar Sertifikat ({certificates.length})</span>
                  <button
                    onClick={() => {
                      const newCert = {
                        id: `cert-${Date.now()}`,
                        title: "Sertifikasi Baru",
                        issuer: "Lembaga Sertifikasi",
                        issueDate: "2024",
                        credentialId: `ID-${Date.now()}`,
                        verifyUrl: "https://example.com/verify",
                        skills: ["Kompetensi"],
                        summary: "Deskripsi materi sertifikasi.",
                      };
                      setCertificates([newCert, ...certificates]);
                      triggerSaveNotification();
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Tambah Sertifikat</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {certificates.map((c, idx) => (
                    <div key={c.id} className="rounded-2xl border border-slate-200 p-4 space-y-2 bg-slate-50/50">
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={c.title}
                          onChange={(e) => {
                            const updated = [...certificates];
                            updated[idx].title = e.target.value;
                            setCertificates(updated);
                            triggerSaveNotification();
                          }}
                          className="w-full rounded-lg border border-slate-200 bg-white p-1.5 text-xs font-bold text-slate-900"
                        />
                        <button
                          onClick={() => {
                            if (window.confirm(`Hapus sertifikat "${c.title}"?`)) {
                              setCertificates(certificates.filter((item) => item.id !== c.id));
                              triggerSaveNotification();
                            }
                          }}
                          className="text-red-500 hover:text-red-700 p-1"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={c.issuer}
                          onChange={(e) => {
                            const updated = [...certificates];
                            updated[idx].issuer = e.target.value;
                            setCertificates(updated);
                            triggerSaveNotification();
                          }}
                          placeholder="Penerbit"
                          className="rounded-lg border border-slate-200 bg-white p-1.5 text-[11px]"
                        />
                        <input
                          type="text"
                          value={c.issueDate}
                          onChange={(e) => {
                            const updated = [...certificates];
                            updated[idx].issueDate = e.target.value;
                            setCertificates(updated);
                            triggerSaveNotification();
                          }}
                          placeholder="Tahun"
                          className="rounded-lg border border-slate-200 bg-white p-1.5 text-[11px]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. Gallery Manager Tab */}
            {activeTab === "gallery" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 uppercase">Galeri Bawah ({gallery.length})</span>
                  <button
                    onClick={() => {
                      const newPic = {
                        id: `gal-${Date.now()}`,
                        title: "Foto Dokumentasi Baru",
                        caption: "Aktivitas dan eksplorasi terbaru.",
                        imageUrl: "./images/profile.jpeg",
                      };
                      setGallery([newPic, ...gallery]);
                      triggerSaveNotification();
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-500"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Tambah Foto</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {gallery.map((g, idx) => (
                    <div key={g.id} className="rounded-2xl border border-slate-200 p-3 flex gap-3 bg-slate-50/50 items-center">
                      <img
                        src={g.imageUrl}
                        alt=""
                        className="h-16 w-16 shrink-0 rounded-xl object-cover bg-slate-200"
                        onError={(e) => {
                          e.currentTarget.src = "./foto.jpeg";
                        }}
                      />
                      <div className="flex-1 space-y-1.5">
                        <input
                          type="text"
                          value={g.title}
                          onChange={(e) => {
                            const updated = [...gallery];
                            updated[idx].title = e.target.value;
                            setGallery(updated);
                            triggerSaveNotification();
                          }}
                          placeholder="Judul foto"
                          className="w-full rounded-lg border border-slate-200 bg-white p-1.5 text-xs font-bold"
                        />
                        <input
                          type="text"
                          value={g.imageUrl}
                          onChange={(e) => {
                            const updated = [...gallery];
                            updated[idx].imageUrl = e.target.value;
                            setGallery(updated);
                            triggerSaveNotification();
                          }}
                          placeholder="URL Gambar atau path relatif"
                          className="w-full rounded-lg border border-slate-200 bg-white p-1.5 text-[11px]"
                        />
                      </div>
                      <button
                        onClick={() => {
                          if (window.confirm("Hapus foto ini dari galeri?")) {
                            setGallery(gallery.filter((item) => item.id !== g.id));
                            triggerSaveNotification();
                          }
                        }}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. Export / Import Workflow Tab */}
            {activeTab === "export" && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-5">
                  <h3 className="text-sm font-bold text-sky-950">
                    Alur Deployment GitHub Pages
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Perubahan yang Anda lakukan di panel ini disimpan secara otomatis ke{" "}
                    <code className="rounded bg-sky-150 px-1 font-mono text-[11px] text-sky-900">localStorage</code>. 
                    Agar perubahan tersebut dapat tampil permanen di GitHub Pages untuk publik, unduh file JSON berikut lalu perbarui data default di direktori <code className="font-mono text-[11px]">src/data/</code> sebelum <code className="font-mono text-[11px]">git push</code>.
                  </p>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={exportFullConfig}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 py-3 text-xs font-semibold text-white shadow-md shadow-sky-600/20 hover:bg-sky-500 transition-all"
                  >
                    <Download className="h-4 w-4" />
                    <span>Unduh Bundel Konfigurasi (portfolio-config.json)</span>
                  </button>

                  <button
                    onClick={resetToDefaults}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    <RotateCcw className="h-4 w-4 text-slate-400" />
                    <span>Kembalikan Semua ke Default Repositori</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer Save Status Notification */}
          <div className="border-t border-slate-100 bg-slate-50 px-6 py-3 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>Tersimpan di browser lokal</span>
            </span>

            {saveBanner && (
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <Check className="h-3.5 w-3.5" />
                <span>Auto-saved!</span>
              </span>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
