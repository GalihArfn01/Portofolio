# Galih.Arfn — Interactive Web Portfolio

Portofolio pribadi **Muhammad Galih Arifin** — fresh graduate Informatika yang tertarik di bidang data, algoritma, dan machine learning. Dibangun sebagai **static site** (React + Vite) dengan konsep **perjalanan luar angkasa**: intro loading 5 detik, hero tipografi "PORTOFOLIO", scrollytelling antar-planet (Bumi/Bulan/Mars), dan tema warna berbeda di tiap halaman.

**Live repo:** https://github.com/GalihArfn01/Portofolio

---

## Fitur Utama

- **Intro space loading** (~5 detik, sekali per session) dengan progress bar dan skip intro.
- **Hero typographic** — "PORTOFOLIO" dengan outline huruf yang menembus foto cutout.
- **Scrollytelling antar-planet**:
  - About → latar luar angkasa
  - Showcase → cakrawala Bumi (`bumi.jpeg`)
  - Galeri → lanskap Bulan (`moon-lanscape.png`)
  - Kontak → lanskap Mars (`mars-landscape.jpeg`)
- **Tema khusus per halaman**:
  - Kontak — *The Martian Dust* (card glass `#2C2525`, aksen `#E2725B`, link `#A7E6FF`)
  - Galeri — *The Lunar Regolith* (card `#212529`, aksen cyan `#79F1F8`)
- **Galeri horizontal**: kartu berjejer, scroll mouse berubah arah saat kursor masuk area.
- **Showcase interaktif**: filter Proyek/Sertifikat, quick-preview modal, link repo/Colab, dan preview sertifikat langsung dari Google Drive (iframe).
- **Edit Mode / Visual Customizer** (akses lewat hash `#/edit`): ubah tema, profil, proyek, sertifikat, dan galeri secara live; auto-save ke `localStorage`; export/import JSON config; reset ke default.
- **Form kontak** via Web3Forms (fallback mode simulasi bila `VITE_CONTACT_FORM_KEY` belum diisi).
- **100% client-side**, siap di-deploy gratis ke Vercel / GitHub Pages.

---

## Teknologi

| Layer | Pilihan |
| :--- | :--- |
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS 4 + CSS variables dinamis |
| Animasi | Framer Motion (`motion/react`) |
| Ikon | Lucide React |
| Font | Orbitron, Space Grotesk, Caveat (Google Fonts) |
| State | `PortfolioContext` + `localStorage` |
| Lint | Oxlint |

---

## Struktur Penting

```text
public/
├── images/
│   ├── gallery/            # Foto galeri (hasil download Drive, sudah dioptimasi)
│   ├── bumi.jpeg           # Cakrawala Showcase
│   ├── moon-lanscape.png   # Latar Galeri
│   ├── mars-landscape.jpeg # Latar Kontak
│   ├── foto-non-formal.png # Foto cutout hero (background dihapus)
│   ├── ga-dashboard.png    # Detail project GA Shift Scheduler
│   └── python-logo.png     # Detail project Google Colab
src/
├── data/
│   ├── profile.json        # Biodata, kontak, pendidikan, pengalaman
│   ├── projects.json       # Daftar project & tautannya
│   ├── certificates.json   # Sertifikat + link Drive
│   ├── gallery.json        # Foto galeri
│   └── defaultTheme.json   # Tema & opsi showcase default
├── context/PortfolioContext.jsx  # State global + localStorage + export JSON
├── components/
│   ├── background/         # Aurora, planet, landscape, space loading
│   ├── sections/           # Hero, About, Showcase, Gallery, Contact, dll.
│   ├── showcase/           # 3 opsi tampilan showcase
│   ├── common/             # Navbar, QuickPreviewModal, LightboxModal
│   └── admin/              # EditModeDrawer (visual customizer)
├── App.jsx
└── index.css
```

---

## Instalasi & Jalankan Lokal

Butuh **Node.js ≥ 20.19** (Vite 8).

```bash
npm install
cp .env.example .env     # opsional: isi VITE_CONTACT_FORM_KEY & VITE_EDIT_PASSWORD
npm run dev
```

Buka `http://localhost:5173/`.

Build produksi:

```bash
npm run build
npm run preview
```

Hasil build ada di `dist/` (sudah di-`gitignore`).

---

## Konfigurasi

Semua konten dikedit lewat file JSON di `src/data/` **atau** lewat panel Edit Mode (`#/edit`, password default `admin`). Karena perubahan Edit Mode tersimpan di `localStorage`, gunakan tombol **Export Config (JSON)** lalu timpa file di `src/data/` sebelum `git push` agar perubahan permanen.

Variabel env (lihat `.env.example`):

| Nama | Fungsi |
| :--- | :--- |
| `VITE_CONTACT_FORM_KEY` | Public access key Web3Forms untuk form kontak |
| `VITE_EDIT_PASSWORD` | Password membuka panel Edit Mode (default: `admin`) |

---

## Deployment

Proyek sudah siap untuk **Vercel**:

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- `base` di `vite.config.js` memakai `"./"` (aman di root Vercel maupun subpath GitHub Pages)

Setiap push ke `main` otomatis di-build ulang.

---

## Catatan Konten

- Seluruh data bersifat publik; tidak ada kredensial atau data internal di dalam repo.
- Sertifikat dan CV merujuk ke Google Drive dengan tautan publik (`Anyone with the link`).
- Beberapa aset (planet, foto, screenshot dashboard) berasal dari referensi pribadi pemilik.

© 2026 Muhammad Galih Arifin.
