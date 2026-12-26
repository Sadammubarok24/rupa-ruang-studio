import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  MessageSquareText,
  Sparkles,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { SeoHead } from '../components/SeoHead'
import { CALC_PROJECT_TYPES, type ProjectCalcType } from '../utils/calculator'
import { generateUpcomingWeekdays } from '../utils/schedule'

interface ConsultationPrefillState {
  estimateSummary?: string
  referenceProject?: string
  selectedServiceName?: string
  projectType?: ProjectCalcType
  areaSqm?: number
  budgetRange?: string
  region?: string
}

const CONSULTATION_METHODS = [
  { id: 'studio-kemang', label: 'Kunjungan Studio Kemang (Jakarta Selatan)', desc: 'Diskusi sambil melihat sampel material fisik' },
  { id: 'studio-bandung', label: 'Kunjungan Studio Dago (Bandung)', desc: 'Sesi langsung bersama tim arsitek Bandung' },
  { id: 'survei-lokasi', label: 'Survei Lokasi Lahan / Bangunan', desc: 'Kunjungan tim ke tapak proyek Anda (Jabodetabek / Bandung)' },
  { id: 'video-call', label: 'Konsultasi Online (Google Meet / Zoom)', desc: 'Fleksibel untuk klien luar kota atau tahap awal' },
]

const TIME_SLOTS = ['10:00 WIB', '13:30 WIB', '16:00 WIB']
const CURRENT_YEAR = new Date().getFullYear()

function fallbackCopyText(text: string): boolean {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.top = '-9999px'
  document.body.appendChild(textarea)
  textarea.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  document.body.removeChild(textarea)
  return ok
}

export function ConsultationPage() {
  const location = useLocation()
  const prefill = (location.state as ConsultationPrefillState | null) ?? null
  const upcomingDates = useMemo(() => generateUpcomingWeekdays(), [])

  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [submitted, setSubmitted] = useState(false)
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const [bookingCode, setBookingCode] = useState('')
  const copyTimerRef = useRef<number | null>(null)

  // Form state
  const [projectType, setProjectType] = useState<ProjectCalcType>(
    prefill?.projectType ?? 'bangun-baru',
  )
  const [city, setCity] = useState(
    prefill?.region === 'bandung'
      ? 'Bandung'
      : prefill?.region === 'bali'
        ? 'Bali'
        : 'Jakarta Selatan',
  )
  const [areaSqm, setAreaSqm] = useState(String(prefill?.areaSqm ?? 200))
  const [budgetRange, setBudgetRange] = useState(
    prefill?.budgetRange ?? 'Rp 1,5 M – Rp 3 M',
  )
  const [attachedEstimate, setAttachedEstimate] = useState(prefill?.estimateSummary ?? '')
  const [methodId, setMethodId] = useState(CONSULTATION_METHODS[0].id)
  const [selectedDate, setSelectedDate] = useState(upcomingDates[1]?.value ?? upcomingDates[0].value)
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0])
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState(
    prefill?.referenceProject
      ? `Tertarik dengan referensi gaya & kualitas proyek ${prefill.referenceProject}.`
      : prefill?.selectedServiceName
        ? `Ingin mendiskusikan paket ${prefill.selectedServiceName}.`
        : '',
  )
  const [formError, setFormError] = useState('')

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  const projectTypeLabel =
    CALC_PROJECT_TYPES.find((p) => p.id === projectType)?.label ?? 'Bangun Baru'
  const methodObj =
    CONSULTATION_METHODS.find((m) => m.id === methodId) ?? CONSULTATION_METHODS[0]
  const dateObj = upcomingDates.find((d) => d.value === selectedDate) ?? upcomingDates[0]

  const whatsappPreviewText = useMemo(() => {
    const cleanCity = city.trim()
    const cleanArea = areaSqm.trim()
    const cleanEmail = email.trim()
    const lines = [
      `Halo Tim Rupa Ruang Studio,`,
      ``,
      `Saya *${fullName.trim() || 'Calon Klien'}* ingin menjadwalkan sesi konsultasi proyek:`,
      `• Kode Simulasi: ${bookingCode || `RR-${CURRENT_YEAR}-DRAFT`}`,
      `• Jenis Proyek: ${projectTypeLabel}`,
      `• Lokasi & Luas: ${cleanCity} (±${cleanArea} m²)`,
      `• Kisaran Anggaran: ${budgetRange}`,
      `• Metode Pertemuan: ${methodObj.label}`,
      `• Usulan Jadwal: ${dateObj.dayName}, ${dateObj.label} pukul ${selectedSlot}`,
    ]
    if (cleanEmail) {
      lines.push(`• Email: ${cleanEmail}`)
    }
    if (attachedEstimate) {
      lines.push(`• Lampiran Kalkulator: ${attachedEstimate}`)
    }
    if (notes.trim()) {
      lines.push(`• Catatan Tambahan: ${notes.trim()}`)
    }
    lines.push(``, `Mohon konfirmasi ketersediaan jadwal arsitek. Terima kasih.`)
    return lines.join('\n')
  }, [
    fullName,
    bookingCode,
    projectTypeLabel,
    city,
    areaSqm,
    budgetRange,
    methodObj.label,
    dateObj.dayName,
    dateObj.label,
    selectedSlot,
    email,
    attachedEstimate,
    notes,
  ])

  const validateStep1 = (): boolean => {
    if (!city.trim()) {
      setFormError('Mohon isi Kota / Area Lokasi proyek pada Langkah 01.')
      setStep(1)
      return false
    }
    const parsedArea = Number(areaSqm)
    if (!areaSqm.trim() || !Number.isFinite(parsedArea) || parsedArea < 25 || parsedArea > 2000) {
      setFormError('Mohon isi Perkiraan Luas antara 25 hingga 2000 m² pada Langkah 01.')
      setStep(1)
      return false
    }
    return true
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateStep1()) return

    if (!fullName.trim() || !phone.trim()) {
      setFormError('Mohon isi Nama Lengkap dan Nomor WhatsApp untuk melihat simulasi konfirmasi.')
      return
    }
    setFormError('')
    const randomNum = Math.floor(1000 + Math.random() * 9000)
    setBookingCode(`RR-${CURRENT_YEAR}-${randomNum}`)
    setCopyStatus('idle')
    setSubmitted(true)
  }

  const handleCopyWhatsApp = async () => {
    let copiedOk = false
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(whatsappPreviewText)
        copiedOk = true
      } catch {
        copiedOk = fallbackCopyText(whatsappPreviewText)
      }
    } else {
      copiedOk = fallbackCopyText(whatsappPreviewText)
    }

    setCopyStatus(copiedOk ? 'copied' : 'failed')
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current)
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopyStatus('idle')
      copyTimerRef.current = null
    }, 3000)
  }

  return (
    <>
      <SeoHead
        title="Jadwalkan Konsultasi & Survei Lokasi"
        description="Buat janji konsultasi arsitektur, kunjungan studio Kemang atau Bandung, maupun survei lokasi bersama tim Rupa Ruang Studio."
      />

      <section className="surface-plaster border-b border-[#DDD5C7] pt-12 pb-12 lg:pt-16 lg:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9E5338]">
            Booking Konsultasi &amp; Survei
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <h1 className="lg:col-span-7 font-serif text-4xl sm:text-6xl font-medium text-[#1C1A17] leading-[1.06]">
              Mari mulai dari percakapan yang jujur tentang ruang Anda.
            </h1>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#5C554C] leading-relaxed">
              Isi tiga langkah singkat berikut untuk memilih jadwal diskusi. Di akhir formulir, Anda
              akan melihat simulasi konfirmasi booking beserta pratinjau pesan WhatsApp otomatis.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F6F3EC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Prefill notification banner */}
          {(attachedEstimate || prefill?.referenceProject || prefill?.selectedServiceName) &&
            !submitted && (
              <div className="bg-[#FAF8F4] border border-[#9E5338] p-4 sm:p-5 flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-[#9E5338] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-[#433E37] leading-relaxed">
                  <strong className="text-[#1C1A17] block">
                    Data proyek otomatis terisi dari sesi sebelumnya:
                  </strong>
                  <span>
                    {attachedEstimate ||
                      (prefill?.referenceProject
                        ? `Referensi studi kasus: ${prefill.referenceProject}`
                        : `Paket pilihan: ${prefill?.selectedServiceName}`)}
                  </span>
                </div>
              </div>
            )}

          {!submitted ? (
            <div className="bg-[#FAF8F4] border border-[#DDD5C7]">
              {/* Step Indicator */}
              <div className="grid grid-cols-3 border-b border-[#DDD5C7] bg-[#F6F3EC]">
                {[
                  { num: 1 as const, label: 'Ringkasan Proyek' },
                  { num: 2 as const, label: 'Metode & Jadwal' },
                  { num: 3 as const, label: 'Data Kontak' },
                ].map((s) => (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => {
                      setFormError('')
                      setStep(s.num)
                    }}
                    className={`py-4 px-3 sm:px-6 text-left border-r last:border-r-0 border-[#DDD5C7] transition-colors cursor-pointer ${
                      step === s.num
                        ? 'bg-[#1C1A17] text-[#FAF8F4]'
                        : step > s.num
                          ? 'bg-[#FAF8F4] text-[#354539]'
                          : 'text-[#7B7367] hover:bg-[#EDE7DC]'
                    }`}
                  >
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em]">
                      Langkah 0{s.num}
                    </span>
                    <span className="block text-xs sm:text-sm font-medium mt-0.5">{s.label}</span>
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="p-6 sm:p-9 space-y-8">
                {/* STEP 1 */}
                {step === 1 && (
                  <div className="space-y-6 animate-editorial">
                    <h2 className="font-serif text-3xl text-[#1C1A17]">
                      Ceritakan gambaran awal proyek Anda
                    </h2>

                    <div className="space-y-2.5">
                      <span className="block text-xs font-mono uppercase tracking-[0.14em] text-[#5C554C]">
                        Jenis Kebutuhan
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {CALC_PROJECT_TYPES.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => {
                              setProjectType(t.id)
                              setAttachedEstimate('')
                            }}
                            className={`p-4 border text-left transition-colors cursor-pointer ${
                              projectType === t.id
                                ? 'bg-[#1C1A17] text-[#FAF8F4] border-[#1C1A17]'
                                : 'bg-[#F6F3EC] text-[#1C1A17] border-[#DDD5C7] hover:border-[#1C1A17]'
                            }`}
                          >
                            <span className="block text-sm font-semibold">{t.label}</span>
                            <span
                              className={`block text-xs mt-1 ${
                                projectType === t.id ? 'text-[#C7BEB0]' : 'text-[#5C554C]'
                              }`}
                            >
                              {t.shortDesc}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <label
                          htmlFor="consult-city"
                          className="block text-xs font-mono uppercase tracking-[0.14em] text-[#5C554C]"
                        >
                          Kota / Area Lokasi *
                        </label>
                        <input
                          id="consult-city"
                          type="text"
                          value={city}
                          onChange={(e) => {
                            setCity(e.target.value)
                            setFormError('')
                          }}
                          placeholder="Mis. Kemang, Jakarta Selatan"
                          className="w-full px-3.5 py-3 bg-[#F6F3EC] border border-[#DDD5C7] text-sm text-[#1C1A17] focus:outline-none focus:border-[#9E5338]"
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="consult-area"
                          className="block text-xs font-mono uppercase tracking-[0.14em] text-[#5C554C]"
                        >
                          Perkiraan Luas (m²) *
                        </label>
                        <input
                          id="consult-area"
                          type="number"
                          min={25}
                          max={2000}
                          value={areaSqm}
                          onChange={(e) => {
                            setAreaSqm(e.target.value)
                            setAttachedEstimate('')
                            setFormError('')
                          }}
                          className="w-full px-3.5 py-3 bg-[#F6F3EC] border border-[#DDD5C7] font-mono text-sm text-[#1C1A17] focus:outline-none focus:border-[#9E5338]"
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="consult-budget"
                          className="block text-xs font-mono uppercase tracking-[0.14em] text-[#5C554C]"
                        >
                          Kisaran Anggaran
                        </label>
                        <select
                          id="consult-budget"
                          value={budgetRange}
                          onChange={(e) => {
                            setBudgetRange(e.target.value)
                            setAttachedEstimate('')
                          }}
                          className="w-full px-3.5 py-3 bg-[#F6F3EC] border border-[#DDD5C7] text-sm text-[#1C1A17] focus:outline-none focus:border-[#9E5338] cursor-pointer"
                        >
                          {prefill?.budgetRange && (
                            <option value={prefill.budgetRange}>
                              {prefill.budgetRange} (dari Kalkulator)
                            </option>
                          )}
                          <option value="Di bawah Rp 750 Jt">Di bawah Rp 750 Jt</option>
                          <option value="Rp 750 Jt – Rp 1,5 M">Rp 750 Jt – Rp 1,5 M</option>
                          <option value="Rp 1,5 M – Rp 3 M">Rp 1,5 M – Rp 3 M</option>
                          <option value="Rp 3 M – Rp 6 M">Rp 3 M – Rp 6 M</option>
                          <option value="Di atas Rp 6 M">Di atas Rp 6 M</option>
                        </select>
                      </div>
                    </div>

                    {formError && (
                      <p role="alert" className="text-sm text-[#9E5338] font-medium">
                        {formError}
                      </p>
                    )}

                    <div className="flex justify-end pt-4 border-t border-[#EAE3D7]">
                      <button
                        id="consult-next-step-2"
                        type="button"
                        onClick={() => {
                          if (validateStep1()) {
                            setFormError('')
                            setStep(2)
                          }
                        }}
                        className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#9E5338] transition-colors cursor-pointer"
                      >
                        <span>Lanjut Pilih Jadwal</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2 */}
                {step === 2 && (
                  <div className="space-y-6 animate-editorial">
                    <h2 className="font-serif text-3xl text-[#1C1A17]">
                      Pilih metode pertemuan dan waktu yang nyaman
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {CONSULTATION_METHODS.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setMethodId(m.id)}
                          className={`p-4 border text-left transition-colors cursor-pointer ${
                            methodId === m.id
                              ? 'bg-[#1C1A17] text-[#FAF8F4] border-[#1C1A17]'
                              : 'bg-[#F6F3EC] text-[#1C1A17] border-[#DDD5C7] hover:border-[#1C1A17]'
                          }`}
                        >
                          <span className="block text-sm font-semibold">{m.label}</span>
                          <span
                            className={`block text-xs mt-1 ${
                              methodId === m.id ? 'text-[#C7BEB0]' : 'text-[#5C554C]'
                            }`}
                          >
                            {m.desc}
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="space-y-3 pt-2">
                      <span className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#5C554C]">
                        <Calendar className="w-3.5 h-3.5 text-[#9E5338]" />
                        <span>Pilih Tanggal Tersedia</span>
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {upcomingDates.map((d) => (
                          <button
                            key={d.value}
                            type="button"
                            onClick={() => setSelectedDate(d.value)}
                            className={`p-3 border text-center transition-colors cursor-pointer ${
                              selectedDate === d.value
                                ? 'bg-[#9E5338] text-[#FAF8F4] border-[#9E5338]'
                                : 'bg-[#F6F3EC] text-[#1C1A17] border-[#DDD5C7] hover:border-[#1C1A17]'
                            }`}
                          >
                            <span className="block font-mono text-[10px] uppercase opacity-80">
                              {d.dayName}
                            </span>
                            <span className="block text-sm font-semibold mt-0.5">{d.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <span className="block text-xs font-mono uppercase tracking-[0.14em] text-[#5C554C]">
                        Pilih Slot Waktu
                      </span>
                      <div className="grid grid-cols-3 gap-3">
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`py-3 border font-mono text-sm transition-colors cursor-pointer ${
                              selectedSlot === slot
                                ? 'bg-[#1C1A17] text-[#FAF8F4] border-[#1C1A17]'
                                : 'bg-[#F6F3EC] text-[#1C1A17] border-[#DDD5C7] hover:border-[#1C1A17]'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[#EAE3D7]">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-2 px-5 py-3 border border-[#DDD5C7] text-sm font-medium text-[#1C1A17] hover:border-[#1C1A17] cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Kembali</span>
                      </button>
                      <button
                        id="consult-next-step-3"
                        type="button"
                        onClick={() => setStep(3)}
                        className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#9E5338] transition-colors cursor-pointer"
                      >
                        <span>Lanjut Data Kontak</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3 */}
                {step === 3 && (
                  <div className="space-y-6 animate-editorial">
                    <h2 className="font-serif text-3xl text-[#1C1A17]">
                      Lengkapi data Anda untuk simulasi konfirmasi
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label
                          htmlFor="consult-name"
                          className="block text-xs font-mono uppercase tracking-[0.14em] text-[#5C554C]"
                        >
                          Nama Lengkap *
                        </label>
                        <input
                          id="consult-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value)
                            setFormError('')
                          }}
                          placeholder="Contoh: Aditya Pratama"
                          className="w-full px-3.5 py-3 bg-[#F6F3EC] border border-[#DDD5C7] text-sm text-[#1C1A17] focus:outline-none focus:border-[#9E5338]"
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="consult-phone"
                          className="block text-xs font-mono uppercase tracking-[0.14em] text-[#5C554C]"
                        >
                          Nomor WhatsApp *
                        </label>
                        <input
                          id="consult-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value)
                            setFormError('')
                          }}
                          placeholder="Contoh: 0812-3456-7890"
                          className="w-full px-3.5 py-3 bg-[#F6F3EC] border border-[#DDD5C7] font-mono text-sm text-[#1C1A17] focus:outline-none focus:border-[#9E5338]"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="consult-email"
                        className="block text-xs font-mono uppercase tracking-[0.14em] text-[#5C554C]"
                      >
                        Alamat Email (Opsional)
                      </label>
                      <input
                        id="consult-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nama@email.com"
                        className="w-full px-3.5 py-3 bg-[#F6F3EC] border border-[#DDD5C7] text-sm text-[#1C1A17] focus:outline-none focus:border-[#9E5338]"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="consult-notes"
                        className="block text-xs font-mono uppercase tracking-[0.14em] text-[#5C554C]"
                      >
                        Catatan Singkat Tentang Lahan / Keinginan Ruang
                      </label>
                      <textarea
                        id="consult-notes"
                        rows={4}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Misalnya: lahan menghadap barat, butuh 4 kamar tidur + ruang kerja tenang, target mulai bangun kuartal depan..."
                        className="w-full px-3.5 py-3 bg-[#F6F3EC] border border-[#DDD5C7] text-sm text-[#1C1A17] focus:outline-none focus:border-[#9E5338]"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-sm text-[#9E5338] font-medium">
                        {formError}
                      </p>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#EAE3D7]">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#DDD5C7] text-sm font-medium text-[#1C1A17] hover:border-[#1C1A17] cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Ubah Jadwal</span>
                      </button>
                      <button
                        id="consult-submit-btn"
                        type="submit"
                        className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#9E5338] text-[#FAF8F4] text-sm font-medium tracking-wide hover:bg-[#824029] transition-colors cursor-pointer"
                      >
                        <span>Konfirmasi Jadwal &amp; Lihat Preview WhatsApp</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          ) : (
            /* SIMULATED CONFIRMATION & ON-SCREEN WHATSAPP PREVIEW */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-editorial">
              <div className="lg:col-span-6 bg-[#FAF8F4] border border-[#DDD5C7] p-7 sm:p-8 space-y-6">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-7 h-7 text-[#354539] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#354539]">
                      Simulasi Booking Tercatat · {bookingCode}
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1A17] mt-1">
                      Jadwal konsultasi Anda siap dikonfirmasi.
                    </h2>
                  </div>
                </div>

                <p className="text-sm text-[#5C554C] leading-relaxed">
                  Pada website produksi sesungguhnya, data ini langsung masuk ke CRM studio dan
                  membuka percakapan WhatsApp tim arsitek. Dalam mode{' '}
                  <strong className="text-[#1C1A17]">Interactive Portfolio Demo</strong>, kami
                  menampilkan pratinjau pesan otomatis di samping tanpa mengirim ke nomor palsu.
                </p>

                <dl className="divide-y divide-[#EAE3D7] border-y border-[#EAE3D7] text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#7B7367]">Nama Pemohon</dt>
                    <dd className="font-medium text-[#1C1A17] text-right">{fullName.trim()}</dd>
                  </div>
                  {email.trim() && (
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#7B7367]">Email</dt>
                      <dd className="font-mono text-xs text-[#1C1A17] text-right">{email.trim()}</dd>
                    </div>
                  )}
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#7B7367]">Jenis Proyek</dt>
                    <dd className="font-medium text-[#1C1A17] text-right">{projectTypeLabel}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#7B7367]">Lokasi &amp; Luas</dt>
                    <dd className="font-mono text-xs text-[#1C1A17] text-right">
                      {city.trim()} · ±{areaSqm.trim()} m²
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#7B7367]">Metode &amp; Jadwal</dt>
                    <dd className="font-medium text-[#1C1A17] text-right">
                      {dateObj.dayName}, {dateObj.label} · {selectedSlot}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#7B7367]">Kisaran Anggaran</dt>
                    <dd className="font-mono text-xs text-[#9E5338] text-right">{budgetRange}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setStep(1)
                    }}
                    className="px-5 py-3 border border-[#1C1A17] text-xs font-mono uppercase tracking-wider text-[#1C1A17] hover:bg-[#1C1A17] hover:text-[#FAF8F4] transition-colors cursor-pointer"
                  >
                    Simulasi Ulang
                  </button>
                  <Link
                    to="/proyek"
                    className="px-5 py-3 bg-[#1C1A17] text-[#FAF8F4] text-xs font-mono uppercase tracking-wider hover:bg-[#9E5338] transition-colors"
                  >
                    Eksplorasi Proyek Lainnya
                  </Link>
                </div>
              </div>

              {/* Simulated WhatsApp Message Preview */}
              <div className="lg:col-span-6 bg-[#1B1917] text-[#FAF8F4] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[#322E2A] pb-4">
                    <div className="flex items-center gap-2.5">
                      <MessageSquareText className="w-5 h-5 text-[#6FCF97]" />
                      <div>
                        <p className="text-sm font-semibold text-[#FAF8F4]">
                          Pratinjau Pesan WhatsApp Otomatis
                        </p>
                        <p className="font-mono text-[11px] text-[#A59C8F]">
                          Rupa Ruang Concierge · Mode Simulasi Aman
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Chat Bubble */}
                  <div className="bg-[#253129] border border-[#364A3D] p-5 text-xs sm:text-sm text-[#E9F2EC] leading-relaxed whitespace-pre-line font-sans select-all">
                    {whatsappPreviewText}
                    <span className="block text-right font-mono text-[10px] text-[#98B4A1] mt-3 select-none">
                      Terbentuk otomatis · Siap kirim
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    id="copy-whatsapp-preview-btn"
                    type="button"
                    onClick={handleCopyWhatsApp}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#FAF8F4] text-[#1C1A17] text-sm font-medium hover:bg-[#9E5338] hover:text-[#FAF8F4] transition-colors cursor-pointer"
                  >
                    {copyStatus === 'copied' ? (
                      <>
                        <Check className="w-4 h-4 text-[#354539]" />
                        <span>Format Pesan Tersalin ke Clipboard</span>
                      </>
                    ) : copyStatus === 'failed' ? (
                      <>
                        <AlertCircle className="w-4 h-4 text-[#9E5338]" />
                        <span>Gagal Menyalin Otomatis — Blok &amp; Salin Teks di Atas</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Salin Format Pesan WhatsApp</span>
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-[#A59C8F] text-center">
                    Tidak membuka tautan eksternal ke nomor fiktif agar pengalaman uji coba klien tetap mulus.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
