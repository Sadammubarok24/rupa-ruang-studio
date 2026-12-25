import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/proyek', label: 'Proyek' },
  { to: '/layanan', label: 'Layanan & Harga' },
  { to: '/kalkulator', label: 'Kalkulator Biaya' },
  { to: '/tentang', label: 'Tentang Studio' },
]

export function Navbar() {
  const [openAtPath, setOpenAtPath] = useState<string | null>(null)
  const location = useLocation()
  const mobileOpen = openAtPath === location.pathname

  return (
    <header className="sticky top-0 z-40 bg-[#F6F3EC]/92 backdrop-blur-md border-b border-[#DDD5C7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        <Link
          id="nav-brand-logo"
          to="/"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <span className="w-9 h-9 bg-[#1C1A17] text-[#FAF8F4] flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#9E5338]">
            <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" aria-hidden="true">
              <path
                d="M7 25V7H18C21.3137 7 24 9.68629 24 13C24 16.3137 21.3137 19 18 19H12"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="square"
              />
              <path d="M16.5 19L23.5 25" stroke="#D2896B" strokeWidth="2.2" strokeLinecap="square" />
            </svg>
          </span>
          <div className="leading-none">
            <span className="block font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#1C1A17]">
              Rupa Ruang
            </span>
            <span className="block text-[10px] tracking-[0.22em] uppercase text-[#7B7367] mt-0.5">
              Arsitektur · Design &amp; Build
            </span>
          </div>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors py-1 relative ${
                  isActive
                    ? 'text-[#1C1A17] after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-[1.5px] after:bg-[#9E5338]'
                    : 'text-[#5C554C] hover:text-[#1C1A17]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            id="nav-cta-konsultasi"
            to="/konsultasi"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium tracking-wide hover:bg-[#9E5338] transition-colors"
          >
            <span>Jadwalkan Konsultasi</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <button
          id="nav-mobile-toggle"
          type="button"
          onClick={() => setOpenAtPath((prev) => (prev === location.pathname ? null : location.pathname))}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="lg:hidden p-2.5 border border-[#DDD5C7] text-[#1C1A17] hover:bg-[#EDE7DC] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DDD5C7] bg-[#FAF8F4] px-4 sm:px-6 py-6 space-y-2 animate-editorial">
          <nav aria-label="Navigasi mobile" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-3 py-3 text-base font-medium border-b border-[#EDE7DC] transition-colors ${
                    isActive ? 'text-[#9E5338] bg-[#F6F3EC]' : 'text-[#1C1A17] hover:bg-[#F6F3EC]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="pt-4">
            <Link
              id="nav-mobile-cta-konsultasi"
              to="/konsultasi"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium tracking-wide hover:bg-[#9E5338] transition-colors"
            >
              <span>Jadwalkan Konsultasi &amp; Survei</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
