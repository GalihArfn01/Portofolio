import React from "react";
import { PortfolioProvider } from "./context/PortfolioContext";
import InteractiveAuroraBackground from "./components/background/InteractiveAuroraBackground";
import MarsLandscapeBackground from "./components/background/MarsLandscapeBackground";
import SpaceLoadingScreen from "./components/background/SpaceLoadingScreen";
import MoonLandscapeBackground from "./components/background/MoonLandscapeBackground";
import Navbar from "./components/common/Navbar";
import HeroSection from "./components/sections/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import PortfolioZoomTransition from "./components/sections/PortfolioZoomTransition";
import ShowcaseSection from "./components/sections/ShowcaseSection";
import GallerySection from "./components/sections/GallerySection";
import ContactSection from "./components/sections/ContactSection";
import QuickPreviewModal from "./components/common/QuickPreviewModal";
import LightboxModal from "./components/common/LightboxModal";
import EditModeDrawer from "./components/admin/EditModeDrawer";

export default function App() {
  return (
    <PortfolioProvider>
      <div className="relative isolate min-h-screen text-slate-800 selection:bg-sky-200 selection:text-sky-900 font-sans antialiased">
        {/* Intro: loading space ~5 detik sebelum masuk ke halaman pertama */}
        <SpaceLoadingScreen />

        {/* Layer 0: Interactive Abstract Aurora Background */}
        <InteractiveAuroraBackground />

        {/* Layer 0b: Lanskap Bulan (Galeri) & Mars (Kontak) penuh layar */}
        <MoonLandscapeBackground />
        <MarsLandscapeBackground />

        {/* Layer 1: App Interface & Content */}
        <div className="relative z-10 flex min-h-screen flex-col justify-between">
          <div>
            <Navbar />
            <main>
              {/* Section 1: Hero */}
              <HeroSection />

              {/* Section 2: About */}
              <AboutSection />

              {/* Section 3: Straight Center Zoom-Through Transition (PORTOFOLIO) */}
              <PortfolioZoomTransition />

              {/* Section 4: Showcase (Projects & Certificates) - Starts with Option 1 */}
              <ShowcaseSection />

              {/* Section 5: Bottom Photo Gallery */}
              <GallerySection />

              {/* Section 6: Contact & Find Me */}
              <ContactSection />
            </main>
          </div>
        </div>

        {/* Global Modals & Visual Customizer Drawer */}
        <QuickPreviewModal />
        <LightboxModal />
        <EditModeDrawer />
      </div>
    </PortfolioProvider>
  );
}
