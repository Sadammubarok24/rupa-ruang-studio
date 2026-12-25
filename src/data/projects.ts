import { STUDIO_IMAGES } from '../assets/images'

export type ProjectCategory =
  | 'Hunian Tropis'
  | 'Renovasi Interior'
  | 'Ruang Komersial'
  | 'Villa & Hospitality'

export interface MaterialSwatch {
  name: string
  origin: string
  hex: string
}

export interface ProjectMetric {
  label: string
  value: string
  detail: string
}

export interface ProjectCaseStudy {
  id: string
  slug: string
  indexNumber: string
  title: string
  subtitle: string
  category: ProjectCategory
  location: string
  city: string
  year: number
  scope: string
  landAreaSqm?: number
  buildingAreaSqm: number
  durationMonths: number
  budgetRangeLabel: string
  budgetNumericMid: number
  calculatorPresetType: 'bangun-baru' | 'renovasi' | 'interior' | 'komersial'
  featured: boolean
  coverImage: string
  gallery: {
    src: string
    caption: string
  }[]
  beforeAfter?: {
    beforeImage: string
    afterImage: string
    beforeLabel: string
    afterLabel: string
    caption: string
    highlights: string[]
  }
  summary: string
  challenge: string
  approach: string
  outcome: string
  metrics: ProjectMetric[]
  materials: MaterialSwatch[]
  spatialZones: {
    zone: string
    areaSqm: number
    note: string
  }[]
  clientTestimonial: {
    quote: string
    author: string
    role: string
  }
}

export const PROJECT_CATEGORIES: ('Semua' | ProjectCategory)[] = [
  'Semua',
  'Hunian Tropis',
  'Renovasi Interior',
  'Ruang Komersial',
  'Villa & Hospitality',
]

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'rumah-lereng-dago',
    slug: 'rumah-lereng-dago',
    indexNumber: '01',
    title: 'Rumah Lereng Dago',
    subtitle: 'Transformasi total dapur & ruang makan era 1995 menjadi ruang terbuka berbingkai hutan pinus.',
    category: 'Renovasi Interior',
    location: 'Dago Pakar, Bandung Utara',
    city: 'Bandung',
    year: 2026,
    scope: 'Renovasi Total & Fit-Out Interior (Design & Build)',
    landAreaSqm: 260,
    buildingAreaSqm: 195,
    durationMonths: 5,
    budgetRangeLabel: 'Rp 1,15 M – Rp 1,35 M',
    budgetNumericMid: 1250000000,
    calculatorPresetType: 'renovasi',
    featured: true,
    coverImage: STUDIO_IMAGES.rumahDagoAfter,
    gallery: [
      {
        src: STUDIO_IMAGES.rumahDagoAfter,
        caption: 'Area dapur bersih dan ruang makan pasca pembongkaran sekat masif, membuka panorama lereng Dago.',
      },
      {
        src: STUDIO_IMAGES.rumahDagoBefore,
        caption: 'Kondisi eksisting bangunan 1995 sebelum renovasi: pencahayaan redup, keramik lama, dan sirkulasi terpotong.',
      },
    ],
    beforeAfter: {
      beforeImage: STUDIO_IMAGES.rumahDagoBefore,
      afterImage: STUDIO_IMAGES.rumahDagoAfter,
      beforeLabel: 'Sebelum · Kondisi 1995',
      afterLabel: 'Sesudah · Rupa Ruang 2026',
      caption: 'Geser garis tengah untuk melihat transformasi struktur kolom, bukaan jendela penuh, dan island travertine monolitik.',
      highlights: [
        'Penggantian total kusen jendela menjadi kaca penuh bingkai ramping menuju lembah pinus',
        'Island monolitik batu travertine honed dengan kabinet kayu jati fluted kustom',
        'Pelapisan dinding lime-wash kapur hangat dan perapian jalur MEP tersembunyi',
      ],
    },
    summary:
      'Keluarga muda di Bandung Utara ingin menghidupkan kembali rumah warisan tahun 1995 tanpa meninggalkan memori lanskap lembah Dago yang mengelilinginya.',
    challenge:
      'Tata letak dapur dan ruang makan lama terasa pengap akibat material kabinet gelap, lantai keramik mengilap yang dingin, serta pencahayaan neon yang tidak mendukung kenyamanan aktivitas keluarga.',
    approach:
      'Kami mempertahankan kerangka kolom struktur utama dan balok kayu atap yang masih prima, lalu membuka proporsi jendela dari lantai hingga balok agar kabut pagi Bandung menyatu dengan palet travertine, semen poles hangat, dan kayu jati lokal.',
    outcome:
      'Ruang makan dan dapur berubah menjadi pusat interaksi keluarga yang terang sepanjang hari, memangkas ketergantungan lampu buatan hingga sore hari sekaligus meningkatkan nilai properti secara signifikan.',
    metrics: [
      { label: 'Cahaya Alami', value: '+74%', detail: 'Peningkatan iluminasi ruang siang hari' },
      { label: 'Efisiensi Ruang', value: '+28 m²', detail: 'Ruang gerak efektif tanpa tambah luas bangunan' },
      { label: 'Ketepatan RAB', value: '99,2%', detail: 'Realisasi akhir sesuai kontrak kerja awal' },
    ],
    materials: [
      { name: 'Travertine Honed Beige', origin: 'Tulungagung & Import Cut', hex: '#D8C9B2' },
      { name: 'Jati Fluted Natural Oil', origin: 'Jepara Perhutani', hex: '#7C4F32' },
      { name: 'Plaster Lime-Wash Pasir', origin: 'Finishing Tangan Studio', hex: '#CFC6B8' },
      { name: 'Microcement Matte Hangat', origin: 'Lantai Tanpa Nat', hex: '#B9B0A2' },
    ],
    spatialZones: [
      { zone: 'Dapur Bersih & Island Travertine', areaSqm: 44, note: 'Zonasi segitiga kerja ergonomis' },
      { zone: 'Ruang Makan Panorama Lembah', areaSqm: 38, note: 'Kapasitas 8 orang dengan ventilasi silang' },
      { zone: 'Dapur Kotor & Area Servis Tersembunyi', areaSqm: 26, note: 'Akses pintu kamuflase sejajar kabinet' },
      { zone: 'Ruang Keluarga & Teras Samping', areaSqm: 87, note: 'Koneksi visual langsung ke taman belakang' },
    ],
    clientTestimonial: {
      quote:
        'Kami sempat khawatir renovasi rumah tua akan membengkak biayanya. Tim Rupa Ruang sangat rapi dari gambar kerja sampai pengawasan lapangan—hasilnya jauh melampaui render 3D awal.',
      author: 'Nadia & Bagas Prawira',
      role: 'Pemilik Rumah Lereng Dago, Bandung',
    },
  },
  {
    id: 'kopi-bistro-hening-senopati',
    slug: 'kopi-bistro-hening-senopati',
    indexNumber: '02',
    title: 'Kopi & Bistro Hening',
    subtitle: 'Alih fungsi ruko beton mentah Senopati menjadi ruang seduh terakota bermandikan skylight alami.',
    category: 'Ruang Komersial',
    location: 'Senopati, Jakarta Selatan',
    city: 'Jakarta',
    year: 2026,
    scope: 'Interior Komersial & Kontraktor Fit-Out (Turnkey)',
    buildingAreaSqm: 165,
    durationMonths: 3.5,
    budgetRangeLabel: 'Rp 980 Jt – Rp 1,20 M',
    budgetNumericMid: 1090000000,
    calculatorPresetType: 'komersial',
    featured: true,
    coverImage: STUDIO_IMAGES.kopiSenopatiAfter,
    gallery: [
      {
        src: STUDIO_IMAGES.kopiSenopatiAfter,
        caption: 'Bar espresso travertine melengkung mengelilingi pohon zaitun di bawah bukaan skylight berbingkai lembut.',
      },
      {
        src: STUDIO_IMAGES.kopiSenopatiBefore,
        caption: 'Kondisi awal unit ruko eksisting dengan plafon akustik lama, pipa terekspos, dan dinding semen mentah.',
      },
    ],
    beforeAfter: {
      beforeImage: STUDIO_IMAGES.kopiSenopatiBefore,
      afterImage: STUDIO_IMAGES.kopiSenopatiAfter,
      beforeLabel: 'Sebelum · Ruko Eksisting',
      afterLabel: 'Sesudah · Fit-Out Komersial',
      caption: 'Perubahan ruko beton kasar berplafon grid menjadi ruang hospitality dengan bar kurva travertine dan pencahayaan skylight.',
      highlights: [
        'Pembongkaran plafon akustik untuk memaksimalkan tinggi ruang dan membentuk corong skylight mulus',
        'Bar kopi lengkung 7,4 meter berlapis batu travertine untuk mengarahkan alur antrean tamu',
        'Sistem akustik tersembunyi & pelapisan dinding kapur terakota hangat anti-lembap',
      ],
    },
    summary:
      'Sebuah brand roastery independen membutuhkan flagship space di koridor padat Senopati yang terasa tenang, fotogenik tanpa berlebihan, serta siap beroperasi cepat sebelum masa sewa berjalan.',
    challenge:
      'Bangunan ruko eksisting memiliki kolom struktur tebal di sisi kiri, instalasi pipa acak, plafon rendah, dan akustik gema tinggi yang tidak kondusif untuk bistro harian.',
    approach:
      'Alih-alih menyembunyikan bukaan skylight lama yang bocor, kami menjadikannya pusat dramatisasi ruang dengan siluet lengkung plaster terakota. Bar kopi dibuat melengkung mengitari pohon hidup agar tamu dan barista terhubung dalam satu sirkulasi cair.',
    outcome:
      'Konstruksi rampung 10 hari lebih cepat dari jadwal peluncuran. Dalam 3 bulan pertama, rata-rata waktu tinggal tamu meningkat dan ruang ini menjadi destinasi favorit pertemuan kreatif Jakarta Selatan.',
    metrics: [
      { label: 'Kapasitas Duduk', value: '54 Kursi', detail: 'Optimalisasi sirkulasi tanpa terasa sempit' },
      { label: 'Durasi Fit-Out', value: '14 Minggu', detail: 'Selesai tepat waktu sebelum grand opening' },
      { label: 'Kenaikan Traffic', value: '2,4x', detail: 'Pertumbuhan kunjungan organik kuartal pertama' },
    ],
    materials: [
      { name: 'Lime-Wash Terakota Lembut', origin: 'Pigmen Mineral Alami', hex: '#C3947A' },
      { name: 'Travertine Vein-Cut', origin: 'Counter Bar Monolitik', hex: '#CCB89E' },
      { name: 'Anyaman Rotan & Jati Solid', origin: 'Pengrajin Cirebon', hex: '#A47D55' },
      { name: 'Microcement Abu Pasir', origin: 'Heavy-Duty Komersial', hex: '#AEA79D' },
    ],
    spatialZones: [
      { zone: 'Island Espresso Bar & Slow Bar', areaSqm: 42, note: 'Alur kerja 4 barista dengan utilitas bawah lantai' },
      { zone: 'Area Duduk Banquette & Komunal', areaSqm: 78, note: 'Bantalan akustik terintegrasi di sandaran' },
      { zone: 'Dapur Pastry & Penyimpanan', areaSqm: 28, note: 'Sistem exhaust rendah kebisingan' },
      { zone: 'Area Kasir, Retail Biji Kopi & Toilet', areaSqm: 17, note: 'Akses mudah dekat pintu masuk' },
    ],
    clientTestimonial: {
      quote:
        'Untuk bisnis F&B, setiap minggu keterlambatan konstruksi adalah kerugian sewa. Rupa Ruang memahami jadwal komersial sekaligus menjaga detail estetika sampai ke sambungan batu dan pencahayaan.',
      author: 'Raka Mahendra',
      role: 'Co-Founder Kopi & Bistro Hening',
    },
  },
  {
    id: 'paviliun-menteng-1962',
    slug: 'paviliun-menteng-1962',
    indexNumber: '03',
    title: 'Paviliun Menteng 1962',
    subtitle: 'Restorasi arsitektur hunian heritage Jakarta Pusat dengan pelestarian rangka atap jati tua.',
    category: 'Renovasi Interior',
    location: 'Menteng, Jakarta Pusat',
    city: 'Jakarta',
    year: 2025,
    scope: 'Restorasi Arsitektur Heritage & Interior',
    landAreaSqm: 480,
    buildingAreaSqm: 340,
    durationMonths: 8,
    budgetRangeLabel: 'Rp 2,60 M – Rp 3,10 M',
    budgetNumericMid: 2850000000,
    calculatorPresetType: 'renovasi',
    featured: true,
    coverImage: STUDIO_IMAGES.paviliunMentengAfter,
    gallery: [
      {
        src: STUDIO_IMAGES.paviliunMentengAfter,
        caption: 'Ruang keluarga terbuka ke beranda taman melalui pintu lengkung baja hitam dan langit-langit kasau jati asli.',
      },
      {
        src: STUDIO_IMAGES.paviliunMentengBefore,
        caption: 'Kondisi rumah 1962 sebelum restorasi: dinding lembap mengelupas, daun jendela lapuk, dan lantai kusam.',
      },
    ],
    beforeAfter: {
      beforeImage: STUDIO_IMAGES.paviliunMentengBefore,
      afterImage: STUDIO_IMAGES.paviliunMentengAfter,
      beforeLabel: 'Sebelum · Bangunan 1962',
      afterLabel: 'Sesudah · Restorasi 2025',
      caption: 'Pelestarian proporsi lengkung asli dan rangka atap kayu jati dipadukan bukaan kaca baja modern serta lantai teraso poles.',
      highlights: [
        'Restorasi penuh rangka kayu jati asli tahun 1962 dengan perawatan anti-rayap & finishing minyak alami',
        'Penggantian kusen lapuk menjadi pintu lengkung baja kustom bermaterial kaca bening berinsulasi',
        'Perbaikan kelembapan kapiler dinding dengan plester kapur breathable dan lantai teraso cor in-situ',
      ],
    },
    summary:
      'Menghormati jejak arsitektur tropis kolonial Menteng tahun 1962 sekaligus memutakhirkan sistem utilitas, kenyamanan termal, dan keluwesan ruang bagi tiga generasi keluarga.',
    challenge:
      'Bangunan lama mengalami rembesan air tanah (rising damp) di kaki dinding, instalasi listrik yang usang, serta pintu krepyak lama yang menutup potensi cahaya ke ruang tengah.',
    approach:
      'Kami melakukan audit struktur menyeluruh dan mempertahankan seluruh lengkung dinding serta struktur plafon kayu jati yang berusia enam dekade. Sistem waterproofing injeksi dan plester kapur memungkinkan dinding tetap bernapas, sementara pintu kaca lengkung menghadirkan transisi mulus ke taman belakang.',
    outcome:
      'Rumah heritage kembali hidup dengan kesejukan alami khas plafon 4,5 meter, menghadirkan karakter museum-like yang hangat tanpa terasa kaku atau kuno.',
    metrics: [
      { label: 'Kayu Jati Terselamatkan', value: '92%', detail: 'Struktur atap & balok asli berhasil direstorasi' },
      { label: 'Penurunan Kelembapan', value: '-38%', detail: 'Pasca sistem drainase & plester breathable' },
      { label: 'Tinggi Plafon Bersih', value: '4,5 m', detail: 'Menjaga sirkulasi udara panas naik alami' },
    ],
    materials: [
      { name: 'Jati Restorasi 1962', origin: 'Material Eksisting Dipulihkan', hex: '#68452C' },
      { name: 'Teraso Cor In-Situ Krem', origin: 'Agregat Marmer Lokal', hex: '#DDD4C3' },
      { name: 'Baja Profil Hitam Matte', origin: 'Fabrikasi Pintu Lengkung', hex: '#232220' },
      { name: 'Plester Kapur Breathable', origin: 'Anti-Lembap Heritage', hex: '#DFD5C5' },
    ],
    spatialZones: [
      { zone: 'Ruang Tamu & Beranda Taman', areaSqm: 96, note: 'Tiga bukaan lengkung langsung ke kebun' },
      { zone: 'Ruang Makan Keluarga & Perpustakaan', areaSqm: 68, note: 'Akses sejuk tanpa sekat permanen' },
      { zone: '3 Kamar Tidur Utama & Tamu', areaSqm: 124, note: 'Kamar mandi dengan skylight taman kering' },
      { zone: 'Paviliun Belakang & Area Servis', areaSqm: 52, note: 'Terpisah melalui koridor beratap' },
    ],
    clientTestimonial: {
      quote:
        'Tidak banyak kontraktor yang sabar menangani rumah tua Menteng dengan penuh hormat. Rupa Ruang menjaga jiwa rumah kakek kami tetap utuh, namun kini jauh lebih terang dan nyaman ditinggali.',
      author: 'Dr. Hendra Wijaya',
      role: 'Pemilik Paviliun Menteng 1962',
    },
  },
  {
    id: 'rumah-teduh-kemang',
    slug: 'rumah-teduh-kemang',
    indexNumber: '04',
    title: 'Rumah Teduh Kemang',
    subtitle: 'Hunian tropis modern dengan kisi-kisi kayu jati, kolam refleksi, dan taman dalam dua lantai.',
    category: 'Hunian Tropis',
    location: 'Kemang Timur, Jakarta Selatan',
    city: 'Jakarta',
    year: 2026,
    scope: 'Arsitektur, Interior & Konstruksi Penuh (Design & Build)',
    landAreaSqm: 360,
    buildingAreaSqm: 310,
    durationMonths: 11,
    budgetRangeLabel: 'Rp 3,40 M – Rp 3,90 M',
    budgetNumericMid: 3650000000,
    calculatorPresetType: 'bangun-baru',
    featured: true,
    coverImage: STUDIO_IMAGES.heroKemangFacade,
    gallery: [
      {
        src: STUDIO_IMAGES.heroKemangFacade,
        caption: 'Fasad barat terlindungi kisi kayu jati vertikal, tritisan beton dalam, dan kolam refleksi penyejuk mikroklimat.',
      },
      {
        src: STUDIO_IMAGES.rumahTeduhLiving,
        caption: 'Ruang keluarga berplafon ganda yang membuka ke taman dalam privat dengan pencahayaan tropis terfilter.',
      },
    ],
    summary:
      'Dirancang dari lahan kosong menghadap barat di Kemang Timur, Rumah Teduh membuktikan bahwa hunian urban Jakarta dapat tetap teduh, hemat energi, dan menyatu dengan taman tanpa mengorbankan privasi.',
    challenge:
      'Orientasi lahan menghadap barat menghasilkan paparan panas matahari sore yang ekstrem, sementara pemilik menginginkan bukaan kaca lebar serta suasana tenang di tengah kepadatan Kemang.',
    approach:
      'Kami membentuk konfigurasi massa huruf-L yang memeluk kolam refleksi dan taman dalam. Lantai dua dibungkus secondary skin kisi jati yang dapat digeser sebagai penyaring radiasi panas, sementara ruang keluarga berplafon ganda menarik udara sejuk melintasi permukaan air.',
    outcome:
      'Suhu ruang dalam turun rata-rata 4,2°C dibanding udara luar pada siang terik, menghadirkan keteduhan alami sekaligus menghemat konsumsi pendingin udara bulanan keluarga.',
    metrics: [
      { label: 'Reduksi Suhu Ruang', value: '-4,2°C', detail: 'Efek pasif kolam refleksi & kisi jati' },
      { label: 'Hemat Listrik AC', value: '34%', detail: 'Berbanding rata-rata rumah seukuran di Jakarta' },
      { label: 'Rasio Ruang Hijau', value: '41%', detail: 'Taman depan, inner court & planter lantai 2' },
    ],
    materials: [
      { name: 'Batu Kapur Sand-Blasted', origin: 'Fasad & Dinding Utama', hex: '#D6C8B0' },
      { name: 'Kisi Jati Solid Oven', origin: 'Secondary Skin Barat', hex: '#835334' },
      { name: 'Beton Ekspos Halus', origin: 'Tritisan Kantilever', hex: '#A59E92' },
      { name: 'Batu Sukabumi Gelap', origin: 'Kolam Refleksi Alami', hex: '#3A4640' },
    ],
    spatialZones: [
      { zone: 'Ruang Keluarga Double-Height & Inner Court', areaSqm: 92, note: 'Jantung ventilasi silang hunian' },
      { zone: 'Kolam Refleksi & Teras Depan', areaSqm: 58, note: 'Pendingin mikroklimat angin barat' },
      { zone: 'Kamar Utama & 3 Kamar Anak (Lantai 2)', areaSqm: 112, note: 'Terlindung kisi kayu geser' },
      { zone: 'Ruang Kerja, Dapur & Area Servis', areaSqm: 48, note: 'Sirkulasi terpisah untuk ART' },
    ],
    clientTestimonial: {
      quote:
        'Setiap tamu yang masuk selalu kaget karena ruang keluarga terasa sejuk padahal AC belum dinyalakan. Penjelasan teknis soal arah angin dan matahari sejak tahap konsep benar-benar terbukti.',
      author: 'Arif & Sekar Santoso',
      role: 'Pemilik Rumah Teduh Kemang',
    },
  },
  {
    id: 'villa-tirta-lembah-ubud',
    slug: 'villa-tirta-lembah-ubud',
    indexNumber: '05',
    title: 'Villa Tirta Lembah',
    subtitle: 'Sanctuary tropis bertengger di tepi jurang Ubud dengan kolam batu Sukabumi dan paviliun kayu ulin.',
    category: 'Villa & Hospitality',
    location: 'Sayan, Ubud, Bali',
    city: 'Bali',
    year: 2025,
    scope: 'Arsitektur, Interior & Supervisi Konstruksi',
    landAreaSqm: 520,
    buildingAreaSqm: 290,
    durationMonths: 10,
    budgetRangeLabel: 'Rp 3,80 M – Rp 4,40 M',
    budgetNumericMid: 4100000000,
    calculatorPresetType: 'bangun-baru',
    featured: false,
    coverImage: STUDIO_IMAGES.villaTirtaUbud,
    gallery: [
      {
        src: STUDIO_IMAGES.villaTirtaUbud,
        caption: 'Dek batu limestone dan kolam infinity hijau zamrud menghadap langsung ke lembah kelapa Sayan.',
      },
    ],
    summary:
      'Villa privat tiga kamar untuk hunian liburan sekaligus aset sewa hospitality kelas atas di tepian lembah Ubud, mengutamakan material lokal Bali yang menua dengan indah.',
    challenge:
      'Kontur tanah curam dengan beda elevasi 6 meter menuntut rekayasa struktur penahan tanah yang aman, tanpa merusak vegetasi pohon kelapa dan pakis hutan eksisting di bibir jurang.',
    approach:
      'Bangunan dipecah menjadi dua paviliun ringan berstruktur kayu dan batu paras lokal yang mengikuti kontur alami lahan. Kolam infinity berlapis batu hijau Sukabumi berfungsi sebagai batas visual lembut yang memantulkan kabut pagi lembah.',
    outcome:
      'Mencapai tingkat okupansi sewa tahunan 84% pada tahun pertama operasionalnya dengan tarif malam premium, membuktikan nilai investasi desain arsitektur yang kontekstual.',
    metrics: [
      { label: 'Tingkat Okupansi', value: '84%', detail: 'Rata-rata hunian tahun pertama operasional' },
      { label: 'Material Lokal', value: '88%', detail: 'Batu paras, Sukabumi & kayu reklamasi Nusantara' },
      { label: 'Pohon Eksisting Terjaga', value: '14 Pohon', detail: 'Penempatan massa mengikuti akar vegetasi lama' },
    ],
    materials: [
      { name: 'Batu Hijau Sukabumi', origin: 'Kolam Infinity Alami', hex: '#4B6B5F' },
      { name: 'Batu Paras Kerobokan', origin: 'Dinding & Dek Teras', hex: '#DFD2BC' },
      { name: 'Kayu Ulin & Bengkirai', origin: 'Struktur Paviliun & Teritisan', hex: '#4F3424' },
      { name: 'Linen Tenun Alami', origin: 'Soft Furnishing Outdoor', hex: '#E8E1D5' },
    ],
    spatialZones: [
      { zone: 'Paviliun Living, Dining & Dapur Terbuka', areaSqm: 98, note: 'Pintu lipat penuh menghadap lembah' },
      { zone: 'Infinity Pool & Sun Deck', areaSqm: 64, note: 'Panjang kolam 11,5 meter sejajar jurang' },
      { zone: '3 Suite Kamar Tidur Privat', areaSqm: 102, note: 'Dilengkapi taman mandi semi-terbuka' },
      { zone: 'Ruang Utilitas, Pompa & Staf', areaSqm: 26, note: 'Terletak di bawah dek mengikuti kontur' },
    ],
    clientTestimonial: {
      quote:
        'Sebagai investor villa, kami butuh arsitek yang paham bukan hanya keindahan foto, tapi juga kemudahan perawatan di iklim lembap Ubud dan daya tarik sewa. Proyek ini melampaui target ROI kami.',
      author: 'Maya Kusuma',
      role: 'Pemilik Villa Tirta Lembah, Ubud',
    },
  },
  {
    id: 'galeri-karsa-braga',
    slug: 'galeri-karsa-braga',
    indexNumber: '06',
    title: 'Galeri Karsa Braga',
    subtitle: 'Transformasi toko tua Bandung menjadi ruang pamer keramik & tekstil berkonsep galeri tenang.',
    category: 'Ruang Komersial',
    location: 'Kawasan Braga, Bandung',
    city: 'Bandung',
    year: 2025,
    scope: 'Desain Interior & Fit-Out Retail Flagship',
    buildingAreaSqm: 140,
    durationMonths: 3,
    budgetRangeLabel: 'Rp 760 Jt – Rp 920 Jt',
    budgetNumericMid: 840000000,
    calculatorPresetType: 'komersial',
    featured: false,
    coverImage: STUDIO_IMAGES.galeriBragaAfter,
    gallery: [
      {
        src: STUDIO_IMAGES.galeriBragaAfter,
        caption: 'Relung lengkung berpencahayaan tidak langsung dan plinth batu travertine membingkai kriya lokal layaknya museum.',
      },
      {
        src: STUDIO_IMAGES.galeriBragaBefore,
        caption: 'Ruang toko eksisting sebelum renovasi dengan dinding cat mengelupas, lantai keramik kusam, dan lampu neon.',
      },
    ],
    beforeAfter: {
      beforeImage: STUDIO_IMAGES.galeriBragaBefore,
      afterImage: STUDIO_IMAGES.galeriBragaAfter,
      beforeLabel: 'Sebelum · Toko Lama',
      afterLabel: 'Sesudah · Galeri Flagship',
      caption: 'Pembaruan menyeluruh relung lengkung lama dengan pencahayaan tersembunyi, lantai microcement mulus, dan display travertine.',
      highlights: [
        'Penguatan siluet tiga relung lengkung dinding dengan hidden warm cove lighting 2700K',
        'Penggantian keramik retak menjadi microcement mulus tanpa sambungan untuk kesan ruang lega',
        'Pembuatan plinth pamer monolitik batu travertine modular yang mudah ditata ulang tiap pameran',
      ],
    },
    summary:
      'Brand kriya keramik dan tenun asal Bandung menginginkan flagship gallery di kawasan bersejarah Braga yang mampu mengangkat persepsi nilai produk tanpa mendistraksi keindahan objek pamer.',
    challenge:
      'Ruang komersial eksisting terasa kusam dan datar dengan lampu neon menyilaukan, dinding berlubang bekas rak lama, serta lantai keramik yang pecah di beberapa titik.',
    approach:
      'Kami memperlakukan relung lengkung eksisting sebagai bingkai alami produk, menambahkan pencahayaan tidak langsung yang lembut, lalu menyatukan seluruh lantai dengan microcement hangat dan balok-balok display travertine dengan ketinggian bertingkat.',
    outcome:
      'Ruang pamer langsung menarik perhatian kurator dan wisatawan Bandung, meningkatkan nilai transaksi rata-rata (average order value) sebesar 46% berkat pengalaman belanja yang tenang dan berkelas.',
    metrics: [
      { label: 'Nilai Transaksi Rata-Rata', value: '+46%', detail: 'Peningkatan pasca rebranding ruang flagship' },
      { label: 'Durasi Pengerjaan', value: '12 Minggu', detail: 'Dari pembongkaran hingga instalasi lighting' },
      { label: 'Fleksibilitas Display', value: 'Modular', detail: 'Plinth travertine dapat disusun ulang berkala' },
    ],
    materials: [
      { name: 'Travertine Modular Block', origin: 'Meja Pamer & Plinth', hex: '#D4C2A8' },
      { name: 'Lime-Wash Pasir Hangat', origin: 'Dinding & Relung Lengkung', hex: '#D8CEBE' },
      { name: 'Microcement Matte', origin: 'Lantai Galeri Seamless', hex: '#C6BEB1' },
      { name: 'Kayu Jati Solid Tua', origin: 'Bangku Istirahat & Rak', hex: '#7F5234' },
    ],
    spatialZones: [
      { zone: 'Ruang Pamer Utama & Plinth Modular', areaSqm: 82, note: 'Sirkulasi keliling bebas hambatan' },
      { zone: 'Relung Pameran Koleksi Terbatas', areaSqm: 22, note: 'Pencahayaan CRI 97 untuk akurasi warna tekstil' },
      { zone: 'Taman Belakang & Sudut Baca', areaSqm: 20, note: 'Bukaan kaca lengkung penuh ke taman tropis' },
      { zone: 'Gudang Stok & Meja Transaksi', areaSqm: 16, note: 'Tersembunyi di belakang partisi kayu' },
    ],
    clientTestimonial: {
      quote:
        'Pengunjung sekarang tidak sekadar melihat barang lalu pergi—mereka betah duduk, menyentuh tekstur keramik, dan menikmati cahayanya. Ruang ini benar-benar menaikkan kelas brand kami.',
      author: 'Larasati Gunawan',
      role: 'Founder Karsa Craft & Living, Bandung',
    },
  },
]

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}
