export interface ServicePackage {
  id: 'arsitektur' | 'interior' | 'design-build'
  name: string
  tagline: string
  recommended?: boolean
  priceHint: string
  priceUnit: string
  idealFor: string
  estimatedTimeline: string
  highlights: string[]
  deliverables: {
    konsep3D: boolean
    gambarKerjaDED: boolean
    rabTransparan: boolean
    bantuanPBG: boolean
    materialBoard: boolean
    eksekusiKonstruksi: boolean
    laporanMingguan: boolean
    garansiRetensi: string
  }
}

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'arsitektur',
    name: 'Desain Arsitektur',
    tagline: 'Perancangan menyeluruh dari konsep massa bangunan, kajian iklim tropis, hingga gambar kerja siap bangun.',
    priceHint: 'Mulai Rp 175.000',
    priceUnit: '/ m² luas bangunan',
    idealFor: 'Pemilik lahan yang sudah memiliki kontraktor pelaksana sendiri atau ingin mematangkan konsep sebelum lelang konstruksi.',
    estimatedTimeline: '6 – 10 Minggu',
    highlights: [
      'Analisis tapak, arah matahari, & sirkulasi angin pasif',
      'Konsep denah & visualisasi 3D fotorealistik eksterior',
      'Gambar Kerja Detail (DED) Arsitektur, Struktur, & MEP',
      'Estimasi Rencana Anggaran Biaya (RAB) acuan tender',
    ],
    deliverables: {
      konsep3D: true,
      gambarKerjaDED: true,
      rabTransparan: true,
      bantuanPBG: true,
      materialBoard: false,
      eksekusiKonstruksi: false,
      laporanMingguan: false,
      garansiRetensi: '2x Supervisi Berkala',
    },
  },
  {
    id: 'interior',
    name: 'Desain & Fit-Out Interior',
    tagline: 'Penataan ruang dalam, pencahayaan, kurasi material alami, hingga produksi furnitur custom siap huni.',
    priceHint: 'Mulai Rp 4,5 Jt',
    priceUnit: '/ m² (termasuk produksi & pasang)',
    idealFor: 'Renovasi rumah eksisting, apartemen, kafe, butik, atau ruang kantor yang ingin naik kelas tanpa ubah struktur besar.',
    estimatedTimeline: '8 – 14 Minggu',
    highlights: [
      'Layout ruang fungsional, tata cahaya, & sampel material fisik',
      'Visualisasi 3D setiap sudut ruang secara detail',
      'Produksi kabinet & furnitur bespoke di workshop mitra',
      'Instalasi lapangan rapi beserta styling akhir siap pakai',
    ],
    deliverables: {
      konsep3D: true,
      gambarKerjaDED: true,
      rabTransparan: true,
      bantuanPBG: false,
      materialBoard: true,
      eksekusiKonstruksi: true,
      laporanMingguan: true,
      garansiRetensi: 'Garansi 12 Bulan',
    },
  },
  {
    id: 'design-build',
    name: 'Design & Build (Turnkey)',
    tagline: 'Solusi satu pintu dari sketsa pertama, perizinan, hingga konstruksi penuh dengan RAB terkunci dan satu tim bertanggung jawab.',
    recommended: true,
    priceHint: 'Mulai Rp 8,5 Jt',
    priceUnit: '/ m² (All-in Arsitektur + Bangun)',
    idealFor: 'Pemilik rumah, villa, atau pelaku bisnis yang menginginkan kepastian anggaran, ketepatan jadwal, dan bebas repot koordinasi vendor.',
    estimatedTimeline: '5 – 12 Bulan',
    highlights: [
      'Potongan 40% biaya jasa desain jika lanjut konstruksi bersama kami',
      'RAB terbuka berbasis spesifikasi merek & volume terukur',
      'Laporan progres mingguan bergambar + kontrol kualitas 3 lapis',
      'Garansi struktur 10 tahun & garansi kebocoran/finishing 12 bulan',
    ],
    deliverables: {
      konsep3D: true,
      gambarKerjaDED: true,
      rabTransparan: true,
      bantuanPBG: true,
      materialBoard: true,
      eksekusiKonstruksi: true,
      laporanMingguan: true,
      garansiRetensi: 'Struktur 10 Th · Retensi 12 Bln',
    },
  },
]

export const DELIVERABLE_ROWS: {
  key: keyof ServicePackage['deliverables']
  label: string
  description: string
}[] = [
  {
    key: 'konsep3D',
    label: 'Kajian Iklim & Visualisasi 3D Fotorealistik',
    description: 'Simulasi pencahayaan alami dan pratinjau ruang sebelum pembangunan dimulai.',
  },
  {
    key: 'gambarKerjaDED',
    label: 'Gambar Kerja Lengkap (DED Arsitektur, Struktur, MEP)',
    description: 'Dokumen teknis detail sebagai acuan presisi di lapangan.',
  },
  {
    key: 'rabTransparan',
    label: 'Rencana Anggaran Biaya (RAB) Terperinci',
    description: 'Rincian volume, satuan pekerjaan, dan spesifikasi material tanpa biaya tersembunyi.',
  },
  {
    key: 'bantuanPBG',
    label: 'Dokumen Teknis Pengurusan PBG (Persetujuan Bangunan Gedung)',
    description: 'Kelengkapan gambar izin standar pemerintah daerah Jakarta & Bandung.',
  },
  {
    key: 'materialBoard',
    label: 'Kurasi Sampel Material Fisik (Material Board)',
    description: 'Sentuh langsung sampel batu alam, kayu, plester kapur, dan kain sebelum produksi.',
  },
  {
    key: 'eksekusiKonstruksi',
    label: 'Manajemen & Pelaksanaan Konstruksi Penuh',
    description: 'Pengadaan material, tenaga kerja tersertifikasi, serta site manager khusus.',
  },
  {
    key: 'laporanMingguan',
    label: 'Laporan Progres Mingguan & Kurva-S',
    description: 'Dokumentasi foto mingguan, status bobot kerja, dan kontrol jadwal transparan.',
  },
  {
    key: 'garansiRetensi',
    label: 'Pendampingan & Garansi Pasca Serah Terima',
    description: 'Komitmen pemeliharaan dan jaminan kualitas setelah kunci diserahkan.',
  },
]

export const WORKFLOW_STEPS = [
  {
    step: '01',
    duration: 'Minggu 1',
    title: 'Konsultasi & Survei Tapak',
    description:
      'Membedah kebutuhan ruang, gaya hidup atau model bisnis Anda, batasan anggaran, serta melakukan pengukuran tapak dan kajian orientasi matahari secara langsung.',
  },
  {
    step: '02',
    duration: 'Minggu 2 – 5',
    title: 'Konsep Skematik & 3D',
    description:
      'Menyusun zonasi ruang, sirkulasi udara silang, palet material fisik, hingga visualisasi 3D fotorealistik dengan hingga 3 kali sesi penyempurnaan terarah.',
  },
  {
    step: '03',
    duration: 'Minggu 6 – 9',
    title: 'Gambar Kerja (DED) & RAB Final',
    description:
      'Mematangkan gambar struktur, mekanikal-elektrikal, plumbing, serta mengunci RAB terperinci beserta jadwal kurva-S agar tidak ada kejutan biaya saat konstruksi.',
  },
  {
    step: '04',
    duration: 'Bulan 3 – 10',
    title: 'Konstruksi & Pengawasan 3 Lapis',
    description:
      'Eksekusi di lapangan oleh tim sipil dan pengrajin interior kami dengan laporan foto mingguan, kontrol kualitas material, dan koordinasi langsung bersama arsitek prinsipal.',
  },
  {
    step: '05',
    duration: 'Serah Terima + 12 Bln',
    title: 'Handover & Masa Retensi',
    description:
      'Inspeksi daftar periksa detail bersama klien, penyerahan buku panduan perawatan bangunan, serta masa garansi kebocoran/finishing 12 bulan dan struktur 10 tahun.',
  },
]

export const FAQS = [
  {
    question: 'Apakah biaya pembangunan pasti membengkak di tengah jalan?',
    answer:
      'Di Rupa Ruang Studio, kami hanya masuk tahap konstruksi setelah Gambar Kerja (DED) dan pilihan material dikunci di awal. Selama tidak ada penambahan lingkup kerja (variation order) di luar kontrak dari pihak pemilik, nilai kontrak bersifat tetap dan transparan.',
  },
  {
    question: 'Bagaimana skema pembayaran untuk paket Desain maupun Design & Build?',
    answer:
      'Pembayaran selalu berbasis progres terukur (termin). Untuk jasa desain dibagi 3 termin (DP 30%, Persetujuan Konsep & 3D 40%, Penyerahan DED & RAB 30%). Untuk konstruksi dibagi berdasarkan pencapaian bobot lapangan (Kurva-S) dengan menahan 5% dana retensi selama masa pemeliharaan.',
  },
  {
    question: 'Apakah Rupa Ruang menerima proyek renovasi rumah lama atau ruko sewaan?',
    answer:
      'Ya, sekitar 50% portofolio kami adalah renovasi menyeluruh hunian lama, restorasi rumah heritage, dan fit-out komersial (kafe, klinik, butik, kantor) di Jabodetabek dan Bandung. Kami selalu memulai dengan audit struktur eksisting agar renovasi aman dan efisien.',
  },
  {
    question: 'Apakah melayani proyek di luar Jakarta dan Bandung?',
    answer:
      'Untuk layanan Desain Arsitektur & Interior kami melayani seluruh Indonesia (termasuk Bali, Surabaya, Yogyakarta, dan Semarang). Untuk layanan Design & Build (konstruksi penuh), fokus utama kami adalah Jabodetabek, Bandung Raya, dan Bali dengan proyek minimum 120 m².',
  },
  {
    question: 'Berapa kali revisi desain yang diberikan pada tahap konsep?',
    answer:
      'Kami menyediakan 3 putaran revisi mayor terstruktur pada tahap skematik denah dan 2 putaran penyesuaian material/detail pada tahap 3D. Pendekatan brief mendalam di awal membuat mayoritas klien sudah mantap sejak presentasi kedua.',
  },
  {
    question: 'Apakah bisa membantu pengurusan PBG (pengganti IMB)?',
    answer:
      'Bisa. Seluruh gambar arsitektur dan perhitungan struktur kami disusun oleh arsitek berlisensi STRA/IAI dan tenaga ahli struktur bersertifikat, sehingga siap diunggah ke sistem SIMBG untuk pengurusan PBG bersama konsultan perizinan mitra kami.',
  },
]

export const STUDIO_TEAM = [
  {
    name: 'Ir. Dimas Prakoso, IAI',
    role: 'Principal Architect & Co-Founder',
    initials: 'DP',
    alumni: 'Arsitektur ITB · 14 Tahun Pengalaman',
    bio: 'Memimpin arah desain arsitektur tropis pasif dan proyek hunian residensial. Berpengalaman di studio arsitektur Jakarta dan Singapura sebelum mendirikan Rupa Ruang pada 2018.',
  },
  {
    name: 'Ayu Ratnasari, M.Ds',
    role: 'Interior & Material Director',
    initials: 'AR',
    alumni: 'Desain Interior FSRD ITB · 11 Tahun Pengalaman',
    bio: 'Bertanggung jawab atas kurasi material alami Nusantara, pencahayaan arsitektural, dan detail ruang komersial hospitality serta restorasi interior.',
  },
  {
    name: 'Bambang Kurniawan, S.T.',
    role: 'Head of Construction & Engineering',
    initials: 'BK',
    alumni: 'Teknik Sipil UI · 16 Tahun Pengalaman',
    bio: 'Memastikan seluruh rancangan terealisasi presisi di lapangan—mulai dari pengendalian RAB, jadwal Kurva-S, hingga standar ketahanan struktur dan waterproofing.',
  },
  {
    name: 'Sinta Maharani, S.Ars',
    role: 'Senior Project Architect (Studio Bandung)',
    initials: 'SM',
    alumni: 'Arsitektur UNPAR · 8 Tahun Pengalaman',
    bio: 'Memimpin operasional studio Bandung dengan spesialisasi renovasi rumah berkontur, adaptasi bangunan heritage Braga, dan integrasi lanskap pegunungan.',
  },
]

export const STUDIO_OFFICES = [
  {
    city: 'Jakarta Selatan',
    label: 'Studio Utama & Material Library',
    address: 'Jl. Kemang Timur Raya No. 48B, Bangka, Mampang Prapatan, Jakarta Selatan 12730',
    hours: 'Senin – Jumat: 09.00 – 17.30 WIB · Sabtu: Dengan Janji Temu',
    phone: '+62 812-0000-4821 (Simulasi Demo)',
    email: 'jakarta@ruparuang.id',
  },
  {
    city: 'Bandung',
    label: 'Studio Desain & Workshop Sampel',
    address: 'Jl. Ir. H. Juanda (Dago) No. 182, Coblong, Kota Bandung, Jawa Barat 40135',
    hours: 'Senin – Jumat: 09.00 – 17.00 WIB · Sabtu: Dengan Janji Temu',
    phone: '+62 811-0000-1820 (Simulasi Demo)',
    email: 'bandung@ruparuang.id',
  },
]

export const STUDIO_RECOGNITIONS = [
  { year: '2026', title: 'IAI Jakarta Awards — Shortlisted Kategori Hunian Tropis', project: 'Rumah Teduh Kemang' },
  { year: '2025', title: 'Archinesia Featured Practice — Adaptive Reuse Indonesia', project: 'Paviliun Menteng 1962' },
  { year: '2025', title: 'HDII Interior Excellence — Hospitality & Retail', project: 'Galeri Karsa Braga' },
  { year: '2024', title: 'Indonesia Design Best Emerging Design-Build Studio', project: 'Profil Studio' },
]
