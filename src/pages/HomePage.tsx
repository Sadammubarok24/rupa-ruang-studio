import { ArrowRight, ArrowUpRight, Calculator, Check, Compass, ShieldCheck, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { STUDIO_IMAGES } from '../assets/images'
import { BeforeAfterSlider } from '../components/BeforeAfterSlider'
import { ProjectCard } from '../components/ProjectCard'
import { SeoHead } from '../components/SeoHead'
import { PROJECTS } from '../data/projects'
import { SERVICE_PACKAGES, WORKFLOW_STEPS } from '../data/studio'
import {
  CALC_PROJECT_TYPES,
  CALC_TIERS,
  calculateProjectEstimate,
  formatRupiahCompact,
  type MaterialTier,
  type ProjectCalcType,
} from '../utils/calculator'

const BEFORE_AFTER_PROJECTS = PROJECTS.filter((p) => p.beforeAfter)

export function HomePage() {
  const navigate = useNavigate()
  const [activeTransformId, setActiveTransformId] = useState(BEFORE_AFTER_PROJECTS[0].id)

  // Compact interactive estimator preview state
  const [quickType, setQuickType] = useState<ProjectCalcType>('bangun-baru')
  const [quickArea, setQuickArea] = useState<number>(220)
  const [quickTier, setQuickTier] = useState<MaterialTier>('premium')
  const quickFloors: 1 | 2 = quickArea > 180 ? 2 : 1

  const quickEstimate = useMemo(
    () =>
      calculateProjectEstimate({
        projectType: quickType,
        areaSqm: quickArea,
        floors: quickFloors,
        tier: quickTier,
        region: 'jabodetabek',
      }),
    [quickType, quickArea, quickFloors, quickTier],
  )

  const activeTransformProject =
    BEFORE_AFTER_PROJECTS.find((p) => p.id === activeTransformId) ?? BEFORE_AFTER_PROJECTS[0]

  const featuredProjects = PROJECTS.filter((p) => p.featured)

  return (
    <>
      <SeoHead
        title="Arsitektur Tropis Modern, Interior & Design-Build"
        description="Rupa Ruang Studio merancang dan membangun hunian tropis modern, renovasi interior berkarakter, serta ruang komersial dengan RAB transparan di Jakarta Selatan & Bandung."
      />

      {/* 1. HERO SECTION */}
      <section className="surface-plaster border-b border-[#DDD5C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-6 animate-editorial">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[#7B7367]">
                <span className="whitespace-nowrap">Jakarta Selatan · Bandung</span>
                <span className="h-px w-8 bg-[#C8BFB0]" aria-hidden="true" />
                <span className="whitespace-nowrap">Est. 2018</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-6xl lg:text-[66px] font-medium text-[#1C1A17] leading-[1.04] tracking-[-0.02em]">
                Arsitektur tropis yang{' '}
                <em className="italic font-normal text-[#9E5338]">teduh</em>, jujur pada material,
                dan terukur hingga serah terima.
              </h1>

              <p className="text-base sm:text-lg text-[#5C554C] leading-relaxed max-w-2xl">
                Studio arsitektur, desain interior, dan kontraktor Design &amp; Build. Kami membantu
                pemilik hunian dan pelaku bisnis mewujudkan ruang berkarakter dengan RAB terkunci,
                pengawasan lapangan ketat, dan garansi struktur 10 tahun.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  id="hero-cta-proyek"
                  to="/proyek"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium tracking-wide hover:bg-[#9E5338] transition-colors"
                >
                  <span>Jelajahi 6 Studi Kasus Proyek</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  id="hero-cta-kalkulator"
                  to="/kalkulator"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#FAF8F4] text-[#1C1A17] border border-[#C8BFB0] text-sm font-medium tracking-wide hover:border-[#1C1A17] hover:bg-[#EDE7DC] transition-colors"
                >
                  <Calculator className="w-4 h-4 text-[#9E5338]" />
                  <span>Hitung Estimasi Biaya</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 lg:pb-1">
              <div className="border-t border-[#DDD5C7] pt-5 grid grid-cols-2 gap-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7B7367]">
                    Proyek Terbangun
                  </p>
                  <p className="font-serif text-4xl text-[#1C1A17] mt-1">42+</p>
                  <p className="text-xs text-[#5C554C] mt-1">Hunian, renovasi, villa &amp; ruang komersial</p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7B7367]">
                    Ketepatan RAB &amp; Jadwal
                  </p>
                  <p className="font-serif text-4xl text-[#1C1A17] mt-1">98%</p>
                  <p className="text-xs text-[#5C554C] mt-1">Berbasis kontrak kerja DED &amp; Kurva-S</p>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Hero Showcase Frame */}
          <div className="mt-10 lg:mt-12 relative">
            <div className="relative aspect-[16/9] sm:aspect-[21/10] overflow-hidden bg-[#EDE7DC] border border-[#DDD5C7]">
              <img
                src={STUDIO_IMAGES.heroKemangFacade}
                alt="Rumah Teduh Kemang — Hunian tropis modern karya Rupa Ruang Studio dengan kisi kayu jati dan kolam refleksi"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B1917]/82 via-[#1B1917]/35 to-transparent p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="text-[#FAF8F4]">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E6C5B5]">
                    Karya Unggulan · Hunian Tropis
                  </p>
                  <p className="font-serif text-2xl sm:text-3xl mt-0.5">
                    Rumah Teduh Kemang — Jakarta Selatan
                  </p>
                </div>
                <Link
                  to="/proyek/rumah-teduh-kemang"
                  className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2.5 bg-[#FAF8F4] text-[#1C1A17] text-xs font-mono uppercase tracking-[0.14em] hover:bg-[#9E5338] hover:text-[#FAF8F4] transition-colors"
                >
                  <span>Baca Studi Kasus</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CREDIBILITY STRIP */}
      <section className="bg-[#FAF8F4] border-b border-[#DDD5C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#EAE3D7]">
          <div className="flex items-start gap-3.5 pt-2 sm:pt-0">
            <Compass className="w-5 h-5 text-[#9E5338] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-[#1C1A17]">Arsitek Berlisensi IAI / STRA</p>
              <p className="text-xs text-[#5C554C] mt-1 leading-relaxed">
                Perancangan merespons iklim mikro tropis sekaligus memenuhi standar teknis perizinan PBG.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 pt-4 sm:pt-0 sm:pl-6">
            <SlidersHorizontal className="w-5 h-5 text-[#9E5338] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-[#1C1A17]">RAB Terbuka &amp; Laporan Mingguan</p>
              <p className="text-xs text-[#5C554C] mt-1 leading-relaxed">
                Spesifikasi material jelas sebelum konstruksi berjalan, dipantau progres Kurva-S tiap pekan.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 pt-4 sm:pt-0 sm:pl-6">
            <ShieldCheck className="w-5 h-5 text-[#9E5338] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-[#1C1A17]">Garansi Struktur 10 Tahun</p>
              <p className="text-xs text-[#5C554C] mt-1 leading-relaxed">
                Dilengkapi masa pemeliharaan &amp; garansi kebocoran 12 bulan penuh pasca serah terima kunci.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE BEFORE-AFTER TRANSFORMATION SHOWCASE */}
      <section id="transformasi-interaktif" className="py-20 lg:py-24 bg-[#F6F3EC] border-b border-[#DDD5C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9E5338]">
                  Bukti Transformasi Ruang
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#1C1A17] leading-[1.08] mt-2">
                  Geser untuk melihat perubahan nyata sebelum &amp; sesudah.
                </h2>
                <p className="text-sm sm:text-base text-[#5C554C] leading-relaxed mt-4">
                  Setiap ruang eksisting menyimpan potensi cahaya dan proporsi. Pilih salah satu proyek
                  renovasi kami di bawah ini lalu geser penanda pada foto untuk membandingkan kondisi
                  awal dan hasil akhir.
                </p>
              </div>

              {/* Project Switcher Tabs */}
              <div className="space-y-2.5" role="tablist" aria-label="Pilih proyek transformasi before-after">
                {BEFORE_AFTER_PROJECTS.map((project) => {
                  const active = project.id === activeTransformProject.id
                  return (
                    <button
                      key={project.id}
                      id={`home-ba-tab-${project.slug}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTransformId(project.id)}
                      className={`w-full text-left p-4 border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                        active
                          ? 'bg-[#FAF8F4] border-[#1C1A17] shadow-sm'
                          : 'bg-transparent border-[#DDD5C7] hover:bg-[#FAF8F4]/70'
                      }`}
                    >
                      <div>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9E5338]">
                          {project.category} · {project.city}
                        </span>
                        <span className="block font-serif text-xl text-[#1C1A17] mt-0.5">
                          {project.title}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#7B7367] shrink-0">
                        {project.buildingAreaSqm} m²
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Key renovation bullet points */}
              {activeTransformProject.beforeAfter && (
                <div className="bg-[#FAF8F4] border border-[#DDD5C7] p-5 space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7B7367]">
                    Perubahan Utama · {activeTransformProject.durationMonths} Bulan Pengerjaan
                  </p>
                  <ul className="space-y-2">
                    {activeTransformProject.beforeAfter.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#433E37]">
                        <Check className="w-4 h-4 text-[#9E5338] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <Link
                      to={`/proyek/${activeTransformProject.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9E5338] hover:text-[#1C1A17] transition-colors"
                    >
                      <span>Lihat Studi Kasus Lengkap &amp; Material</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              {activeTransformProject.beforeAfter && (
                <BeforeAfterSlider
                  key={activeTransformProject.id}
                  id="home-before-after-slider"
                  beforeImage={activeTransformProject.beforeAfter.beforeImage}
                  afterImage={activeTransformProject.beforeAfter.afterImage}
                  beforeLabel={activeTransformProject.beforeAfter.beforeLabel}
                  afterLabel={activeTransformProject.beforeAfter.afterLabel}
                  altTitle={activeTransformProject.title}
                  caption={activeTransformProject.beforeAfter.caption}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SELECTED WORKS */}
      <section className="py-20 lg:py-24 bg-[#FAF8F4] border-b border-[#DDD5C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9E5338]">
                Arsip Karya Terpilih
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#1C1A17] mt-2">
                Studi Kasus Proyek
              </h2>
            </div>
            <Link
              id="home-see-all-projects"
              to="/proyek"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1C1A17] border-b border-[#1C1A17] pb-1 hover:text-[#9E5338] hover:border-[#9E5338] transition-colors self-start md:self-auto"
            >
              <span>Lihat Seluruh 6 Proyek &amp; Filter Kategori</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. SERVICES OVERVIEW */}
      <section className="py-20 lg:py-24 bg-[#F6F3EC] border-b border-[#DDD5C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9E5338]">
              Lingkup Layanan
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#1C1A17] mt-2">
              Satu standar ketelitian, dari sketsa pertama hingga serah terima.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SERVICE_PACKAGES.map((pkg, idx) => (
              <div
                key={pkg.id}
                className={`p-7 sm:p-8 border flex flex-col justify-between gap-8 ${
                  pkg.recommended
                    ? 'bg-[#1B1917] text-[#FAF8F4] border-[#1B1917]'
                    : 'bg-[#FAF8F4] text-[#1C1A17] border-[#DDD5C7]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs ${
                        pkg.recommended ? 'text-[#D2896B]' : 'text-[#7B7367]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    {pkg.recommended && (
                      <span className="px-2.5 py-1 bg-[#9E5338] text-[#FAF8F4] font-mono text-[10px] uppercase tracking-[0.16em]">
                        Paling Banyak Dipilih
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-3xl font-medium">{pkg.name}</h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      pkg.recommended ? 'text-[#C7BEB0]' : 'text-[#5C554C]'
                    }`}
                  >
                    {pkg.tagline}
                  </p>
                  <div className="pt-2 border-t border-current/15">
                    <span className="font-mono text-lg font-medium">{pkg.priceHint}</span>{' '}
                    <span
                      className={`text-xs ${
                        pkg.recommended ? 'text-[#A59C8F]' : 'text-[#7B7367]'
                      }`}
                    >
                      {pkg.priceUnit}
                    </span>
                  </div>
                  <ul className="space-y-2 pt-2">
                    {pkg.highlights.map((h) => (
                      <li
                        key={h}
                        className={`flex items-start gap-2.5 text-sm ${
                          pkg.recommended ? 'text-[#E6DFD3]' : 'text-[#433E37]'
                        }`}
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            pkg.recommended ? 'text-[#D2896B]' : 'text-[#9E5338]'
                          }`}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/layanan"
                  className={`inline-flex items-center justify-between px-5 py-3.5 text-sm font-medium transition-colors ${
                    pkg.recommended
                      ? 'bg-[#FAF8F4] text-[#1C1A17] hover:bg-[#9E5338] hover:text-[#FAF8F4]'
                      : 'border border-[#1C1A17] text-[#1C1A17] hover:bg-[#1C1A17] hover:text-[#FAF8F4]'
                  }`}
                >
                  <span>Bandingkan Rincian Paket</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE QUICK ESTIMATOR TEASER */}
      <section className="py-20 lg:py-24 bg-[#FAF8F4] border-b border-[#DDD5C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F6F3EC] border border-[#DDD5C7] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9E5338]">
                  Simulasi Anggaran Cepat
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1A17] mt-2">
                  Perkirakan biaya proyek Anda dalam 30 detik.
                </h2>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {CALC_PROJECT_TYPES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setQuickType(t.id)}
                    className={`px-3 py-2.5 text-xs font-medium border text-left transition-colors cursor-pointer ${
                      quickType === t.id
                        ? 'bg-[#1C1A17] text-[#FAF8F4] border-[#1C1A17]'
                        : 'bg-[#FAF8F4] text-[#433E37] border-[#DDD5C7] hover:border-[#1C1A17]'
                    }`}
                  >
                    {t.label.split(' (')[0]}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label htmlFor="home-quick-area" className="text-sm font-medium text-[#1C1A17]">
                    Perkiraan Luas Bangunan / Ruang
                  </label>
                  <span className="font-mono text-lg font-medium text-[#9E5338]">{quickArea} m²</span>
                </div>
                <input
                  id="home-quick-area"
                  type="range"
                  min={50}
                  max={600}
                  step={10}
                  value={quickArea}
                  onChange={(e) => setQuickArea(Number(e.target.value))}
                  className="arch-range"
                />
                <div className="flex justify-between font-mono text-[11px] text-[#7B7367]">
                  <span>50 m²</span>
                  <span>250 m²</span>
                  <span>600 m²</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {CALC_TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setQuickTier(tier.id)}
                    className={`px-3 py-2.5 text-xs font-medium border transition-colors cursor-pointer ${
                      quickTier === tier.id
                        ? 'bg-[#9E5338] text-[#FAF8F4] border-[#9E5338]'
                        : 'bg-[#FAF8F4] text-[#433E37] border-[#DDD5C7] hover:border-[#1C1A17]'
                    }`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#FAF8F4] border border-[#DDD5C7] p-6 sm:p-8 space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7B7367]">
                Estimasi Awal (Acuan Jabodetabek)
              </p>
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1A17]">
                  {formatRupiahCompact(quickEstimate.minTotal)} –{' '}
                  {formatRupiahCompact(quickEstimate.maxTotal)}
                </p>
                <p className="font-mono text-xs text-[#5C554C] mt-2">
                  Estimasi durasi: {quickEstimate.durationMinMonths}–{quickEstimate.durationMaxMonths}{' '}
                  bulan pengerjaan
                </p>
              </div>
              <div className="space-y-2.5 pt-2">
                <button
                  id="home-open-full-calc"
                  type="button"
                  onClick={() =>
                    navigate('/kalkulator', {
                      state: {
                        preset: {
                          projectType: quickType,
                          areaSqm: quickArea,
                          floors: quickFloors,
                          tier: quickTier,
                        },
                      },
                    })
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#9E5338] transition-colors cursor-pointer"
                >
                  <span>Lihat Rincian Alokasi Biaya</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigate('/konsultasi', {
                      state: {
                        estimateSummary: quickEstimate.summaryText,
                        projectType: quickType,
                        areaSqm: quickArea,
                        budgetRange: `${formatRupiahCompact(quickEstimate.minTotal)} – ${formatRupiahCompact(quickEstimate.maxTotal)}`,
                        region: 'jabodetabek',
                      },
                    })
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#DDD5C7] text-[#1C1A17] text-sm font-medium hover:border-[#1C1A17] transition-colors cursor-pointer"
                >
                  <span>Diskusikan Estimasi Ini</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. DARK EDITORIAL WORKFLOW */}
      <section className="py-20 lg:py-24 bg-[#1B1917] text-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#D2896B]">
                Alur Kerja Terukur
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium mt-2">
                Lima tahapan transparan tanpa tebak-tebakan.
              </h2>
            </div>
            <Link
              to="/layanan"
              className="text-sm text-[#D6CEC2] border-b border-[#5A534A] pb-1 hover:text-[#FAF8F4] hover:border-[#D2896B] transition-colors self-start md:self-auto"
            >
              Pelajari Detail Termin &amp; Garansi →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="border-t border-[#3B3631] pt-5 space-y-3"
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#D2896B]">{item.step}</span>
                  <span className="text-[#9E9487]">{item.duration}</span>
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#FAF8F4] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#B8AFA2] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLIENT TESTIMONIALS */}
      <section className="py-20 lg:py-24 bg-[#F6F3EC] border-b border-[#DDD5C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-12">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9E5338]">
              Suara Pemilik Ruang
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#1C1A17] mt-2">
              Kepercayaan yang terbangun di lapangan.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROJECTS.slice(0, 3).map((project) => (
              <figure
                key={project.id}
                className="bg-[#FAF8F4] border border-[#DDD5C7] p-7 flex flex-col justify-between gap-6"
              >
                <blockquote className="font-serif text-xl sm:text-[22px] text-[#1C1A17] leading-relaxed">
                  “{project.clientTestimonial.quote}”
                </blockquote>
                <figcaption className="pt-4 border-t border-[#EAE3D7] flex items-end justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#1C1A17]">
                      {project.clientTestimonial.author}
                    </p>
                    <p className="text-xs text-[#7B7367] mt-0.5">{project.clientTestimonial.role}</p>
                  </div>
                  <Link
                    to={`/proyek/${project.slug}`}
                    className="font-mono text-[11px] text-[#9E5338] hover:underline shrink-0"
                  >
                    Proyek →
                  </Link>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL CONSULTATION CTA */}
      <section className="py-20 lg:py-24 bg-[#FAF8F4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9E5338]">
            Mulai Percakapan Pertama
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#1C1A17] leading-[1.06]">
            Siap merancang hunian atau ruang usaha yang bertahan lintas dekade?
          </h2>
          <p className="text-base text-[#5C554C] max-w-2xl mx-auto leading-relaxed">
            Jadwalkan sesi konsultasi awal bersama arsitek prinsipal kami di Studio Kemang, Studio
            Bandung, survei lokasi langsung, atau melalui panggilan video.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              id="home-bottom-cta-konsultasi"
              to="/konsultasi"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#9E5338] text-[#FAF8F4] text-sm font-medium tracking-wide hover:bg-[#824029] transition-colors"
            >
              <span>Jadwalkan Konsultasi &amp; Survei</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/tentang"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border border-[#1C1A17] text-[#1C1A17] text-sm font-medium tracking-wide hover:bg-[#1C1A17] hover:text-[#FAF8F4] transition-colors"
            >
              <span>Kenali Tim Arsitek Kami</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
