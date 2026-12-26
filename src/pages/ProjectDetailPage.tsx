import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Check,
  Images,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { BeforeAfterSlider } from '../components/BeforeAfterSlider'
import { FloorplanDiagram } from '../components/FloorplanDiagram'
import { SeoHead } from '../components/SeoHead'
import { getProjectBySlug, PROJECTS, type ProjectCaseStudy } from '../data/projects'

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const project = slug ? getProjectBySlug(slug) : undefined

  if (!project) {
    return (
      <section className="py-24 max-w-3xl mx-auto px-4 text-center space-y-6">
        <SeoHead title="Proyek Tidak Ditemukan" description="Halaman studi kasus tidak ditemukan." />
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9E5338]">404</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#1C1A17]">
          Studi kasus proyek tidak ditemukan.
        </h1>
        <Link
          to="/proyek"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#9E5338] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Proyek</span>
        </Link>
      </section>
    )
  }

  return <ProjectDetailContent key={project.slug} project={project} />
}

function ProjectDetailContent({ project }: { project: ProjectCaseStudy }) {
  const navigate = useNavigate()
  const [visualMode, setVisualMode] = useState<'slider' | 'gallery'>('slider')
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(null)

  useEffect(() => {
    if (!lightboxImage) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImage(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxImage])

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug)
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length]

  return (
    <>
      <SeoHead
        title={`${project.title} — Studi Kasus ${project.category}`}
        description={project.summary}
      />

      {/* Header & Architectural Ledger */}
      <section className="surface-plaster border-b border-[#DDD5C7] pt-8 pb-12 lg:pt-12 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-[#7B7367]">
            <Link to="/proyek" className="hover:text-[#1C1A17] transition-colors">
              Proyek
            </Link>
            <span>/</span>
            <span>{project.category}</span>
            <span>/</span>
            <span className="text-[#1C1A17]">{project.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 bg-[#1C1A17] text-[#FAF8F4] font-mono text-[11px] uppercase tracking-[0.16em]">
                  {project.indexNumber} · {project.category}
                </span>
                {project.beforeAfter && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#9E5338] text-[#FAF8F4] font-mono text-[11px] uppercase tracking-[0.14em]">
                    <SlidersHorizontal className="w-3 h-3" />
                    Transformasi Before–After
                  </span>
                )}
              </div>
              <h1 className="font-serif text-4xl sm:text-6xl font-medium text-[#1C1A17] leading-[1.05]">
                {project.title}
              </h1>
              <p className="text-base sm:text-lg text-[#5C554C] leading-relaxed max-w-3xl">
                {project.subtitle}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                id="detail-cta-estimate-similar"
                type="button"
                onClick={() =>
                  navigate('/kalkulator', {
                    state: {
                      preset: {
                        projectType: project.calculatorPresetType,
                        areaSqm: project.buildingAreaSqm,
                        tier: 'premium',
                      },
                    },
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#FAF8F4] border border-[#1C1A17] text-[#1C1A17] text-xs font-mono uppercase tracking-[0.12em] hover:bg-[#1C1A17] hover:text-[#FAF8F4] transition-colors cursor-pointer"
              >
                <Calculator className="w-4 h-4 text-[#9E5338]" />
                <span>Simulasi Proyek Serupa</span>
              </button>
            </div>
          </div>

          {/* Spec Ledger Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 bg-[#FAF8F4] border border-[#DDD5C7] p-5">
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-[0.15em] text-[#7B7367]">
                Lokasi
              </span>
              <span className="block text-sm font-medium text-[#1C1A17] mt-1">{project.location}</span>
            </div>
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-[0.15em] text-[#7B7367]">
                Luas Bangunan
              </span>
              <span className="block font-mono text-sm font-medium text-[#1C1A17] mt-1">
                {project.buildingAreaSqm} m²
                {project.landAreaSqm ? ` / LT ${project.landAreaSqm} m²` : ''}
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-[0.15em] text-[#7B7367]">
                Durasi
              </span>
              <span className="block font-mono text-sm font-medium text-[#1C1A17] mt-1">
                {project.durationMonths} Bulan
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-[0.15em] text-[#7B7367]">
                Rentang Biaya
              </span>
              <span className="block font-mono text-sm font-medium text-[#9E5338] mt-1">
                {project.budgetRangeLabel}
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-[0.15em] text-[#7B7367]">
                Tahun Selesai
              </span>
              <span className="block font-mono text-sm font-medium text-[#1C1A17] mt-1">
                {project.year}
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-[0.15em] text-[#7B7367]">
                Lingkup
              </span>
              <span className="block text-xs font-medium text-[#1C1A17] mt-1 leading-snug">
                {project.scope}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Visual Showcase: Interactive Before–After OR Editorial Gallery */}
      <section className="py-12 lg:py-16 bg-[#F6F3EC] border-b border-[#DDD5C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {project.beforeAfter ? (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E5338]">
                    Visualisasi Interaktif
                  </p>
                  <h2 className="font-serif text-3xl text-[#1C1A17] mt-0.5">
                    Perbandingan Kondisi Sebelum &amp; Sesudah Renovasi
                  </h2>
                </div>
                <div className="inline-flex border border-[#DDD5C7] bg-[#FAF8F4] self-start">
                  <button
                    id="detail-mode-slider"
                    type="button"
                    onClick={() => setVisualMode('slider')}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      visualMode === 'slider'
                        ? 'bg-[#1C1A17] text-[#FAF8F4]'
                        : 'text-[#5C554C] hover:bg-[#EDE7DC]'
                    }`}
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Slider Interaktif</span>
                  </button>
                  <button
                    id="detail-mode-gallery"
                    type="button"
                    onClick={() => setVisualMode('gallery')}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      visualMode === 'gallery'
                        ? 'bg-[#1C1A17] text-[#FAF8F4]'
                        : 'text-[#5C554C] hover:bg-[#EDE7DC]'
                    }`}
                  >
                    <Images className="w-3.5 h-3.5" />
                    <span>Bandingkan Berdampingan</span>
                  </button>
                </div>
              </div>

              {visualMode === 'slider' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-8">
                    <BeforeAfterSlider
                      id={`detail-slider-${project.slug}`}
                      beforeImage={project.beforeAfter.beforeImage}
                      afterImage={project.beforeAfter.afterImage}
                      beforeLabel={project.beforeAfter.beforeLabel}
                      afterLabel={project.beforeAfter.afterLabel}
                      altTitle={project.title}
                      caption={project.beforeAfter.caption}
                    />
                  </div>
                  <div className="lg:col-span-4 bg-[#FAF8F4] border border-[#DDD5C7] p-6 space-y-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9E5338]">
                      Intervensi Kunci
                    </p>
                    <ul className="space-y-3">
                      {project.beforeAfter.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#433E37] leading-relaxed">
                          <Check className="w-4 h-4 text-[#9E5338] shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-[#7B7367] pt-3 border-t border-[#EAE3D7]">
                      Tips: Anda dapat menggeser garis tengah dengan mouse, sentuhan layar, atau tombol panah kiri/kanan pada keyboard.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.gallery.map((photo) => (
                    <figure
                      key={photo.src}
                      className="bg-[#FAF8F4] border border-[#DDD5C7] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxImage(photo)}
                        className="block w-full aspect-[4/3] overflow-hidden cursor-zoom-in"
                      >
                        <img
                          src={photo.src}
                          alt={photo.caption}
                          className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                        />
                      </button>
                      <figcaption className="p-4 text-xs sm:text-sm text-[#5C554C]">
                        {photo.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="space-y-6">
              <div
                className={`grid grid-cols-1 ${
                  project.gallery.length > 1 ? 'lg:grid-cols-12' : ''
                } gap-6`}
              >
                {project.gallery.map((photo, idx) => (
                  <figure
                    key={photo.src}
                    className={`${
                      project.gallery.length > 1
                        ? idx === 0
                          ? 'lg:col-span-7'
                          : 'lg:col-span-5'
                        : ''
                    } bg-[#FAF8F4] border border-[#DDD5C7] overflow-hidden flex flex-col`}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxImage(photo)}
                      className="block w-full aspect-[4/3] flex-1 overflow-hidden cursor-zoom-in"
                    >
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                      />
                    </button>
                    <figcaption className="p-4 text-xs sm:text-sm text-[#5C554C] border-t border-[#EAE3D7]">
                      {photo.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
              <FloorplanDiagram
                projectSlug={project.slug}
                buildingAreaSqm={project.buildingAreaSqm}
                landAreaSqm={project.landAreaSqm}
              />
            </div>
          )}
        </div>
      </section>

      {/* Narrative, Impact Metrics & Material Swatches */}
      <section className="py-16 lg:py-20 bg-[#FAF8F4] border-b border-[#DDD5C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Editorial Story */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E5338]">
                01 · Latar Belakang &amp; Tantangan
              </p>
              <h2 className="font-serif text-3xl text-[#1C1A17]">Membaca Potensi &amp; Kendala Ruang</h2>
              <p className="text-base text-[#433E37] leading-relaxed">{project.summary}</p>
              <p className="text-base text-[#5C554C] leading-relaxed">{project.challenge}</p>
            </div>

            <div className="space-y-3 border-t border-[#EAE3D7] pt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E5338]">
                02 · Pendekatan Arsitektur &amp; Material
              </p>
              <h2 className="font-serif text-3xl text-[#1C1A17]">Strategi Desain &amp; Konstruksi</h2>
              <p className="text-base text-[#433E37] leading-relaxed">{project.approach}</p>
            </div>

            <div className="space-y-3 border-t border-[#EAE3D7] pt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E5338]">
                03 · Dampak &amp; Hasil Akhir
              </p>
              <h2 className="font-serif text-3xl text-[#1C1A17]">Kenyamanan &amp; Nilai Jangka Panjang</h2>
              <p className="text-base text-[#433E37] leading-relaxed">{project.outcome}</p>
            </div>

            {/* Client Quote */}
            <figure className="bg-[#F6F3EC] border-l-2 border-[#9E5338] p-6 sm:p-8 space-y-4">
              <blockquote className="font-serif text-2xl text-[#1C1A17] leading-relaxed">
                “{project.clientTestimonial.quote}”
              </blockquote>
              <figcaption className="text-xs font-mono text-[#5C554C]">
                — <strong className="text-[#1C1A17]">{project.clientTestimonial.author}</strong>,{' '}
                {project.clientTestimonial.role}
              </figcaption>
            </figure>
          </div>

          {/* Right Technical Column */}
          <div className="lg:col-span-5 space-y-8">
            {/* Measurable Impact */}
            <div className="bg-[#1B1917] text-[#FAF8F4] p-6 sm:p-7 space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D2896B]">
                Capaian Terukur
              </p>
              <div className="space-y-4 divide-y divide-[#322E2A]">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="pt-4 first:pt-0 flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-[#FAF8F4]">{metric.label}</p>
                      <p className="text-xs text-[#A59C8F] mt-0.5">{metric.detail}</p>
                    </div>
                    <span className="font-serif text-3xl text-[#E6C5B5] shrink-0">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Material Palette */}
            <div className="bg-[#F6F3EC] border border-[#DDD5C7] p-6 sm:p-7 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E5338]">
                Palet Material Utama
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {project.materials.map((mat) => (
                  <div
                    key={mat.name}
                    className="bg-[#FAF8F4] border border-[#E5DEC9] p-3 flex items-center gap-3"
                  >
                    <span
                      className="w-10 h-10 shrink-0 border border-[#1C1A17]/15"
                      style={{ backgroundColor: mat.hex }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#1C1A17] truncate">{mat.name}</p>
                      <p className="text-[11px] text-[#7B7367] truncate">{mat.origin}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Spatial Zoning Table */}
            <div className="bg-[#F6F3EC] border border-[#DDD5C7] p-6 sm:p-7 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E5338]">
                Program &amp; Pembagian Ruang
              </p>
              <ul className="divide-y divide-[#E5DEC9]">
                {project.spatialZones.map((z) => (
                  <li key={z.zone} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-[#1C1A17]">{z.zone}</p>
                      <p className="text-xs text-[#7B7367] mt-0.5">{z.note}</p>
                    </div>
                    <span className="font-mono text-xs font-medium text-[#1C1A17] shrink-0">
                      {z.areaSqm} m²
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct CTA */}
            <div className="border border-[#1C1A17] p-6 space-y-4 bg-[#FAF8F4]">
              <p className="font-serif text-2xl text-[#1C1A17]">
                Merencanakan proyek sejenis {project.title}?
              </p>
              <p className="text-xs sm:text-sm text-[#5C554C] leading-relaxed">
                Kirimkan referensi proyek ini ke tim kami agar jadwal survei dan simulasi RAB awal
                langsung disesuaikan dengan kebutuhan ruang Anda.
              </p>
              <button
                id="detail-cta-consult"
                type="button"
                onClick={() =>
                  navigate('/konsultasi', {
                    state: {
                      referenceProject: project.title,
                      projectType: project.calculatorPresetType,
                      areaSqm: project.buildingAreaSqm,
                    },
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#9E5338] text-[#FAF8F4] text-sm font-medium hover:bg-[#824029] transition-colors cursor-pointer"
              >
                <span>Konsultasi Referensi Proyek Ini</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Prev / Next Navigation */}
      <section className="bg-[#F6F3EC] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            to={`/proyek/${prevProject.slug}`}
            className="p-5 bg-[#FAF8F4] border border-[#DDD5C7] hover:border-[#1C1A17] transition-colors flex items-center gap-4"
          >
            <ArrowLeft className="w-5 h-5 text-[#7B7367] shrink-0" />
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#7B7367]">
                Proyek Sebelumnya
              </span>
              <span className="block font-serif text-xl text-[#1C1A17]">{prevProject.title}</span>
            </div>
          </Link>

          <Link
            to={`/proyek/${nextProject.slug}`}
            className="p-5 bg-[#FAF8F4] border border-[#DDD5C7] hover:border-[#1C1A17] transition-colors flex items-center justify-end gap-4 text-right"
          >
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#7B7367]">
                Proyek Berikutnya
              </span>
              <span className="block font-serif text-xl text-[#1C1A17]">{nextProject.title}</span>
            </div>
            <ArrowRight className="w-5 h-5 text-[#7B7367] shrink-0" />
          </Link>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau foto arsitektur"
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-[#1B1917]/92 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full space-y-3"
          >
            <div className="flex justify-end">
              <button
                type="button"
                autoFocus
                onClick={() => setLightboxImage(null)}
                aria-label="Tutup pratinjau gambar"
                className="p-2 bg-[#FAF8F4] text-[#1C1A17] hover:bg-[#9E5338] hover:text-[#FAF8F4] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.caption}
              className="w-full max-h-[78vh] object-contain bg-[#121110]"
            />
            <p className="text-sm text-[#D6CEC2] text-center">{lightboxImage.caption}</p>
          </div>
        </div>
      )}
    </>
  )
}
