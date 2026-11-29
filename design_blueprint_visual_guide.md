# Design Blueprint & Visual Guide — Interactive Web Portfolio

## 1. Context & Objective (Untuk AI Coding Assistant)
* **Nama Proyek:** Personal Interactive & Customizable Web Portfolio
* **Pemilik:** Muhammad Galih Arifin
* **Direktori Lokal:** `D:\Portofolio`
* **Target Deployment:** GitHub Pages (`/portofolio-galih/`)
* **Tujuan Utama:** Membangun website portofolio pribadi berbasis **React (Vite)** yang modern, bersih, dan profesional dengan nuansa warna **putih dan biru muda**, diperkaya animasi interaktif berbasis posisi kursor dan *scroll*, serta dilengkapi **Halaman/Mode Editor Tampilan (Visual Customizer / Panel Ala-Ala Admin)** sehingga tampilan, galeri foto, dan konten dapat diatur secara dinamis tanpa harus mengubah kode sumber secara manual.
* **Target Audiens:** Rekruter IT, *hiring manager*, dan klien potensial.
* **Prinsip Utama:**
  * **Zero Backend Cost:** Berjalan 100% di sisi klien (*Static Site* / SPA) untuk di-*deploy* gratis di **GitHub Pages**.
  * **Security First:** Tidak ada kredensial, *hardcoded password*, API key rahasia, atau data internal perusahaan di dalam kode sumber. Semua studi kasus, sertifikat, dan galeri menggunakan *mock data* JSON lokal.
  * **Dynamic & Customizable UI:** Dilengkapi fitur *Live Theme, Gallery & Content Editor* agar web tidak kaku dan mudah di-tweak tampilannya kapan saja.

---

## 2. Tech Stack & Arsitektur
* **Core Framework:** React 18+ dengan **Vite**
* **Styling:** **Tailwind CSS** (mendukung CSS Variables dinamis untuk pergantian tema/nuansa biru muda secara *real-time*)
* **Animation & Motion:** **Framer Motion** (`motion/react`) untuk *scroll-linked transforms*, *spring cursor physics*, *staggered reveals*, dan transisi antar-opsi showcase.
* **Icons:** **Lucide React** (`lucide-react`)
* **State & Storage Layer:**
  * Default data berasal dari `src/data/defaultTheme.json`, `src/data/profile.json`, `src/data/projects.json`, `src/data/certificates.json`, dan `src/data/gallery.json`.
  * Perubahan yang dilakukan melalui **Edit Mode (Visual Customizer)** disimpan di `localStorage` untuk *live preview* instan, serta dilengkapi tombol **"Export Config (JSON)"** agar pemilik dapat mengunduh konfigurasi terbaru dan mengganti file JSON default sebelum `git push`.

---

## 3. Sistem Warna & Interactive Abstract Background

### 3.1 Palet Warna (Light Blue & Crisp White Theme)
* **Base Background:** Putih bersih (`#FFFFFF`) dan biru muda/abu-abu sangat lembut (`#F8FAFC` / `#F0F9FF`) untuk membedakan kedalaman antar-*section* tanpa membuat mata lelah.
* **Primary & Accent Blue (Biru Muda):**
  * *Soft Sky Blue* (`#E0F2FE` & `#BAE6FD`) untuk *surface highlight*, *badge*, dan elemen abstrak latar belakang.
  * *Primary Cerulean Accent* (`#0284C7` & `#0EA5E9`) untuk tombol utama, tautan aktif, border fokus, dan indikator interaktif.
* **Tipografi & Surface Card:**
  * Teks utama: *Deep Slate* (`#0F172A`) untuk judul dan *Muted Slate* (`#475569`) untuk deskripsi agar kontras tinggi dan mudah dibaca.
  * Surface card: Putih semi-transparan (`rgba(255, 255, 255, 0.85)`) dengan *backdrop-blur*, *border* biru muda halus (`rgba(14, 165, 233, 0.18)`), dan bayangan lembut.

### 3.2 Interactive Abstract Background (Orisinal — Mengikuti Kursor)
* **Komposisi Visual:** Lapisan latar tetap (*fixed background layer*) berisi kombinasi **2–3 *organic fluid aurora ribbons* berwarna biru muda langit & putih mutiara** di atas **pola *dot-grid* dan *geometric mesh* ultra-halus** (dirancang orisinal agar tidak meniru referensi).
* **Respons Kursor:**
  * Menggunakan *spring physics* (`useSpring` dari `motion/react`) sehingga elemen cahaya biru muda mengikuti gerakan kursor secara elastis dengan jeda lembut (*magnetic lag*).
  * Di sekitar koordinat kursor (`clientX`, `clientY`), pola *dot-grid* tipis ikut menyala lembut melalui *radial mask reveal* tanpa mengganggu keterbacaan teks.

---

## 4. Spesifikasi Halaman & Animasi per Section

### 4.1 Section 1 — Home (Hero)
* **Tata Letak:** Foto profil ditempatkan terpusat di tengah layar (*centered hero portrait*), diikuti nama (**Muhammad Galih Arifin**), peran (*Web & App Developer*), dan ringkasan singkat.
* **Animasi Utama:**
  * **Scale-Down on Scroll:** Saat halaman mulai di-*scroll* ke bawah, ukuran foto di tengah mengecil secara bertahap dan mulus (`useScroll` + `useTransform`, misal `scale` dari `1` ke `0.75`) memberi ruang bagi konten berikutnya.
  * **Staggered Fade & Rise:** Teks judul, subjudul, dan tombol aksi muncul bertahap (`opacity` 0 $\rightarrow$ 1 + `y` bergeser halus ke atas) secara berurutan.

### 4.2 Section 2 — About
* **Tata Letak:**
  * Foto profil ukuran besar di tengah atas.
  * Di bawah foto: Nama lengkap (**Muhammad Galih Arifin**), deskripsi singkat profesional, dan tombol **View CV** (mengarah ke tautan Google Drive — gunakan URL *placeholder* dulu yang dapat diubah lewat `profile.json` atau Edit Mode).
  * Daftar **Education** dan **Experience** tersusun rapi di bawahnya.
* **Animasi Utama:**
  * **Hover Focus (Dim-Siblings Effect):** Pada daftar **Education** maupun **Experience**, saat kursor mengarah ke salah satu baris item, item tersebut menjadi jauh lebih tajam dan menonjol (teks lebih kontras, *highlight* aksen biru muda, sedikit bergeser ke kanan), sementara baris-baris lain di sekitarnya meredup tipis (`opacity` turun) untuk mengarahkan fokus pembaca.

### 4.3 Section 3 — Transisi Masuk Portofolio (Straight Center Zoom-Through)
* **Konsep Visual:** Teks besar bertuliskan **"PORTOFOLIO"** sebagai gerbang transisi menuju daftar proyek dan sertifikat.
* **Animasi Utama:**
  * **Straight Center Zoom-Through:** Saat di-*scroll*, teks **"PORTOFOLIO"** melakukan *zoom-in* (`scale` membesar signifikan) **secara lurus (tanpa rotasi / `rotate: 0`)** dengan titik tumpu (`transform-origin`) terkunci presisi di **bagian tengah huruf "O"**.
  * Layar seolah menembus lurus melewati lubang tengah huruf **"O"** hingga memudar halus (*fade out*) dan membuka area showcase di bawahnya.

### 4.4 Section 4 — Showcase: Projects & Certificates (Tanpa Awards)
* **Cakupan Konten:** Hanya menampilkan **Projects** dan **Certificates** (bagian *Awards* tidak digunakan).
* **Wajib Interaktif pada Setiap Item:**
  1. **Subtle 3D Tilt & Cursor Spotlight:** Kartu merespons posisi kursor dengan kemiringan perspektif 3D ringan dan kilau cahaya biru muda di permukaan/tepi kartu.
  2. **Hover-Reveal Detail & Focus:** Tampilan awal kartu ringkas dan bersih (judul, kategori/penerbit, tahun). Saat di-*hover*, deskripsi ringkas, *tech stack* / *skills*, serta tombol tautan (*Live Demo*, *GitHub Repo*, atau *Verify Certificate*) mekar halus, sementara kartu lain di sekitarnya meredup tipis.
  3. **Quick-Preview Modal / Drawer:** Mengklik kartu membuka pratinjau cepat (detail proyek atau pratinjau sertifikat ukuran penuh) tanpa kehilangan posisi *scroll*.

#### Instruksi Pemilihan Opsi Showcase untuk AI Agent (Sequential A/B Options)
> **ATURAN EKSEKUSI AI AGENT:**
> Saat pertama kali membangun aplikasi, **implementasikan OPSI 1 terlebih dahulu** sebagai tampilan default. Simpan struktur komponen `ShowcaseOption1`, `ShowcaseOption2`, dan `ShowcaseOption3` secara terpisah agar mudah diganti apabila pengguna meminta berpindah ke Opsi 2 atau Opsi 3 (atau dapat di-switch melalui Edit Mode).

* **OPSI 1 (Default Awal): Segmented Tab Bar + Interactive Hover-Reveal Cards**
  * Filter tab meluncur halus (`layoutId`) untuk `All`, `Projects`, dan `Certificates`.
  * Kartu tersusun dalam grid responsif 2–3 kolom dengan efek *3D tilt*, *hover-reveal*, dan tombol tautan eksternal langsung.
* **OPSI 2 (Alternatif 1): Asymmetric Bento Grid + Spotlight Surface**
  * Tata letak *bento grid* modern di mana proyek unggulan mendapat kartu berukuran lebih lebar, berdampingan dengan kartu sertifikat ringkas.
  * Cahaya *spotlight* mengikuti kursor di seluruh permukaan grid dan membuka rincian saat kartu di-*hover*.
* **OPSI 3 (Alternatif 2): Editorial Index List + Floating / Side Preview Card**
  * Daftar indeks kuratorial bersih berisi baris proyek & sertifikat dengan efek **Hover Focus** (baris aktif menyala, baris lain meredup).
  * Mengarahkan kursor atau mengklik baris akan menampilkan kartu pratinjau visual & tautan aksi secara dinamis di sisi panel.

### 4.5 Section 5 — Bottom Photo Gallery
* **Posisi:** Ditempatkan di bagian bawah halaman portofolio (setelah showcase Projects & Certificates dan sebelum Contact).
* **Tampilan & Interaksi:** Grid foto responsif dengan efek *scroll reveal*, *hover zoom/spotlight* halus, *caption* singkat saat di-*hover*, dan *Lightbox Modal* saat foto diklik.
* **Kontrol Penuh via Edit Mode:** Pengguna dapat menambah foto baru (via URL gambar atau unggah file lokal ke *state*/data URI), mengedit *caption*, mengubah urutan foto, atau menghapus foto langsung dari panel Edit Mode.

### 4.6 Section 6 — Contact & Find Me (Tanpa Kolom Komentar)
* **Direct-to-Email Contact Form:**
  * Formulir kontak profesional (Nama, Email, Subjek, Pesan) yang mengirim pesan langsung ke email pemilik menggunakan layanan *frontend form-to-email* (misal **Web3Forms** atau **Formspree** via endpoint/public key di `.env`).
  * Menyertakan validasi input dan status pengiriman yang jelas (`Idle`, `Sending...`, `Success`, `Error`).
* **Find Me Links:**
  * Tautan cepat menuju profil profesional (**GitHub**, **LinkedIn**, **Instagram**, **Email**) dengan mikro-animasi *hover lift* dan aksen biru muda.
* **Tanpa Komentar Publik:** Tidak menyertakan fitur kolom komentar publik agar halaman tetap profesional dan bebas *spam*.

---

## 5. Halaman / Mode Editor Tampilan (Visual Customizer / Panel Ala-Ala Admin)
Sediakan tombol mengambang minimalis (atau rute `/editor` / *slide-over drawer* penuh) yang memungkinkan pemilik mengatur tampilan dan konten secara visual:

1. **Theme, Background & Showcase Switcher:**
   * Mengatur nuansa aksen biru muda, intensitas animasi *Interactive Aurora Background*, tingkat gerak (*Full Motion* / *Subtle*), serta beralih cepat antar **Opsi Showcase (Opsi 1 / Opsi 2 / Opsi 3)**.
2. **Profile & CV Link Editor:**
   * Mengedit nama, *headline*, deskripsi singkat *About*, tautan **View CV (Google Drive)**, serta item **Education** dan **Experience**.
3. **Projects & Certificates Manager (CRUD Lokal):**
   * Menambah, mengedit, menghapus, atau menyembunyikan item proyek dan sertifikat beserta tautan demo/sertifikatnya.
4. **Bottom Gallery Manager:**
   * Menambah foto baru (via URL atau unggah gambar lokal), mengedit *caption*, mengatur urutan tampil, dan menghapus foto di galeri bawah.
5. **Persistence & Export Workflow (Penting untuk GitHub Pages):**
   * **Auto-Save ke `localStorage`:** Perubahan tersimpan otomatis di browser lokal.
   * **Export & Import JSON Config:** Tombol **"Export Config (JSON)"** untuk mengunduh pengaturan dan data terbaru agar dapat disalin ke `src/data/*.json` sebelum `git push`.
   * **Reset to Default:** Tombol untuk mengembalikan tampilan ke konfigurasi bawaan repository.

---

## 6. Struktur Direktori yang Diharapkan (`D:\Portofolio`)
```text
D:\Portofolio\
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vite.config.js                   # base: '/portofolio-galih/'
├── DESIGN_BLUEPRINT_PORTOFOLIO.md
├── public/
│   └── images/                      # Foto profil & aset galeri default
└── src/
    ├── data/
    │   ├── defaultTheme.json        # Konfigurasi warna biru muda, intensitas motion, & opsi showcase aktif
    │   ├── profile.json             # Biodata, placeholder link CV Google Drive, Education, Experience, Find Me
    │   ├── projects.json            # Mock data proyek
    │   ├── certificates.json        # Mock data sertifikat
    │   └── gallery.json             # Mock data galeri foto bawah
    ├── context/
    │   └── PortfolioContext.jsx     # State management global (Theme + Content + Gallery + localStorage)
    ├── components/
    │   ├── background/
    │   │   └── InteractiveAuroraBackground.jsx
    │   ├── sections/
    │   │   ├── HeroSection.jsx
    │   │   ├── AboutSection.jsx
    │   │   ├── PortfolioZoomTransition.jsx
    │   │   ├── ShowcaseSection.jsx
    │   │   ├── GallerySection.jsx
    │   │   └── ContactSection.jsx
    │   ├── showcase/
    │   │   ├── ShowcaseOption1.jsx  # Default awal (Segmented Tab + Hover-Reveal Cards)
    │   │   ├── ShowcaseOption2.jsx  # Alternatif 1 (Asymmetric Bento Grid)
    │   │   └── ShowcaseOption3.jsx  # Alternatif 2 (Editorial Index + Preview)
    │   ├── admin/
    │   │   └── EditModeDrawer.jsx   # Panel Visual Customizer & Gallery/Content Manager
    │   └── common/
    │       ├── Navbar.jsx
    │       ├── QuickPreviewModal.jsx
    │       └── LightboxModal.jsx
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

---

## 7. Keamanan Repository & Aturan Deployment
1. **File `.gitignore` Wajib:**
   Mengecualikan `node_modules/`, `dist/`, `.env`, `.env.local`, dan file konfigurasi IDE lokal agar repository GitHub tetap bersih dan aman.
2. **Manajemen Kredensial & Form-to-Email:**
   * Tidak ada *hardcoded password* atau *API key* sensitif di dalam kode sumber.
   * Endpoint atau *public access key* untuk layanan *form-to-email* (Web3Forms / Formspree / EmailJS) disimpan di `.env` (`VITE_CONTACT_FORM_KEY`) dengan template di `.env.example`.
3. **Deployment ke GitHub Pages:**
   * Pertahankan konfigurasi `base: '/portofolio-galih/'` di `vite.config.js` sesuai nama repository GitHub.

---

## 8. Prompt Panduan Awal untuk AI Coding Assistant
*Salin bagian ini saat memulai sesi coding dengan AI di Antigravity IDE:*
> "Baca `DESIGN_BLUEPRINT_PORTOFOLIO.md` dan `prd_interactive_web_portfolio.md` di root proyek `D:\Portofolio`. Kita menggunakan React + Vite + Tailwind CSS + Framer Motion + Lucide React. Terapkan tema warna **putih dan biru muda** dengan `InteractiveAuroraBackground`, bangun arsitektur `PortfolioContext.jsx` dan file JSON di `src/data/`, serta implementasikan seluruh section mulai dari **OPSI 1** pada bagian Showcase (Projects & Certificates tanpa Awards), lengkap dengan `EditModeDrawer` untuk mengatur tema, opsi showcase, profil/CV, proyek/sertifikat, dan galeri foto bawah."