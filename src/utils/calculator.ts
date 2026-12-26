export type ProjectCalcType = 'bangun-baru' | 'renovasi' | 'interior' | 'komersial'
export type MaterialTier = 'standar' | 'premium' | 'signature'
export type LocationRegion = 'jabodetabek' | 'bandung' | 'bali'

export interface CalculatorInput {
  projectType: ProjectCalcType
  areaSqm: number
  floors: 1 | 2 | 3
  tier: MaterialTier
  region: LocationRegion
}

export interface CostBreakdownItem {
  label: string
  percentage: number
  amountMin: number
  amountMax: number
  colorClass: string
}

export interface CalculatorResult {
  minTotal: number
  maxTotal: number
  ratePerSqmMin: number
  ratePerSqmMax: number
  durationMinMonths: number
  durationMaxMonths: number
  breakdown: CostBreakdownItem[]
  summaryText: string
}

export const CALC_PROJECT_TYPES: {
  id: ProjectCalcType
  label: string
  shortDesc: string
  baseRate: number // IDR per m² for 'standar' tier
}[] = [
  {
    id: 'bangun-baru',
    label: 'Bangun Baru (Design & Build)',
    shortDesc: 'Dari lahan kosong hingga siap huni, lengkap struktur & arsitektur.',
    baseRate: 7800000,
  },
  {
    id: 'renovasi',
    label: 'Renovasi Menyeluruh',
    shortDesc: 'Perombakan tata ruang, fasad, lantai, plafon, dan utilitas rumah eksisting.',
    baseRate: 5600000,
  },
  {
    id: 'interior',
    label: 'Desain & Fit-Out Interior',
    shortDesc: 'Kabinet custom, dinding finishing, tata cahaya, dan loose furniture.',
    baseRate: 4400000,
  },
  {
    id: 'komersial',
    label: 'Ruang Komersial / Kafe / Butik',
    shortDesc: 'Fit-out cepat untuk ruko, kedai kopi, klinik, galeri, atau kantor.',
    baseRate: 5900000,
  },
]

export const CALC_TIERS: {
  id: MaterialTier
  label: string
  multiplier: number
  specSummary: string
}[] = [
  {
    id: 'standar',
    label: 'Standar Modern',
    multiplier: 1.0,
    specSummary: 'Granit tile matte, kusen aluminium powder-coat, HPL woodgrain, sanitair TOTO/Grohe standar.',
  },
  {
    id: 'premium',
    label: 'Premium Arsitektural',
    multiplier: 1.32,
    specSummary: 'Batu alam travertine/teraso, kayu jati solid aksen, plester lime-wash, tata cahaya arsitektural.',
  },
  {
    id: 'signature',
    label: 'Signature Bespoke',
    multiplier: 1.72,
    specSummary: 'Marmer/travertine slab penuh, kayu jati/ulin pilihan, smart home terintegrasi, furnitur bespoke.',
  },
]

export const CALC_REGIONS: {
  id: LocationRegion
  label: string
  multiplier: number
}[] = [
  { id: 'jabodetabek', label: 'Jabodetabek', multiplier: 1.05 },
  { id: 'bandung', label: 'Bandung & Jawa Barat', multiplier: 0.96 },
  { id: 'bali', label: 'Bali & Luar Pulau', multiplier: 1.14 },
]

export function calculateProjectEstimate(input: CalculatorInput): CalculatorResult {
  const safeArea = Math.max(1, Number.isFinite(input.areaSqm) ? Math.round(input.areaSqm) : 1)
  const typeObj = CALC_PROJECT_TYPES.find((t) => t.id === input.projectType) ?? CALC_PROJECT_TYPES[0]
  const tierObj = CALC_TIERS.find((t) => t.id === input.tier) ?? CALC_TIERS[1]
  const regionObj = CALC_REGIONS.find((r) => r.id === input.region) ?? CALC_REGIONS[0]

  const floorMultiplier =
    input.projectType === 'interior' || input.projectType === 'komersial'
      ? 1 + (input.floors - 1) * 0.03
      : 1 + (input.floors - 1) * 0.065

  const rawRate = typeObj.baseRate * tierObj.multiplier * regionObj.multiplier * floorMultiplier
  const ratePerSqmMin = Math.round((rawRate * 0.92) / 100000) * 100000
  const ratePerSqmMax = Math.round((rawRate * 1.1) / 100000) * 100000

  const minTotal = ratePerSqmMin * safeArea
  const maxTotal = ratePerSqmMax * safeArea

  // Realistic duration formula
  const baseMonths =
    input.projectType === 'bangun-baru'
      ? 6 + safeArea / 75 + (input.floors - 1) * 1.5
      : input.projectType === 'renovasi'
        ? 3.5 + safeArea / 85 + (input.floors - 1) * 0.8
        : 2 + safeArea / 95

  const durationMinMonths = Math.max(2, Math.round(baseMonths))
  const durationMaxMonths = durationMinMonths + (input.projectType === 'bangun-baru' ? 2 : 1)

  const weights =
    input.projectType === 'interior' || input.projectType === 'komersial'
      ? [
          { label: 'Pekerjaan Sipil, Lantai & Plafon', percentage: 26, colorClass: 'bg-[#292522]' },
          { label: 'Kabinet Custom & Material Finishing', percentage: 40, colorClass: 'bg-[#9E5338]' },
          { label: 'MEP, Tata Udara & Pencahayaan', percentage: 18, colorClass: 'bg-[#354539]' },
          { label: 'Desain, Gambar Kerja & Supervisi', percentage: 16, colorClass: 'bg-[#B59B78]' },
        ]
      : [
          { label: 'Struktur, Pondasi & Pekerjaan Sipil', percentage: 34, colorClass: 'bg-[#292522]' },
          { label: 'Arsitektur, Fasad & Finishing Material', percentage: 31, colorClass: 'bg-[#9E5338]' },
          { label: 'MEP, Plumbing & Pencahayaan', percentage: 16, colorClass: 'bg-[#354539]' },
          { label: 'Interior Built-in & Lanskap', percentage: 11, colorClass: 'bg-[#8E7C64]' },
          { label: 'Desain, DED & Manajemen Proyek', percentage: 8, colorClass: 'bg-[#C4B49A]' },
        ]

  const breakdown: CostBreakdownItem[] = weights.map((w) => ({
    label: w.label,
    percentage: w.percentage,
    amountMin: Math.round((minTotal * w.percentage) / 100),
    amountMax: Math.round((maxTotal * w.percentage) / 100),
    colorClass: w.colorClass,
  }))

  const summaryText = `${typeObj.label} · ${safeArea} m² (${input.floors} lantai) · Kelas ${tierObj.label} · ${regionObj.label} — Estimasi ${formatRupiahCompact(minTotal)} s.d. ${formatRupiahCompact(maxTotal)} (±${durationMinMonths}–${durationMaxMonths} bulan)`

  return {
    minTotal,
    maxTotal,
    ratePerSqmMin,
    ratePerSqmMax,
    durationMinMonths,
    durationMaxMonths,
    breakdown,
    summaryText,
  }
}

export function formatRupiahFull(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatRupiahCompact(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) return 'Rp 0'
  if (amount >= 999_500_000) {
    const val = (amount / 1_000_000_000).toFixed(2).replace('.', ',')
    return `Rp ${val} M`
  }
  const jt = Math.round(amount / 1_000_000)
  return `Rp ${jt} Jt`
}
