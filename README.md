# Rupa Ruang Studio — Website Company Profile & Konversi Studio Arsitektur, Interior & Design-Build

Proyek **Interactive Portfolio Demo** yang dirancang sebagai contoh standar tertinggi untuk website bisnis, *company profile*, dan *high-converting landing experience* di industri jasa bernilai proyek tinggi (Arsitektur, Desain Interior, & Kontraktor *Design & Build* Indonesia).

> **Catatan Demo:** Seluruh nama brand (*Rupa Ruang Studio*), proyek fiktif, alamat studio, kalkulasi RAB, dan formulir pemesanan jadwal bersifat simulasi interaktif di browser tanpa membutuhkan backend/database eksternal.

---

## Ringkasan Fitur Utama

- **Estetika *Warm Architectural Editorial* (Light Mode)**: Palet warna batu kapur hangat (`#F6F3EC`), charcoal gelap (`#1C1A17`), aksen terakota (`#9E5338`), tipografi editorial *Cormorant Garamond* + *Plus Jakarta Sans* + *JetBrains Mono* (dibundel lokal via `@fontsource`, cepat dan bebas *FOIT*).
- **6 Studi Kasus Proyek Lengkap + Filter Interaktif (`/proyek` & `/proyek/:slug`)**:
  - Filter berdasarkan kategori (*Hunian Tropis*, *Renovasi Interior*, *Ruang Komersial*, *Villa & Hospitality*), tombol khusus proyek *Before–After*, pencarian real-time, serta pengurutan.
  - **Slider Interaktif *Before–After*** pada 4 proyek renovasi/fit-out (*Rumah Lereng Dago*, *Kopi & Bistro Hening Senopati*, *Paviliun Menteng 1962*, dan *Galeri Karsa Braga*) dengan dukungan drag mouse, layar sentuh, keyboard panah, serta tombol cepat (`Sebelum` / `50/50` / `Sesudah`).
  - **Diagram Zonasi & Ventilasi Pasif SVG** untuk proyek bangun baru (*Rumah Teduh Kemang* & *Villa Tirta Lembah*), palet material fisik (*material swatches*), pembagian ruang, lightbox galeri, dan testimoni per proyek.
- **Perbandingan Paket Layanan & FAQ Interaktif (`/layanan`)**: Matriks perbandingan *Desain Arsitektur*, *Desain & Fit-Out Interior*, dan *Design & Build (Turnkey)*, timeline 5 tahap, komitmen garansi struktur 10 tahun, dan FAQ accordion.
- **Kalkulator Estimasi Biaya Rupiah (`/kalkulator`)**: Menghitung kisaran total investasi, acuan biaya per m², estimasi durasi bulan, dan rincian alokasi 4–5 pos biaya secara real-time berdasarkan jenis proyek, luas m², jumlah lantai, kelas material, dan wilayah. Hasil simulasi dapat diteruskan otomatis ke halaman Konsultasi.
- **Booking Konsultasi Multi-Langkah + Pratinjau Pesan WhatsApp (`/konsultasi`)**: Formulir 3 langkah dengan pemilih jadwal hari kerja, pengisian otomatis dari hasil kalkulator/studi kasus, kode booking simulasi, serta **kartu pratinjau pesan WhatsApp otomatis** yang bisa disalin dalam 1 klik (tanpa membuka nomor palsu).
- **Siap Deploy SPA**: Dilengkapi `vercel.json` dan `public/_redirects` (Netlify) agar refresh langsung pada sub-halaman seperti `/proyek/rumah-lereng-dago` tidak pernah menghasilkan error 404.

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing**: React Router v7
- **Ikon**: `lucide-react`
- **Tipografi Lokal**: `@fontsource/cormorant-garamond`, `@fontsource/plus-jakarta-sans`, `@fontsource/jetbrains-mono`

---

## Cara Menjalankan Secara Lokal

```bash
# 1. Install dependensi
npm install

# 2. Jalankan mode pengembangan (development server)
npm run dev

# 3. Jalankan tes unit, lint, & build produksi
npm test
npm run lint
npm run build

# 4. Pratinjau hasil build produksi
npm run preview
```

---

## Panduan Deploy Cepat (Gratis)

### Opsi 1 — Cloudflare Workers (Direkomendasikan · `cf deploy`)
Proyek ini sudah dikonfigurasi untuk **Cloudflare Workers Static Assets** melalui [`cloudflare.config.ts`](cloudflare.config.ts) dan `@cloudflare/vite-plugin` (`notFoundHandling: "single-page-application"` + Workers Observability Logs & Traces).
```bash
# Login interaktif (di laptop/komputer lokal) atau set CLOUDFLARE_API_TOKEN di CI
npx cf auth login
npm run deploy
```

### Opsi 2 — Vercel
1. Buka [vercel.com/new](https://vercel.com/new) dan hubungkan akun GitHub Anda.
2. Pilih repository `rupa-ruang-studio`.
3. Biarkan pengaturan default (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
4. Klik **Deploy**. File `vercel.json` sudah otomatis menangani SPA routing untuk seluruh sub-halaman.

### Opsi 3 — Netlify
1. Buka [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**.
2. Pilih repository `rupa-ruang-studio`.
3. Isi **Build command**: `npm run build` dan **Publish directory**: `dist`.
4. Klik **Deploy site**. File `netlify.toml` otomatis menangani SPA routing untuk seluruh sub-halaman.

---

## Kit Studi Kasus Siap Salin untuk Website Portofolio Anda

Bagian berikut dapat langsung Anda salin ke halaman atau kartu portofolio saat mempresentasikan karya ini kepada calon klien:

### Judul Kartu Portofolio
**Rupa Ruang Studio — Website Company Profile & Kalkulator Estimasi Studio Arsitektur**

### Kategori / Tag
`Company Profile` · `High-Conversion Landing Page` · `Interactive UI` · `React & Tailwind CSS`

### Ringkasan Singkat (untuk Preview Card)
Website company profile multi-halaman untuk studio arsitektur, interior, dan kontraktor *Design & Build* yang menggabungkan estetika editorial premium dengan fitur konversi interaktif: slider perbandingan *Before–After*, kalkulator simulasi anggaran Rupiah, dan alur booking survei dengan pratinjau pesan WhatsApp otomatis.

### Studi Kasus (Tantangan → Solusi → Nilai Bisnis bagi Klien)
- **Tantangan Bisnis**: Bisnis jasa bernilai proyek tinggi (arsitektur, kontraktor, klinik, properti) sering kehilangan calon klien potensial karena website mereka hanya berisi galeri statis tanpa kejelasan estimasi biaya, proses kerja, atau bukti transformasi proyek yang meyakinkan.
- **Solusi Desain & Teknis**:
  1. Merancang sistem desain *Warm Architectural Editorial* yang membangun persepsi kredibilitas kelas atas sejak detik pertama dibuka di desktop maupun ponsel.
  2. Menyematkan **Slider *Before–After* interaktif** langsung di beranda dan halaman studi kasus agar calon klien dapat membuktikan kualitas transformasi ruang secara visual.
  3. Membangun **Kalkulator Estimasi Biaya Rupiah** yang terhubung otomatis dengan formulir **Booking Konsultasi & Survei**, sehingga tim sales menerima *lead* yang sudah terkualifikasi (lengkap dengan jenis proyek, luas m², lokasi, dan kisaran anggaran).
- **Poin Jual Saat Pitching Klien**:
  - Performa super cepat (aset & font lokal, tanpa lag/FOIT, skor build bersih).
  - Responsif penuh di perangkat mobile (karena mayoritas calon klien di Indonesia membuka link dari WhatsApp/Instagram di ponsel).
  - Arsitektur fleksibel yang mudah diadaptasi untuk berbagai bisnis jasa premium lain (kontraktor, interior, properti, klinik, maupun konsultan B2B).
