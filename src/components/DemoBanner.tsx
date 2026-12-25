import { Info, X } from 'lucide-react'
import { useState } from 'react'

export function DemoBanner() {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  return (
    <div
      id="demo-portfolio-banner"
      role="status"
      className="bg-[#1B1917] text-[#E6DFD3] border-b border-[#322E2A] text-xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <Info className="w-3.5 h-3.5 text-[#D2896B] shrink-0" aria-hidden="true" />
          <p className="leading-snug">
            <span className="font-semibold tracking-wide uppercase text-[#FAF8F4] mr-1.5">
              Interactive Portfolio Demo
            </span>
            <span className="sm:hidden text-[#C7BEB0]">
              · Seluruh proyek &amp; formulir bersifat simulasi.
            </span>
            <span className="hidden sm:inline text-[#C7BEB0]">
              Seluruh proyek fiktif, kalkulator estimasi, dan formulir konsultasi di Rupa Ruang Studio bersifat simulasi interaktif.
            </span>
          </p>
        </div>
        <button
          id="dismiss-demo-banner-btn"
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Tutup pemberitahuan demo"
          className="p-1 text-[#A59C8F] hover:text-[#FAF8F4] transition-colors shrink-0 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}
