import { MoveHorizontal } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'

interface BeforeAfterSliderProps {
  beforeImage: string
  afterImage: string
  beforeLabel?: string
  afterLabel?: string
  altTitle: string
  caption?: string
  initialPosition?: number
  id?: string
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Sebelum',
  afterLabel = 'Sesudah',
  altTitle,
  caption,
  initialPosition = 50,
  id = 'before-after-slider',
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(initialPosition)
  const [dragging, setDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.width <= 0) return
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.max(2, Math.min(98, pct)))
  }, [])

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
    updateFromClientX(e.clientX)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    updateFromClientX(e.clientX)
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId)
      }
      setDragging(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setPosition((prev) => Math.max(0, prev - 5))
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      setPosition((prev) => Math.min(100, prev + 5))
    }
  }

  return (
    <div id={id} className="space-y-3">
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={`Perbandingan Sebelum dan Sesudah ${altTitle}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative w-full aspect-[4/3] overflow-hidden select-none touch-none cursor-ew-resize bg-[#EDE7DC] border border-[#DDD5C7] focus:outline-none focus:ring-2 focus:ring-[#9E5338]"
      >
        {/* Base Layer: AFTER (Sesudah) */}
        <img
          src={afterImage}
          alt={`${altTitle} — Sesudah renovasi`}
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Clipped Layer: BEFORE (Sebelum) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt={`${altTitle} — Sebelum renovasi`}
            draggable={false}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Corner editorial tags */}
        <div className="absolute top-3.5 left-3.5 z-10 pointer-events-none">
          <span
            className={`inline-block px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] bg-[#1C1A17]/82 text-[#FAF8F4] backdrop-blur-sm transition-opacity duration-200 ${
              position < 16 ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {beforeLabel}
          </span>
        </div>

        <div className="absolute top-3.5 right-3.5 z-10 pointer-events-none">
          <span
            className={`inline-block px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] bg-[#9E5338]/92 text-[#FAF8F4] backdrop-blur-sm transition-opacity duration-200 ${
              position > 84 ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {afterLabel}
          </span>
        </div>

        {/* Vertical divider line & tactile grab handle */}
        <div
          className="absolute top-0 bottom-0 z-20 pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-0 bottom-0 -translate-x-1/2 w-[2px] bg-[#FAF8F4] shadow-[0_0_12px_rgba(28,26,23,0.45)]" />
          <div
            className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FAF8F4] text-[#1C1A17] border border-[#DDD5C7] shadow-lg flex items-center justify-center transition-transform ${
              dragging ? 'scale-110 bg-[#9E5338] text-[#FAF8F4] border-[#9E5338]' : ''
            }`}
          >
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Quick snap bar & caption */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        {caption ? (
          <p className="text-xs sm:text-sm text-[#5C554C] leading-relaxed">{caption}</p>
        ) : (
          <span />
        )}
        <div className="inline-flex items-center border border-[#DDD5C7] bg-[#FAF8F4] shrink-0 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setPosition(92)}
            className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
              position >= 80 ? 'bg-[#1C1A17] text-[#FAF8F4]' : 'text-[#5C554C] hover:bg-[#EDE7DC]'
            }`}
          >
            Sebelum
          </button>
          <button
            type="button"
            onClick={() => setPosition(50)}
            className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider border-x border-[#DDD5C7] transition-colors cursor-pointer ${
              position > 20 && position < 80
                ? 'bg-[#1C1A17] text-[#FAF8F4]'
                : 'text-[#5C554C] hover:bg-[#EDE7DC]'
            }`}
          >
            50 / 50
          </button>
          <button
            type="button"
            onClick={() => setPosition(8)}
            className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
              position <= 20 ? 'bg-[#9E5338] text-[#FAF8F4]' : 'text-[#5C554C] hover:bg-[#EDE7DC]'
            }`}
          >
            Sesudah
          </button>
        </div>
      </div>
    </div>
  )
}
