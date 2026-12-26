import { ArrowUpRight, Check, ChevronDown, Minus, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { SeoHead } from '../components/SeoHead'
import { DELIVERABLE_ROWS, FAQS, SERVICE_PACKAGES, WORKFLOW_STEPS } from '../data/studio'

export function ServicesPage() {
  const navigate = useNavigate()
  const [selectedPkgId, setSelectedPkgId] = useState<'arsitektur' | 'interior' | 'design-build'>('design-build')
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)

  const selectedPkg =
    SERVICE_PACKAGES.find((p) => p.id === selectedPkgId) ?? SERVICE_PACKAGES[2]

  return (
    <>
      <SeoHead
        title="Layanan, Perbandingan Paket & Harga"
        description="Bandingkan paket Desain Arsitektur, Desain & Fit-Out Interior, dan Design & Build (Turnkey) di Rupa Ruang Studio lengkap dengan deliverable, timeline, garansi, dan FAQ."
      />

      {/* Header */}
      <section className="surface-plaster border-b border-[#DDD5C7] pt-12 pb-12 lg:pt-16 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9E5338]">
            Layanan &amp; Skema Kerja Sama
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <h1 className="lg:col-span-7 font-serif text-4xl sm:text-6xl font-medium text-[#1C1A17] leading-[1.06]">
              Pilih lingkup layanan yang paling tepat dengan tahap proyek Anda.
            </h1>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#5C554C] leading-relaxed">
              Setiap paket disertai perjanjian kerja tertulis, rincian deliverable yang jelas,
              jadwal kurva-S, serta transparansi biaya sejak hari pertama.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Package Cards */}
      <section className="py-14 lg:py-20 bg-[#F6F3EC] border-b border-[#DDD5C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SERVICE_PACKAGES.map((pkg) => {
              const isSelected = pkg.id === selectedPkgId
              return (
                <article
                  key={pkg.id}
                  className={`p-7 sm:p-8 border transition-all flex flex-col justify-between gap-7 ${
                    isSelected
                      ? 'bg-[#1B1917] text-[#FAF8F4] border-[#1B1917] shadow-lg'
                      : 'bg-[#FAF8F4] text-[#1C1A17] border-[#DDD5C7]'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] uppercase tracking-[0.16em] ${
                          isSelected ? 'text-[#D2896B]' : 'text-[#7B7367]'
                        }`}
                      >
                        Estimasi {pkg.estimatedTimeline}
                      </span>
                      {pkg.recommended && (
                        <span className="px-2.5 py-1 bg-[#9E5338] text-[#FAF8F4] font-mono text-[10px] uppercase tracking-[0.14em]">
                          Rekomendasi
                        </span>
                      )}
                    </div>

                    <h2 className="font-serif text-3xl font-medium">{pkg.name}</h2>
                    <p
                      className={`text-sm leading-relaxed ${
                        isSelected ? 'text-[#C7BEB0]' : 'text-[#5C554C]'
                      }`}
                    >
                      {pkg.tagline}
                    </p>

                    <div className="pt-3 border-t border-current/15">
                      <p className="font-mono text-2xl font-medium">{pkg.priceHint}</p>
                      <p
                        className={`text-xs mt-0.5 ${
                          isSelected ? 'text-[#A59C8F]' : 'text-[#7B7367]'
                        }`}
                      >
                        {pkg.priceUnit}
                      </p>
                    </div>

                    <div
                      className={`p-3.5 text-xs leading-relaxed ${
                        isSelected
                          ? 'bg-[#292522] text-[#D6CEC2]'
                          : 'bg-[#F6F3EC] text-[#5C554C]'
                      }`}
                    >
                      <strong className={isSelected ? 'text-[#FAF8F4]' : 'text-[#1C1A17]'}>
                        Cocok untuk:{' '}
                      </strong>
                      {pkg.idealFor}
                    </div>

                    <ul className="space-y-2.5 pt-1">
                      {pkg.highlights.map((h) => (
                        <li
                          key={h}
                          className={`flex items-start gap-2.5 text-sm ${
                            isSelected ? 'text-[#E6DFD3]' : 'text-[#433E37]'
                          }`}
                        >
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isSelected ? 'text-[#D2896B]' : 'text-[#9E5338]'
                            }`}
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <button
                      id={`services-highlight-${pkg.id}`}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedPkgId(pkg.id)}
                      className={`w-full px-4 py-2.5 text-xs font-mono uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#575048] text-[#D6CEC2] bg-[#292522]'
                          : 'border-[#DDD5C7] text-[#5C554C] hover:border-[#1C1A17] hover:text-[#1C1A17]'
                      }`}
                    >
                      {isSelected ? 'Sedang Disorot di Matriks' : 'Sorot di Matriks Perbandingan'}
                    </button>
                    <button
                      id={`services-select-${pkg.id}`}
                      type="button"
                      onClick={() =>
                        navigate('/konsultasi', {
                          state: {
                            selectedServiceName: pkg.name,
                            projectType: pkg.id === 'interior' ? 'interior' : 'bangun-baru',
                          },
                        })
                      }
                      className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#9E5338] text-[#FAF8F4] hover:bg-[#B26043]'
                          : 'bg-[#1C1A17] text-[#FAF8F4] hover:bg-[#9E5338]'
                      }`}
                    >
                      <span>Pilih &amp; Konsultasi Paket Ini</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Interactive Deliverable Comparison Matrix */}
          <div className="bg-[#FAF8F4] border border-[#DDD5C7]">
            <div className="p-6 sm:p-8 border-b border-[#DDD5C7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E5338]">
                  Matriks Perbandingan Deliverable
                </p>
                <h2 className="font-serif text-3xl text-[#1C1A17] mt-1">
                  Rincian Dokumen &amp; Tanggung Jawab Tiap Paket
                </h2>
              </div>
              <p className="text-xs text-[#7B7367] font-mono">
                Paket tersorot: <strong className="text-[#1C1A17]">{selectedPkg.name}</strong>
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-[#DDD5C7] bg-[#F6F3EC]">
                    <th className="py-4 px-6 text-xs font-mono uppercase tracking-[0.14em] text-[#5C554C] w-[42%]">
                      Komponen Pekerjaan
                    </th>
                    {SERVICE_PACKAGES.map((pkg) => (
                      <th
                        key={pkg.id}
                        scope="col"
                        className={`p-0 text-center transition-colors ${
                          pkg.id === selectedPkgId
                            ? 'bg-[#1B1917] text-[#FAF8F4]'
                            : 'text-[#1C1A17] hover:bg-[#EDE7DC]'
                        }`}
                      >
                        <button
                          type="button"
                          aria-pressed={pkg.id === selectedPkgId}
                          onClick={() => setSelectedPkgId(pkg.id)}
                          className="w-full h-full py-4 px-5 text-xs font-mono uppercase tracking-[0.12em] cursor-pointer focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#9E5338]"
                        >
                          {pkg.name}
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE3D7]">
                  {DELIVERABLE_ROWS.map((row) => (
                    <tr key={row.key} className="hover:bg-[#F6F3EC]/60 transition-colors">
                      <td className="py-4 px-6">
                        <p className="text-sm font-medium text-[#1C1A17]">{row.label}</p>
                        <p className="text-xs text-[#7B7367] mt-0.5">{row.description}</p>
                      </td>
                      {SERVICE_PACKAGES.map((pkg) => {
                        const val = pkg.deliverables[row.key]
                        const highlight = pkg.id === selectedPkgId
                        return (
                          <td
                            key={pkg.id}
                            className={`py-4 px-5 text-center ${
                              highlight ? 'bg-[#F2ECE0]/80' : ''
                            }`}
                          >
                            {typeof val === 'boolean' ? (
                              val ? (
                                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#354539]/12 text-[#354539]">
                                  <Check className="w-3.5 h-3.5" />
                                </span>
                              ) : (
                                <span className="inline-flex items-center justify-center text-[#B8AFA2]">
                                  <Minus className="w-4 h-4" />
                                </span>
                              )
                            ) : (
                              <span className="font-mono text-xs font-medium text-[#1C1A17]">
                                {val}
                              </span>
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Stage Workflow & Warranty Commitments */}
      <section className="py-16 lg:py-20 bg-[#FAF8F4] border-b border-[#DDD5C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E5338]">
              Standar Proses Studio
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1A17] mt-2">
              Tahapan dari survei pertama hingga serah terima kunci.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
            {WORKFLOW_STEPS.map((w) => (
              <div key={w.step} className="bg-[#F6F3EC] border border-[#DDD5C7] p-5 space-y-3">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#9E5338] font-medium">{w.step}</span>
                  <span className="text-[#7B7367]">{w.duration}</span>
                </div>
                <h3 className="font-serif text-2xl text-[#1C1A17] leading-snug">{w.title}</h3>
                <p className="text-xs text-[#5C554C] leading-relaxed">{w.description}</p>
              </div>
            ))}
          </div>

          {/* Warranty Callout */}
          <div className="bg-[#1B1917] text-[#FAF8F4] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D2896B]">
                <ShieldCheck className="w-4 h-4" />
                <span>Jaminan Ketenangan Pemilik Proyek</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl">
                Garansi struktur 10 tahun, garansi kebocoran &amp; retensi 12 bulan.
              </h3>
              <p className="text-sm text-[#C7BEB0] leading-relaxed">
                Dana retensi 5% ditahan selama masa pemeliharaan dan seluruh spesifikasi merek
                material terlampir dalam kontrak kerja untuk melindungi investasi bangunan Anda.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to="/kalkulator"
                className="inline-flex items-center gap-2 px-6 py-4 bg-[#FAF8F4] text-[#1C1A17] text-sm font-medium hover:bg-[#9E5338] hover:text-[#FAF8F4] transition-colors"
              >
                <span>Hitung Simulasi Biaya</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="py-16 lg:py-20 bg-[#F6F3EC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E5338]">
              Pertanyaan yang Sering Diajukan
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1A17]">
              Hal penting sebelum memulai proyek.
            </h2>
          </div>

          <div className="divide-y divide-[#DDD5C7] border-y border-[#DDD5C7] bg-[#FAF8F4]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx
              return (
                <div key={faq.question}>
                  <button
                    id={`faq-toggle-${idx}`}
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F6F3EC]/70 transition-colors cursor-pointer"
                  >
                    <span className="font-serif text-xl sm:text-2xl text-[#1C1A17]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#9E5338] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm sm:text-base text-[#5C554C] leading-relaxed animate-editorial">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
