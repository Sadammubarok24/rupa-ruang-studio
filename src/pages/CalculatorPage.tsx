import { ArrowRight, Calculator, Info, RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { SeoHead } from '../components/SeoHead'
import {
  CALC_PROJECT_TYPES,
  CALC_REGIONS,
  CALC_TIERS,
  calculateProjectEstimate,
  formatRupiahCompact,
  formatRupiahFull,
  type CalculatorInput,
  type LocationRegion,
  type MaterialTier,
  type ProjectCalcType,
} from '../utils/calculator'

interface LocationPresetState {
  preset?: Partial<CalculatorInput>
}

const AREA_PRESETS = [90, 150, 220, 320, 450]

const AREA_MIN = 45
const AREA_MAX = 800

function clampArea(value: number): number {
  if (!Number.isFinite(value)) return AREA_MIN
  return Math.max(AREA_MIN, Math.min(AREA_MAX, Math.round(value)))
}

export function CalculatorPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const state = (location.state as LocationPresetState | null) ?? null

  const initialArea = clampArea(state?.preset?.areaSqm ?? 220)
  const [projectType, setProjectType] = useState<ProjectCalcType>(
    state?.preset?.projectType ?? 'bangun-baru',
  )
  const [areaText, setAreaText] = useState<string>(String(initialArea))
  const [floors, setFloors] = useState<1 | 2 | 3>(state?.preset?.floors ?? 2)
  const [tier, setTier] = useState<MaterialTier>(state?.preset?.tier ?? 'premium')
  const [region, setRegion] = useState<LocationRegion>(state?.preset?.region ?? 'jabodetabek')

  const parsedArea = areaText.trim() === '' ? AREA_MIN : Number(areaText)
  const areaSqm = clampArea(parsedArea)

  const setAreaFromControl = (next: number) => {
    setAreaText(String(clampArea(next)))
  }

  const result = useMemo(
    () =>
      calculateProjectEstimate({
        projectType,
        areaSqm,
        floors,
        tier,
        region,
      }),
    [projectType, areaSqm, floors, tier, region],
  )

  const handleReset = () => {
    setProjectType('bangun-baru')
    setAreaText('220')
    setFloors(2)
    setTier('premium')
    setRegion('jabodetabek')
  }

  return (
    <>
      <SeoHead
        title="Kalkulator Estimasi Biaya Bangun & Renovasi"
        description="Simulasikan estimasi biaya bangun rumah, renovasi menyeluruh, interior, atau fit-out kafe dalam Rupiah lengkap dengan rincian alokasi pos pekerjaan dan durasi."
      />

      <section className="surface-plaster border-b border-[#DDD5C7] pt-12 pb-12 lg:pt-16 lg:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9E5338]">
            Alat Bantu Perencanaan Anggaran
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <h1 className="lg:col-span-7 font-serif text-4xl sm:text-6xl font-medium text-[#1C1A17] leading-[1.06]">
              Kalkulator Estimasi Biaya Arsitektur &amp; Konstruksi
            </h1>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#5C554C] leading-relaxed">
              Dapatkan gambaran rentang anggaran berbasis acuan harga konstruksi 2026 untuk wilayah
              Jabodetabek, Bandung, dan Bali sebelum masuk ke penyusunan RAB detail.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F6F3EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Interactive Controls */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Project Type */}
            <div className="bg-[#FAF8F4] border border-[#DDD5C7] p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1A17]">
                  1. Pilih Jenis Proyek
                </h2>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#7B7367] hover:text-[#9E5338] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CALC_PROJECT_TYPES.map((item) => {
                  const active = projectType === item.id
                  return (
                    <button
                      key={item.id}
                      id={`calc-type-${item.id}`}
                      type="button"
                      onClick={() => setProjectType(item.id)}
                      className={`p-4 border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#1C1A17] text-[#FAF8F4] border-[#1C1A17]'
                          : 'bg-[#F6F3EC] text-[#1C1A17] border-[#DDD5C7] hover:border-[#1C1A17]'
                      }`}
                    >
                      <span className="block text-sm font-semibold">{item.label}</span>
                      <span
                        className={`block text-xs mt-1 leading-relaxed ${
                          active ? 'text-[#C7BEB0]' : 'text-[#5C554C]'
                        }`}
                      >
                        {item.shortDesc}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Step 2: Area & Floors */}
            <div className="bg-[#FAF8F4] border border-[#DDD5C7] p-6 sm:p-7 space-y-6">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1A17]">
                2. Luas Bangunan &amp; Jumlah Lantai
              </h2>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label htmlFor="calc-area-number" className="text-sm font-medium text-[#433E37]">
                    Total Luas Bangunan / Ruang yang Dikerjakan
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="calc-area-number"
                      type="number"
                      inputMode="numeric"
                      min={AREA_MIN}
                      max={AREA_MAX}
                      value={areaText}
                      onChange={(e) => setAreaText(e.target.value)}
                      onBlur={() => setAreaText(String(areaSqm))}
                      className="w-24 px-3 py-1.5 bg-[#F6F3EC] border border-[#DDD5C7] font-mono text-right text-base font-medium text-[#1C1A17] focus:outline-none focus:border-[#9E5338]"
                    />
                    <span className="font-mono text-sm text-[#7B7367]">m²</span>
                  </div>
                </div>

                <input
                  id="calc-area-slider"
                  aria-label="Geser luas bangunan dalam meter persegi"
                  type="range"
                  min={AREA_MIN}
                  max={AREA_MAX}
                  step={5}
                  value={areaSqm}
                  onChange={(e) => setAreaFromControl(Number(e.target.value))}
                  className="arch-range"
                />

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs text-[#7B7367] mr-1">Ukuran umum:</span>
                  {AREA_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAreaFromControl(preset)}
                      className={`px-2.5 py-1 text-xs font-mono border transition-colors cursor-pointer ${
                        areaSqm === preset
                          ? 'bg-[#9E5338] text-[#FAF8F4] border-[#9E5338]'
                          : 'bg-[#F6F3EC] text-[#5C554C] border-[#DDD5C7] hover:border-[#1C1A17]'
                      }`}
                    >
                      {preset} m²
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#EAE3D7]">
                <div className="space-y-2.5">
                  <span className="block text-sm font-medium text-[#433E37]">Jumlah Lantai</span>
                  <div className="grid grid-cols-3 gap-2">
                    {([1, 2, 3] as const).map((f) => (
                      <button
                        key={f}
                        id={`calc-floor-${f}`}
                        type="button"
                        onClick={() => setFloors(f)}
                        className={`py-2.5 text-sm font-mono border transition-colors cursor-pointer ${
                          floors === f
                            ? 'bg-[#1C1A17] text-[#FAF8F4] border-[#1C1A17]'
                            : 'bg-[#F6F3EC] text-[#433E37] border-[#DDD5C7] hover:border-[#1C1A17]'
                        }`}
                      >
                        {f} Lantai
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <label htmlFor="calc-region-select" className="block text-sm font-medium text-[#433E37]">
                    Wilayah Proyek
                  </label>
                  <select
                    id="calc-region-select"
                    value={region}
                    onChange={(e) => setRegion(e.target.value as LocationRegion)}
                    className="w-full px-3.5 py-2.5 bg-[#F6F3EC] border border-[#DDD5C7] text-sm font-medium text-[#1C1A17] focus:outline-none focus:border-[#9E5338] cursor-pointer"
                  >
                    {CALC_REGIONS.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Step 3: Material Finishing Tier */}
            <div className="bg-[#FAF8F4] border border-[#DDD5C7] p-6 sm:p-7 space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1A17]">
                3. Kelas Spesifikasi &amp; Material Finishing
              </h2>
              <div className="space-y-3">
                {CALC_TIERS.map((item) => {
                  const active = tier === item.id
                  return (
                    <button
                      key={item.id}
                      id={`calc-tier-${item.id}`}
                      type="button"
                      onClick={() => setTier(item.id)}
                      className={`w-full p-4 border text-left transition-all cursor-pointer flex items-start justify-between gap-4 ${
                        active
                          ? 'bg-[#1C1A17] text-[#FAF8F4] border-[#1C1A17]'
                          : 'bg-[#F6F3EC] text-[#1C1A17] border-[#DDD5C7] hover:border-[#1C1A17]'
                      }`}
                    >
                      <div>
                        <span className="block text-sm font-semibold">{item.label}</span>
                        <span
                          className={`block text-xs mt-1 leading-relaxed ${
                            active ? 'text-[#C7BEB0]' : 'text-[#5C554C]'
                          }`}
                        >
                          {item.specSummary}
                        </span>
                      </div>
                      <span
                        className={`font-mono text-xs shrink-0 px-2 py-0.5 ${
                          active ? 'bg-[#9E5338] text-[#FAF8F4]' : 'bg-[#EDE7DC] text-[#5C554C]'
                        }`}
                      >
                        {item.multiplier}x
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right Sticky Estimation Ledger */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className="bg-[#1B1917] text-[#FAF8F4] p-7 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-[#322E2A] pb-4">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D2896B]">
                  <Calculator className="w-4 h-4" />
                  <span>Hasil Simulasi RAB Awal</span>
                </div>
                <span className="font-mono text-xs text-[#A59C8F]">{areaSqm} m²</span>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-[#A59C8F]">Perkiraan Rentang Total Investasi</p>
                <p
                  id="calc-result-total"
                  className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF8F4] leading-tight"
                >
                  {formatRupiahCompact(result.minTotal)} – {formatRupiahCompact(result.maxTotal)}
                </p>
                <p className="font-mono text-xs text-[#C7BEB0]">
                  {formatRupiahFull(result.minTotal)} s.d. {formatRupiahFull(result.maxTotal)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#322E2A]">
                <div>
                  <span className="block text-[11px] text-[#A59C8F]">Acuan Biaya / m²</span>
                  <span className="block font-mono text-sm text-[#FAF8F4] mt-1">
                    {formatRupiahCompact(result.ratePerSqmMin)} –{' '}
                    {formatRupiahCompact(result.ratePerSqmMax)}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-[#A59C8F]">Estimasi Durasi</span>
                  <span className="block font-mono text-sm text-[#FAF8F4] mt-1">
                    {result.durationMinMonths} – {result.durationMaxMonths} Bulan
                  </span>
                </div>
              </div>

              {/* Stacked Visual Bar */}
              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A59C8F]">
                  Rincian Alokasi Komponen Biaya
                </p>
                <div className="h-3 w-full flex overflow-hidden bg-[#2F2B27]">
                  {result.breakdown.map((b) => (
                    <div
                      key={b.label}
                      style={{ width: `${b.percentage}%` }}
                      className={b.colorClass}
                      title={`${b.label}: ${b.percentage}%`}
                    />
                  ))}
                </div>
                <ul className="space-y-2.5 pt-1">
                  {result.breakdown.map((b) => (
                    <li
                      key={b.label}
                      className="flex items-start justify-between gap-3 text-xs border-b border-[#2B2724] pb-2 last:border-b-0"
                    >
                      <span className="flex items-center gap-2 text-[#D6CEC2]">
                        <span className={`w-2.5 h-2.5 shrink-0 ${b.colorClass}`} />
                        <span>
                          {b.label} ({b.percentage}%)
                        </span>
                      </span>
                      <span className="font-mono text-[#FAF8F4] shrink-0">
                        {formatRupiahCompact(b.amountMin)} – {formatRupiahCompact(b.amountMax)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                id="calc-send-to-consultation"
                type="button"
                onClick={() =>
                  navigate('/konsultasi', {
                    state: {
                      estimateSummary: result.summaryText,
                      projectType,
                      areaSqm,
                      budgetRange: `${formatRupiahCompact(result.minTotal)} – ${formatRupiahCompact(result.maxTotal)}`,
                      region,
                    },
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#9E5338] text-[#FAF8F4] text-sm font-medium tracking-wide hover:bg-[#B26043] transition-colors cursor-pointer"
              >
                <span>Bawa Hasil Ini ke Konsultasi</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#FAF8F4] border border-[#DDD5C7] p-5 flex items-start gap-3 text-xs text-[#5C554C] leading-relaxed">
              <Info className="w-4 h-4 text-[#9E5338] shrink-0 mt-0.5" />
              <p>
                Angka di atas merupakan simulasi indikatif awal (di luar biaya PBG, penyambungan
                daya PLN/PDAM baru, dan penguatan pondasi tanah khusus). RAB final akan dikunci
                setelah survei tapak dan gambar kerja (DED) disetujui.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
