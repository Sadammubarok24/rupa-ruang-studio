import { ArrowUpRight, Award, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { STUDIO_IMAGES } from '../assets/images'
import { SeoHead } from '../components/SeoHead'
import { STUDIO_OFFICES, STUDIO_RECOGNITIONS, STUDIO_TEAM } from '../data/studio'

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="Tentang Studio & Tim Arsitek"
        description="Mengenal filosofi arsitektur tropis pasif, para prinsipal arsitek & insinyur, serta dua lokasi studio Rupa Ruang di Kemang Jakarta Selatan dan Dago Bandung."
      />

      {/* Manifesto Hero */}
      <section className="surface-plaster border-b border-[#DDD5C7] pt-12 pb-14 lg:pt-16 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9E5338]">
                Tentang Rupa Ruang Studio · Est. 2018
              </p>
              <h1 className="font-serif text-4xl sm:text-6xl font-medium text-[#1C1A17] leading-[1.06]">
                Kami percaya arsitektur yang baik terasa sejuk bahkan sebelum AC dinyalakan.
              </h1>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#5C554C] leading-relaxed">
              Didirikan di Jakarta Selatan dan berkembang hingga Bandung, Rupa Ruang Studio
              mempertemukan kepekaan desain arsitektur tropis dengan disiplin teknik konstruksi
              agar setiap garis gambar terbangun persis sebagaimana direncanakan.
            </p>
          </div>

          <div className="aspect-[16/9] sm:aspect-[21/9] overflow-hidden border border-[#DDD5C7] bg-[#EDE7DC]">
            <img
              src={STUDIO_IMAGES.studioAtelier}
              alt="Meja kerja maket, gambar cetak biru, dan perpustakaan sampel material di Rupa Ruang Studio Kemang"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Three Architectural Pillars */}
      <section className="py-16 lg:py-20 bg-[#FAF8F4] border-b border-[#DDD5C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3 border-t border-[#1C1A17] pt-5">
            <span className="font-mono text-xs text-[#9E5338]">Prinsip 01</span>
            <h2 className="font-serif text-3xl text-[#1C1A17]">Responsif pada Iklim Tropis</h2>
            <p className="text-sm text-[#5C554C] leading-relaxed">
              Setiap denah diuji terhadap lintasan matahari khatulistiwa, tritisan hujan deras,
              dan bukaan silang sehingga bangunan nyaman secara alami dan hemat energi jangka panjang.
            </p>
          </div>
          <div className="space-y-3 border-t border-[#1C1A17] pt-5">
            <span className="font-mono text-xs text-[#9E5338]">Prinsip 02</span>
            <h2 className="font-serif text-3xl text-[#1C1A17]">Kejujuran Material Nusantara</h2>
            <p className="text-sm text-[#5C554C] leading-relaxed">
              Kami mengutamakan batu paras, travertine lokal, kayu jati perhutani, teraso cor, dan
              plester kapur yang menua dengan patina indah alih-alih material sintetis sekali pakai.
            </p>
          </div>
          <div className="space-y-3 border-t border-[#1C1A17] pt-5">
            <span className="font-mono text-xs text-[#9E5338]">Prinsip 03</span>
            <h2 className="font-serif text-3xl text-[#1C1A17]">Satu Tanggung Jawab Desain–Bangun</h2>
            <p className="text-sm text-[#5C554C] leading-relaxed">
              Arsitek, desainer interior, dan insinyur sipil bekerja di bawah satu atap untuk
              mencegah miskomunikasi gambar di lapangan dan menjaga ketepatan anggaran klien.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 lg:py-20 bg-[#F6F3EC] border-b border-[#DDD5C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9E5338]">
              Tim Inti &amp; Prinsipal
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1A17] mt-2">
              Orang-orang di balik garis gambar dan supervisi lapangan.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STUDIO_TEAM.map((member) => (
              <article
                key={member.name}
                className="bg-[#FAF8F4] border border-[#DDD5C7] p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 bg-[#1C1A17] text-[#FAF8F4] font-serif text-2xl flex items-center justify-center">
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl text-[#1C1A17] leading-snug">
                      {member.name}
                    </h3>
                    <p className="text-xs font-medium text-[#9E5338] mt-1">{member.role}</p>
                    <p className="font-mono text-[11px] text-[#7B7367] mt-1">{member.alumni}</p>
                  </div>
                  <p className="text-xs sm:text-sm text-[#5C554C] leading-relaxed">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Publications */}
      <section className="py-16 lg:py-20 bg-[#FAF8F4] border-b border-[#DDD5C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E5338]">
              <Award className="w-4 h-4" />
              <span>Apresiasi &amp; Publikasi</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1A17]">
              Rekam jejak yang diapresiasi komunitas arsitektur.
            </h2>
          </div>
          <div className="lg:col-span-8 divide-y divide-[#DDD5C7] border-y border-[#DDD5C7]">
            {STUDIO_RECOGNITIONS.map((rec) => (
              <div
                key={rec.title}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="flex items-baseline gap-5">
                  <span className="font-mono text-xs text-[#9E5338] shrink-0">{rec.year}</span>
                  <p className="font-serif text-xl sm:text-2xl text-[#1C1A17]">{rec.title}</p>
                </div>
                <span className="font-mono text-xs text-[#7B7367] sm:text-right">
                  {rec.project}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two Studios */}
      <section className="py-16 lg:py-20 bg-[#F6F3EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E5338]">
                Kunjungi Perpustakaan Material Kami
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1A17] mt-2">
                Dua Studio di Jakarta &amp; Bandung
              </h2>
            </div>
            <Link
              to="/konsultasi"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#9E5338] transition-colors self-start"
            >
              <span>Buat Janji Kunjungan Studio</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STUDIO_OFFICES.map((office) => (
              <div
                key={office.city}
                className="bg-[#FAF8F4] border border-[#DDD5C7] p-7 sm:p-8 space-y-4"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E5338]">
                  {office.label}
                </p>
                <h3 className="font-serif text-3xl text-[#1C1A17]">Studio {office.city}</h3>
                <div className="space-y-3 text-sm text-[#433E37] pt-2">
                  <p className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#9E5338] shrink-0 mt-1" />
                    <span>{office.address}</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#9E5338] shrink-0 mt-1" />
                    <span>{office.hours}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#9E5338] shrink-0" />
                    <span className="font-mono text-xs">{office.phone}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#9E5338] shrink-0" />
                    <span>{office.email}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
