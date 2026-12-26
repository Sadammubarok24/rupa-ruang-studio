import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { STUDIO_OFFICES } from '../data/studio'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-[#1B1917] text-[#E6DFD3] border-t border-[#322E2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#322E2A]">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 bg-[#FAF8F4] text-[#1C1A17] flex items-center justify-center shrink-0">
                <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" aria-hidden="true">
                  <path
                    d="M7 25V7H18C21.3137 7 24 9.68629 24 13C24 16.3137 21.3137 19 18 19H12"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="square"
                  />
                  <path d="M16.5 19L23.5 25" stroke="#9E5338" strokeWidth="2.2" strokeLinecap="square" />
                </svg>
              </span>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#FAF8F4] leading-none">
                  Rupa Ruang Studio
                </p>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#A59C8F] mt-1">
                  Jakarta Selatan · Bandung · Est. 2018
                </p>
              </div>
            </div>
            <p className="text-sm text-[#B8AFA2] leading-relaxed max-w-md">
              Studio arsitektur tropis modern, desain interior, dan kontraktor Design &amp; Build.
              Kami merancang ruang yang merespons iklim Nusantara, menua dengan anggun, dan dibangun
              dengan transparansi anggaran penuh.
            </p>
            <div className="pt-2">
              <Link
                to="/konsultasi"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#FAF8F4] border-b border-[#C16E4F] pb-1 hover:text-[#D99173] transition-colors"
              >
                <span>Mulai Diskusi Proyek Anda</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#A59C8F]">
              Navigasi
            </h2>
            <ul className="space-y-2.5 text-sm text-[#D6CEC2]">
              <li>
                <Link to="/" className="hover:text-[#FAF8F4] transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/proyek" className="hover:text-[#FAF8F4] transition-colors">
                  Portofolio Proyek
                </Link>
              </li>
              <li>
                <Link to="/layanan" className="hover:text-[#FAF8F4] transition-colors">
                  Layanan &amp; Paket Harga
                </Link>
              </li>
              <li>
                <Link to="/kalkulator" className="hover:text-[#FAF8F4] transition-colors">
                  Kalkulator Estimasi
                </Link>
              </li>
              <li>
                <Link to="/tentang" className="hover:text-[#FAF8F4] transition-colors">
                  Tentang Studio
                </Link>
              </li>
              <li>
                <Link to="/konsultasi" className="hover:text-[#FAF8F4] transition-colors">
                  Jadwalkan Konsultasi
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {STUDIO_OFFICES.map((office) => (
              <div key={office.city} className="space-y-3">
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#D2896B]">
                  Studio {office.city}
                </h2>
                <div className="space-y-2.5 text-sm text-[#C7BEB0]">
                  <p className="flex items-start gap-2.5 leading-relaxed">
                    <MapPin className="w-4 h-4 text-[#8E8577] shrink-0 mt-0.5" />
                    <span>{office.address}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#8E8577] shrink-0" />
                    <span className="font-mono text-xs">{office.phone}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#8E8577] shrink-0" />
                    <span>{office.email}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8E8577]">
          <p>
            © {CURRENT_YEAR} Rupa Ruang Studio. Proyek konsep portofolio interaktif — seluruh data
            bersifat fiktif.
          </p>
          <p className="font-mono text-[11px] tracking-wider uppercase text-[#A59C8F]">
            STRA / IAI Registered Practice Concept
          </p>
        </div>
      </div>
    </footer>
  )
}
