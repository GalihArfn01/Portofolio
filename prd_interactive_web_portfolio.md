# Product Requirements Document (PRD): Interactive & Customizable Web Portfolio

## 1. Context & Objective (Untuk AI Coding Assistant)
* **Nama Proyek:** Personal Interactive & Customizable Web Portfolio
* **Pemilik:** Muhammad Galih Arifin
* **Direktori Lokal:** `D:\Portofolio`
* **Tujuan Utama:** Membangun website portofolio pribadi berbasis **React (Vite)** yang modern, interaktif, penuh animasi halus (*motion*), serta dilengkapi **Halaman/Mode Editor Tampilan (Visual Customizer / CMS-lite)** sehingga tampilan dan konten dapat dikustomisasi secara dinamis tanpa harus selalu mengubah kode sumber secara manual.
* **Target Audiens:** Rekruter IT, *hiring manager*, dan klien potensial.
* **Prinsip Utama:**
  * **Zero Backend Cost:** Berjalan 100% di sisi klien (*Static Site* / SPA) untuk di-*deploy* gratis di **GitHub Pages** atau **Vercel**.
  * **Security First:** Tidak ada kredensial, API key, atau data internal perusahaan di dalam kode sumber. Semua studi kasus menggunakan *mock data* JSON.
  * **Dynamic & Customizable UI:** Dilengkapi fitur *Live Theme & Content Editor* agar web tidak kaku ("natif"/statis) dan mudah di-tweak tampilannya kapan saja.

---

## 2. Tech Stack & Arsitektur
* **Core Framework:** React 18+ dengan **Vite** (`--template react`)
* **Styling:** **Tailwind CSS** (mendukung CSS Variables dinamis untuk pergantian tema/warna real-time)
* **Animation & Motion:** **Framer Motion** (`motion/react`) untuk *scroll reveal*, *staggered animations*, transisi mode editor, dan *micro-interactions*.
* **Icons:** **Lucide React** (`lucide-react`)
* **State & Storage Layer:**
  * Default data berasal dari `src/data/defaultConfig.json` dan `src/data/projects.json`.
  * Perubahan yang dilakukan melalui **Halaman Editor Tampilan** disimpan di `localStorage` untuk *live preview* instan, serta dilengkapi tombol **"Export Config (JSON)"** agar pemilik dapat mengunduh konfigurasi terbaru dan mengganti file JSON default sebelum `git push`.

---

## 3. Struktur Halaman & Fitur Utama

### 3.1. Public Portfolio View (Halaman Utama)
1. **Navbar & Quick Theme Switcher:**
   * Navigasi mulus (*smooth scroll*) ke bagian About, Projects, Case Study, dan Contact.
   * Tombol akses cepat ke **Editor / Customize Mode** (dapat dilindungi *passcode* sederhana di sisi klien atau diakses lewat *route* `/editor` / `?edit=true`).
2. **Hero & Personal Branding:**
   * Menampilkan nama (**Muhammad Galih Arifin**), *role headline*, *tagline*, dan tombol CTA (*View Projects*, *Download CV*).
   * Efek animasi masuk bertahap (*staggered reveal*) dan latar belakang interaktif yang mengikuti parameter tema aktif.
3. **About, Experience & Tech Stack:**
   * Latar belakang pendidikan (**STMIK AMIKOM Surakarta**) dan pengalaman operasional (**Customer Service Representative**).
   * Grid keahlian teknis (PHP, MySQL, JavaScript, React, Flutter, Google Apps Script, Git).
4. **Project Showcase & Interactive Case Study:**
   * **Featured Case Study (Skripsi - Genetic Algorithm Shift Scheduling):** Penjelasan masalah & solusi penjadwalan otomatis + **Simulator Interaktif** berbasis *mock data* JSON.
   * **Project Grid:** Kartu proyek dengan filter kategori, *tech badges*, tautan **Live Demo**, dan tautan **Repository GitHub**.
5. **Contact & Social Links:**
   * Tautan ke GitHub, LinkedIn, Email, dan integrasi formulir kontak *serverless* (opsional).

---

### 3.2. Halaman / Mode Editor Tampilan (Visual Customizer) — *FITUR KUNCI*
Agar website tidak terasa statis/natif, sediakan halaman khusus (misalnya rute `/editor` atau *slide-over drawer* penuh) yang memungkinkan pemilik mengatur tampilan dan isi web secara visual:

1. **Theme & Appearance Customizer:**
   * **Color Palette Picker:** Mengubah warna aksen utama (*Primary Accent*), warna latar belakang (*Background*), dan warna kartu (*Surface/Card*) secara *real-time* menggunakan CSS Variables.
   * **Typography & Layout Switcher:** Pilihan gaya font (Modern Sans, Tech Mono, Editorial) dan opsi tata letak kartu proyek (*Grid 2-Kolom*, *Bento Grid*, atau *List View*).
   * **Motion Intensity Control:** Pengaturan tingkat animasi (*Full Motion*, *Subtle*, atau *Reduced Motion*).
2. **Content & Project Manager (CRUD Lokal):**
   * **Profile Editor:** Edit teks *Headline*, *Bio*, dan tautan media sosial langsung dari form UI.
   * **Project Editor:** Tambah, edit, hapus, atau atur urutan proyek (judul, deskripsi, *tech stack*, URL demo, URL repo) dengan *live preview* langsung.
3. **Persistence & Export Workflow (Penting untuk GitHub Pages):**
   * **Auto-Save ke `localStorage`:** Setiap perubahan langsung tersimpan di browser lokal sehingga tidak hilang saat di-*refresh*.
   * **Export & Import JSON Config:** Tombol **"Export `portfolio-config.json`"** untuk mengunduh seluruh pengaturan tampilan & data proyek terbaru. Pemilik cukup menimpa file konfigurasi di `src/data/` lalu melakukan `git push` agar perubahan tampil permanen secara publik di GitHub Pages.
   * **Reset to Default:** Tombol untuk mengembalikan tampilan ke konfigurasi bawaan repository.

---

## 4. Struktur Direktori yang Diharapkan (`D:\Portofolio`)
Instruksi struktur folder untuk AI coding assistant:

```text
D:\Portofolio\
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── data/
    │   ├── defaultTheme.json      # Konfigurasi warna, font, dan layout bawaan
    │   └── projects.json          # Mock data proyek & studi kasus
    ├── context/
    │   └── PortfolioContext.jsx   # State management global (Theme + Projects + localStorage)
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Hero.jsx
    │   ├── About.jsx
    │   ├── ProjectCard.jsx
    │   ├── ShiftSimulator.jsx     # Demo interaktif Algoritma Genetika (Mock Data)
    │   └── Contact.jsx
    ├── pages/
    │   ├── Home.jsx               # Tampilan publik portofolio
    │   └── EditorPage.jsx         # Halaman khusus kustomisasi tampilan & konten
    ├── App.jsx
    └── main.jsx
```

---

## 5. Keamanan Repository & Aturan Deployment
1. **File `.gitignore` Wajib:**
   Harus mengecualikan `node_modules/`, `dist/`, `.env`, `.env.local`, dan file konfigurasi IDE lokal agar repository GitHub tetap bersih dan aman.
2. **Manajemen Kredensial:**
   * Tidak ada *hardcoded password* atau *API key* di dalam kode sumber.
   * Jika memakai pin/passcode sederhana untuk membuka halaman `/editor` di sisi klien, simpan hash atau nilainya melalui *Environment Variable* (`VITE_EDITOR_PASSCODE`) yang disuntikkan via **GitHub Secrets** saat proses *build* workflow, bukan ditulis langsung di kode.
3. **Deployment ke GitHub Pages:**
   * Konfigurasi `base` di `vite.config.js` sesuai nama repository GitHub.
   * Build output (`dist/`) di-*deploy* menggunakan GitHub Actions atau branch `gh-pages`.

---

## 6. Prompt Panduan Awal untuk AI Coding Assistant
*Salin bagian ini saat memulai sesi coding dengan AI di Antigravity IDE:*
> "Baca `PRD_Portfolio.md` di root proyek ini. Kita menggunakan React + Vite + Tailwind CSS + Framer Motion. Mulai dengan membuat arsitektur `PortfolioContext.jsx`, `defaultTheme.json`, `projects.json`, serta kerangka halaman `Home.jsx` dan `EditorPage.jsx` yang memungkinkan kustomisasi warna, layout, dan data proyek secara real-time dengan fitur Export JSON."