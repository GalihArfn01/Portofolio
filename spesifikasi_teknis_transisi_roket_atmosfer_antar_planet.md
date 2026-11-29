# Spesifikasi Teknis: Transisi Perjalanan Roket & Atmosfer Antar-Planet

Dokumen ini merupakan panduan implementasi teknis (*blueprint*) untuk membangun pengalaman navigasi berbasis *scroll* (*scrollytelling*) pada proyek portofolio React (`Vite` + `Tailwind CSS` + `motion/react`). Konsep utamanya adalah perjalanan sebuah roket utama yang dinaiki astronot—yang lepas landas, terbang dengan lintasan non-linear, dan mendarat secara bertahap di tiga destinasi berbeda (**Bumi**, **Bulan**, dan **Mars**)—diikuti perubahan atmosfer latar belakang, elemen lanskap tiap planet, serta fitur interaktif foto profil di dalam visor helm astronot.

## 1. Arsitektur Komponen & Layering (`Z-Index` Hierarchy)

Untuk menghindari *layout shift* dan memastikan roket dapat berpindah melintasi batas *section* secara mulus tanpa terpotong oleh `overflow: hidden` pada kontainer konten, pisahkan lapisan visual menjadi tiga tingkat utama:

1. **Layer 0 — Dynamic Atmosphere Background (`fixed inset-0 -z-20`):**

   * Mengatur transisi warna langit/luar angkasa dan partikel lingkungan (bintang, awan tipis, atau debu kosmik) berdasarkan progres *scroll* global (`useScroll`).

2. **Layer 1 — Content & Planetary Horizon Sections (`relative z-10`):**

   * Terdiri dari 3 *section* utama (`About / Earth`, `Showcase / Moon`, `Experience or Contact / Mars`), masing-masing memiliki kontainer permukaan planet tersendiri di bagian tepi/bawah (*horizon*) dan konten teks/kartu di area aman (*safe zone*).

3. **Layer 2 — Persistent Guided Astronaut Rocket (`fixed inset-0 pointer-events-none z-20`):**

   * Satu komponen persisten (`<PersistentAstronautRocket />`) yang posisinya dikendalikan secara koordinat (`x`, `y`, `rotate`, `scale`) menggunakan `useScroll` + `useTransform` + `useSpring` dari `motion/react`.

   * Kontainer *wrapper* luar wajib menggunakan `pointer-events-none` agar tidak memblokir klik/interaksi pada elemen halaman di bawahnya, **sedangkan area hitbox helm astronot menggunakan `pointer-events-auto`** agar interaksi *hover* pada foto profil tetap berjalan mulus.

## 2. Spesifikasi Komponen `<PersistentAstronautRocket />` & Visor Foto Interaktif

Berdasarkan aset referensi *Astronaut Riding Rocket* (astronot duduk santai di atas roket putih-merah dengan helm kaca bulat besar):

### A. Persiapan Aset Visual
* **Pembersihan Latar:** Hapus latar belakang biru solid dari gambar referensi menjadi **PNG transparan murni** (atau konversi ke **SVG** bersih).
* **Orientasi Default:** Perhatikan bahwa pada gambar referensi, roket mengarah miring ke kanan atas (`~45deg`). Kalibrasi sudut awal rotasi di CSS/Framer Motion agar perhitungan arah terbang dan pendaratan sesuai dengan orientasi hidung roket.

### B. Placeholder Foto Profil di Dalam Visor Helm (`Visor Face Reveal`)
Area kaca helm astronot yang berbentuk lingkaran gelap difungsikan sebagai bingkai *placeholder* foto profil pengguna:

1. **Struktur Layering Helm (Tumpuk Presisi):**
   * **Layer Dasar:** Gambar/vektor astronot naik roket.
   * **Layer Foto Pengguna (`Visor Mask`):** Kontainer lingkaran (`rounded-full overflow-hidden`) yang diposisikan secara persis (`position: absolute` dengan koordinat persentase `top`, `left`, `width`, `height`) mengikuti bentuk kaca helm gelap astronot. Di dalamnya terdapat tag `<img>` foto wajah pengguna (`object-cover`) yang dapat di-*swap* melalui konfigurasi data/JSON.
   * **Layer Kilau Kaca (`Visor Glass Reflection`):** Lapisan *overlay* tipis (`pointer-events-none`) dengan efek pantulan kilau kaca lengkung dan gradasi gelap tepi (*vignette*) di atas foto wajah agar foto terlihat menyatu di balik kaca helm, bukan sekadar tempelan datar.

2. **Status Interaksi Kursor (`Idle` vs `Hover`):**
   * **Kondisi Default / Tidak Di-hover (`Idle State`):**
     * Foto wajah pengguna tetap terlihat **samar/tipis** di balik kaca helm yang gelap (`opacity: 0.18` hingga `0.25`, disertai `filter: brightness(0.75) contrast(1.1)`). Ini memberi petunjuk visual halus bahwa ada wajah di dalam helm tanpa merusak estetika ilustrasi.
   * **Kondisi Saat Kursor Masuk Area Helm (`Hover State`):**
     * Gunakan `whileHover` dari `motion/react` (atau *state* `isHovered` pada area hitbox lingkaran helm dengan `cursor-pointer`).
     * **Transisi Opasitas & Pencahayaan:** Opasitas foto naik mulus ke `opacity: 0.95` dan pencahayaan menjadi normal/cerah (`filter: brightness(1.05)`), seolah lampu interior helm menyala menerangi wajah astronot.
     * **Efek Pendar Cahaya (*Visor Rim Glow*):** Muncul pendar cahaya lembut berwarna biru muda / *sky cyan* (`box-shadow: 0 0 22px rgba(56, 189, 248, 0.75)` dan `drop-shadow`) di sekeliling lingkaran helm.
     * **Micro-Interaction:** Tambahkan sedikit efek *zoom* halus (`scale: 1.04`) pada foto di dalam helm dengan transisi *spring* yang lembut.

## 3. Alur Perjalanan & Koreografi Pergerakan Roket (Non-Linear Trajectory)

**Aturan Penting:** Roket **tidak boleh** hanya bergerak turun lurus vertikal mengikuti *scroll*. Gunakan pemetaan multi-titik (*multi-keyframe interpolation*) pada `useTransform` sehingga roket membentuk lintasan melengkung (*arc/S-curve*), melakukan manuver berputar (*pitching/banking*), dan menyesuaikan sudut pendaratan saat mendekati permukaan tiap planet.

### Tahap 1: Intro & Pendaratan di Bumi (`Section: About`)

* **Fase Lepas Landas / Masuk (0% – 15% Scroll):**
  * Roket muncul dari sudut kanan atas layar dalam posisi miring menukik ke kiri bawah, lalu melakukan manuver memutar secara halus untuk menegakkan/menyejajarkan posisi sebelum mendarat.

* **Fase Mendarat di Bumi (15% – 33% Scroll):**
  * **Posisi Roket:** Mendarat di sisi **kiri layar** (`x: "18vw"`, `y: "62vh"`), tepat di atas permukaan daratan Bumi.
  * **Animasi Idle Saat Mendarat:** Api pendorong mengecil/padam, digantikan dengan efek mengambang/goyangan suspensi halus (*subtle settle*) agar pengguna tetap mudah mengarahkan kursor ke helm astronot untuk melihat foto wajah.
  * **Elemen Planet & Lingkungan (Bumi):**
    * Di sisi kiri bawah muncul elemen lanskap Bumi (siluet/vektor bukit hijau, pegunungan, dan pepohonan yang berlapis/*parallax*).
    * **Atmosfer & Warna:** Latar belakang memadukan transisi luar angkasa gelap di bagian atas menuju gradasi biru langit cerah/biru muda (`#0ea5e9` / `#38bdf8` dengan *glow* atmosfer lembut) di sekitar daratan Bumi.
    * **Layout Konten:** Teks perkenalan (*About*) berada di sisi **kanan** layar agar seimbang dengan visual Bumi dan roket di sisi kiri.

### Tahap 2: Lepas Landas dari Bumi & Pendaratan di Bulan (`Section: Showcase`)

* **Fase Transisi Terbang ke Bulan (33% – 50% Scroll):**
  * Saat pengguna mulai men-*scroll* menuju bagian *Showcase*, roket menyalakan kembali pendar pendorong dengan cahaya lebih terang.
  * **Lintasan Gerak (Arc Trajectory):** Roket melesat naik dari kiri bawah menuju tengah-atas layar (`x: "18vw" -> "55vw" -> "72vw"`, `y: "62vh" -> "25vh" -> "38vh"`), membentuk kurva parabola dengan kemiringan roket mengikuti arah lintasan.

* **Fase Mendarat di Bulan (50% – 66% Scroll):**
  * **Posisi Roket:** Mendarat di area tengah-kanan atau tengah atas lengkungan permukaan Bulan (`x: "68vw"` atau `"50vw"`, `y: "58vh"`).
  * **Elemen Planet & Lingkungan (Bulan):**
    * Di bagian **bawah layar** (`bottom-0`), muncul permukaan Bulan berukuran besar dalam bentuk **setengah lingkaran (*semi-circle horizon*)** yang melengkung penuh selebar layar, menampilkan tekstur kawah bulan yang detail.
    * Saat masuk ke *section* ini, permukaan Bulan bergerak naik sedikit (*parallax rise*) seolah kamera sedang mendekat dan mendarat di permukaan Bulan.
    * **Atmosfer & Warna:** Langit berubah menjadi gelap pekat luar angkasa (`#050814` hingga `#0f172a`) dengan taburan bintang berkelip (*twinkling stars*) dan pendar cahaya perak/putih kebiruan (*lunar rim light*) di tepi lengkungan Bulan.
    * **Layout Konten:** Kartu-kartu proyek (*Showcase*) tersusun rapi di area atas/tengah-kiri di atas cakrawala Bulan.

### Tahap 3: Terbang Menembus Antariksa & Pendaratan di Mars (`Section: Experience / Contact`)

* **Fase Transisi Terbang ke Mars (66% – 82% Scroll):**
  * Roket kembali lepas landas dari cakrawala Bulan dengan gerakan melengkung lebar melintasi layar dari kanan ke kiri (`x: "68vw" -> "30vw" -> "25vw"`, `y: "58vh" -> "22vh" -> "60vh"`).
  * Selama fase melayang di ruang hampa ini, roket melakukan sedikit manuver rotasi (*banking*) dan partikel debu kosmik bergerak lebih cepat untuk memberi ilusi kecepatan tinggi.

* **Fase Mendarat di Mars (82% – 100% Scroll):**
  * **Posisi Roket:** Mendarat di atas permukaan Mars (`x: "25vw"`, `y: "64vh"`).
  * **Elemen Planet & Lingkungan (Mars):**
    * Di bagian **bawah layar**, lanskap berganti menjadi permukaan Mars dengan kontur tebing berbatu, bukit pasir merah (*dunes*), dan tekstur kawah berwarna terakota/merah karat.
    * **Atmosfer & Warna:** Latar belakang bertransisi mulus dari hitam luar angkasa menjadi atmosfer Mars yang hangat dan berdebu—gradasi merah tua gelap, jingga kecokelatan, hingga *amber* redup (`#1a090d` -> `#451a1a` -> `#9a3412` dengan kabut tipis di cakrawala).
    * **Partikel Lingkungan:** Muncul partikel debu merah halus yang melayang tertiup angin tipis di sekitar permukaan bawah.

## 4. Variasi Animasi Masuk Konten Per Halaman (Bukan Sekadar Scroll Lurus)

Setiap *section* harus memiliki karakteristik koreografi animasi konten yang unik agar terasa seperti berada di lingkungan gravitasi dan atmosfer yang berbeda:

| Section | Destinasi | Karakteristik Gerak Konten (`motion/react`) |
| :--- | :--- | :--- |
| **1. About** | **Bumi** | **Natural & Grounded:** Elemen lanskap (bukit, pohon, gunung) masuk secara berlapis dari kiri/bawah dengan *spring* yang kokoh (`stiffness: 120, damping: 20`). Kartu profil muncul dengan *fade-in* bersih dan *scale* halus (`0.96 -> 1`). |
| **2. Showcase** | **Bulan** | **Low-Gravity Float:** Kartu-kartu proyek masuk dengan efek melayang ringan (*zero-G drift*), sedikit rotasi acak tipis (`-2deg` hingga `2deg`) yang melurus saat mencapai posisi akhir, serta efek *hover* mengambang naik lebih tinggi saat disentuh kursor. |
| **3. Contact / Akhir** | **Mars** | **Atmospheric Reveal & Dust Drift:** Konten muncul dari balik efek kabut/debu atmosfer (*blur-to-sharp* `filter: blur(8px) -> blur(0px)`) disertai pergeseran horizontal menyamping mengikuti arah angin Mars. |

## 5. Panduan Teknis Implementasi (`motion/react` & Tailwind)

1. **Gunakan `useSpring` untuk Menghaluskan Input Scroll:**
   * Bungkus nilai `scrollYProgress` dari `useScroll()` dengan `useSpring(scrollYProgress, { stiffness: 70, damping: 24, restDelta: 0.001 })` sebelum dipetakan ke `useTransform`. Ini memastikan gerakan roket terasa memiliki bobot/inersia pesawat luar angkasa dan tidak patah-patah saat *user* memutar roda *mouse*.

2. **Pemetaan Multi-Titik (*Keyframe Arrays*):**
   * Gunakan array 7–9 titik pada `useTransform` untuk `rocketX`, `rocketY`, dan `rocketRotate` agar jalur terbang membentuk lengkungan organik (bukan garis lurus antar 3 titik).
   * Contoh struktur:
     ```tsx
     const progressPoints = [0, 0.15, 0.32, 0.42, 0.52, 0.66, 0.76, 0.88, 1];
     const rocketX = useTransform(smoothProgress, progressPoints, ["75vw", "20vw", "18vw", "52vw", "70vw", "68vw", "32vw", "24vw", "24vw"]);
     const rocketY = useTransform(smoothProgress, progressPoints, ["12vh", "58vh", "62vh", "22vh", "56vh", "58vh", "20vh", "62vh", "64vh"]);
     const rocketRotate = useTransform(smoothProgress, progressPoints, [-135, -10, 0, 32, -15, 0, -35, 12, 0]);
     ```

3. **Sinkronisasi Hitbox Visor dengan Transformasi Roket:**
   * Letakkan *layer* lingkaran foto (`<motion.div>` visor) di dalam *container* yang sama dengan gambar astronot-roket (`relative inline-block`), sehingga ketika roket bergerak (`x`, `y`, `rotate`, `scale`), posisi foto wajah dan area *hover* helm selalu ikut menempel presisi tanpa bergeser dari posisi helm.

4. **Responsivitas Mobile vs Desktop:**
   * Pada layar kecil (`< 768px`), perkecil skala roket (`scale: 0.65`) dan sesuaikan koordinat `rocketX` / `rocketY` agar roket mendarat di area bawah/tengah tanpa menutupi keterbacaan teks utama. Pada perangkat sentuh (*touchscreen*), izinkan juga interaksi *tap* pada helm astronot untuk memicu efek menyala (*toggle reveal*) selain *hover*.

## 6. Instruksi Prompt untuk *AI Coding Agent*

Salin dan berikan instruksi berikut kepada *coding agent* di proyek `D:\Portofolio`:

> Implementasikan sistem transisi *scrollytelling* perjalanan roket-astronot antar-planet (Bumi -> Bulan -> Mars) beserta visor foto interaktif pada portofolio React (`Vite` + `Tailwind CSS` + `motion/react`) di `D:\Portofolio` sesuai spesifikasi pada file `space_journey_transition_spec.md`:
>
> 1. Buat komponen `<PersistentAstronautRocket />` melayang (`fixed`, dengan `pointer-events-none` pada *wrapper* luar) menggunakan aset astronot naik roket berlatar transparan yang bergerak mengikuti `useScroll` + `useSpring` dengan jalur melengkung (*arc trajectory*) dan rotasi manuver otomatis.
>
> 2. Pasang *placeholder* foto profil berbentuk lingkaran (`rounded-full overflow-hidden` + lapisan kilau kaca helm) tepat di area kaca helm bulat astronot dengan `pointer-events-auto`: saat tidak di-*hover* foto terlihat tipis/samar (`opacity ~0.2`), dan saat kursor masuk ke area helm (`whileHover`) foto muncul jelas (`opacity ~0.95`) disertai efek pendar cahaya (*glow*) biru muda di sekeliling helm.
>
> 3. Buat lapisan latar belakang atmosfer dinamis (`fixed -z-20`) yang warnanya bertransisi halus mengikuti destinasi: langit biru cerah/atmosfer Bumi di bagian **About**, luar angkasa gelap berbintang di bagian **Showcase** (Bulan), dan atmosfer merah berdebu di bagian akhir (**Mars**).
>
> 4. Tambahkan elemen lanskap planet di tiap *section*: lanskap Bumi dengan bukit/pohon/gunung di sisi kiri untuk **About**, setengah permukaan Bulan berukuran besar di bagian bawah untuk **Showcase**, dan lanskap permukaan Mars berbatu/merah di bagian bawah untuk *section* terakhir.
>
> 5. Terapkan variasi animasi masuk yang berbeda di setiap *section* (grounded spring di Bumi, zero-G float di Bulan, dan atmospheric blur-drift di Mars) serta pastikan seluruh elemen tetap responsif dan tidak menutupi teks maupun tombol interaktif.