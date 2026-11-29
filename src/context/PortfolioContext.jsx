import React, { createContext, useContext, useState, useEffect } from "react";
import defaultThemeData from "../data/defaultTheme.json";
import profileData from "../data/profile.json";
import projectsData from "../data/projects.json";
import certificatesData from "../data/certificates.json";
import galleryData from "../data/gallery.json";

const PortfolioContext = createContext(null);

const STORAGE_KEYS = {
  THEME: "galih_portfolio_theme",
  PROFILE: "galih_portfolio_profile",
  PROJECTS: "galih_portfolio_projects",
  CERTIFICATES: "galih_portfolio_certificates",
  GALLERY: "galih_portfolio_gallery",
};

export function PortfolioProvider({ children }) {
  // Load state from localStorage with fallback to default JSON files
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      return saved ? JSON.parse(saved) : defaultThemeData;
    } catch {
      return defaultThemeData;
    }
  });

  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROFILE);
      return saved ? JSON.parse(saved) : profileData;
    } catch {
      return profileData;
    }
  });

  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROJECTS);
      if (!saved) return projectsData;
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return projectsData;
      // Gabungkan dengan data default: field baru terisi & item baru ikut muncul
      // walaupun browser masih menyimpan versi lama di localStorage.
      const savedById = new Map(parsed.map((p) => [p.id, p]));
      const merged = projectsData.map((p) => ({ ...p, ...(savedById.get(p.id) || {}) }));
      return merged.concat(parsed.filter((p) => !projectsData.some((d) => d.id === p.id)));
    } catch {
      return projectsData;
    }
  });

  const [certificates, setCertificates] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CERTIFICATES);
      if (!saved) return certificatesData;
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return certificatesData;
      const savedById = new Map(parsed.map((c) => [c.id, c]));
      // Hanya 8 sertifikat terbaru yang dipakai; item lama yang sudah dihapus
      // dari default tidak ikut dibawa dari localStorage.
      return certificatesData.map((c) => {
        const saved = savedById.get(c.id) || {};
        // Link dari JSON selalu jadi sumber kebenaran (link lama di localStorage
        // bisa saja salah pasangan karena urutan file tidak sesuai).
        return { ...c, ...saved, verifyUrl: c.verifyUrl || saved.verifyUrl };
      });
    } catch {
      return certificatesData;
    }
  });

  const [gallery, setGallery] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.GALLERY);
      if (!saved) return galleryData;
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return galleryData;
      const savedById = new Map(parsed.map((g) => [g.id, g]));
      // Foto default selalu dipakai; foto lama yang sudah dihapus tidak dibawa.
      return galleryData.map((g) => ({ ...g, ...(savedById.get(g.id) || {}) }));
    } catch {
      return galleryData;
    }
  });

  // UI state (Edit drawer, Preview Modal, Lightbox)
  const [isEditDrawerOpen, setIsEditDrawerOpen] = useState(false);
  const [activePreviewItem, setActivePreviewItem] = useState(null); // project or cert
  const [activeLightboxImage, setActiveLightboxImage] = useState(null); // gallery item

  // Auto-save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(theme));
    } catch (e) {
      console.warn("Failed saving theme to localStorage:", e);
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    } catch (e) {
      console.warn("Failed saving profile to localStorage:", e);
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
    } catch (e) {
      console.warn("Failed saving projects to localStorage:", e);
    }
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CERTIFICATES, JSON.stringify(certificates));
    } catch (e) {
      console.warn("Failed saving certificates to localStorage:", e);
    }
  }, [certificates]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(gallery));
    } catch (e) {
      console.warn("Failed saving gallery to localStorage:", e);
    }
  }, [gallery]);

  // Dynamic CSS variables on root document
  useEffect(() => {
    if (theme.primaryAccent) {
      document.documentElement.style.setProperty("--primary-accent", theme.primaryAccent);
    }
    if (theme.accentLight) {
      document.documentElement.style.setProperty("--accent-light", theme.accentLight);
    }
  }, [theme]);

  // Export full configuration JSON bundle
  const exportFullConfig = () => {
    const bundle = {
      exportedAt: new Date().toISOString(),
      theme,
      profile,
      projects,
      certificates,
      gallery,
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(bundle, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `portfolio-config-${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Reset to code repository defaults
  const resetToDefaults = () => {
    if (window.confirm("Kembalikan semua pengaturan dan data ke default bawaan repositori?")) {
      localStorage.removeItem(STORAGE_KEYS.THEME);
      localStorage.removeItem(STORAGE_KEYS.PROFILE);
      localStorage.removeItem(STORAGE_KEYS.PROJECTS);
      localStorage.removeItem(STORAGE_KEYS.CERTIFICATES);
      localStorage.removeItem(STORAGE_KEYS.GALLERY);
      setTheme(defaultThemeData);
      setProfile(profileData);
      setProjects(projectsData);
      setCertificates(certificatesData);
      setGallery(galleryData);
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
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
        isEditDrawerOpen,
        setIsEditDrawerOpen,
        activePreviewItem,
        setActivePreviewItem,
        activeLightboxImage,
        setActiveLightboxImage,
        exportFullConfig,
        resetToDefaults,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
}
