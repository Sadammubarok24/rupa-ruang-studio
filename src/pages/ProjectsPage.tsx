import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { SeoHead } from '../components/SeoHead'
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from '../data/projects'

type SortOption = 'terbaru' | 'luas-terbesar' | 'nilai-tertinggi'

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | ProjectCategory>('Semua')
  const [onlyBeforeAfter, setOnlyBeforeAfter] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('terbaru')

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()

    const list = PROJECTS.filter((project) => {
      if (selectedCategory !== 'Semua' && project.category !== selectedCategory) return false
      if (onlyBeforeAfter && !project.beforeAfter) return false
      if (q) {
        const haystack =
          `${project.title} ${project.subtitle} ${project.location} ${project.category} ${project.scope}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'luas-terbesar') return b.buildingAreaSqm - a.buildingAreaSqm
      if (sortBy === 'nilai-tertinggi') return b.budgetNumericMid - a.budgetNumericMid
      return b.year - a.year || Number(a.indexNumber) - Number(b.indexNumber)
    })
  }, [selectedCategory, onlyBeforeAfter, searchQuery, sortBy])

  const resetFilters = () => {
    setSelectedCategory('Semua')
    setOnlyBeforeAfter(false)
    setSearchQuery('')
    setSortBy('terbaru')
  }

  return (
    <>
      <SeoHead
        title="Portofolio Proyek & Studi Kasus"
        description="Jelajahi 6 studi kasus arsitektur, renovasi interior dengan slider Before-After, villa Bali, dan ruang komersial karya Rupa Ruang Studio."
      />

      <section className="surface-plaster border-b border-[#DDD5C7] pt-12 pb-12 lg:pt-16 lg:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9E5338]">
            Arsip Karya · 2025 – 2026
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <h1 className="lg:col-span-7 font-serif text-4xl sm:text-6xl font-medium text-[#1C1A17] leading-[1.06]">
              Setiap ruang dimulai dari konteks lahan dan kebiasaan penghuninya.
            </h1>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#5C554C] leading-relaxed">
              Filter berdasarkan kategori ruang atau aktifkan penanda{' '}
              <strong className="font-semibold text-[#1C1A17]">Before–After</strong> untuk langsung
              mengeksplorasi proyek renovasi dengan perbandingan interaktif.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F6F3EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Interactive Filter Toolbar */}
          <div className="bg-[#FAF8F4] border border-[#DDD5C7] p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter kategori proyek">
              {PROJECT_CATEGORIES.map((category) => {
                const count =
                  category === 'Semua'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === category).length
                const active = selectedCategory === category
                return (
                  <button
                    key={category}
                    id={`filter-category-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 text-xs font-medium tracking-wide border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1C1A17] text-[#FAF8F4] border-[#1C1A17]'
                        : 'bg-[#F6F3EC] text-[#433E37] border-[#DDD5C7] hover:border-[#1C1A17]'
                    }`}
                  >
                    {category}{' '}
                    <span className={`font-mono ml-1 ${active ? 'text-[#D2896B]' : 'text-[#7B7367]'}`}>
                      ({count})
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-3 border-t border-[#EAE3D7] items-center">
              <div className="md:col-span-5 relative">
                <Search className="w-4 h-4 text-[#7B7367] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="projects-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nama proyek, kota (Jakarta, Bandung, Bali)..."
                  className="w-full pl-10 pr-9 py-2.5 bg-[#F6F3EC] border border-[#DDD5C7] text-sm text-[#1C1A17] placeholder:text-[#8E8577] focus:outline-none focus:border-[#9E5338]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Hapus pencarian"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#7B7367] hover:text-[#1C1A17] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="md:col-span-4">
                <button
                  id="projects-toggle-before-after"
                  type="button"
                  onClick={() => setOnlyBeforeAfter((prev) => !prev)}
                  aria-pressed={onlyBeforeAfter}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium border transition-colors cursor-pointer ${
                    onlyBeforeAfter
                      ? 'bg-[#9E5338] text-[#FAF8F4] border-[#9E5338]'
                      : 'bg-[#F6F3EC] text-[#433E37] border-[#DDD5C7] hover:border-[#9E5338]'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Hanya Proyek dengan Slider Before–After (4)</span>
                </button>
              </div>

              <div className="md:col-span-3 flex items-center gap-2">
                <label htmlFor="projects-sort-select" className="text-xs text-[#7B7367] shrink-0">
                  Urutkan:
                </label>
                <select
                  id="projects-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full px-3 py-2.5 bg-[#F6F3EC] border border-[#DDD5C7] text-xs font-medium text-[#1C1A17] focus:outline-none focus:border-[#9E5338] cursor-pointer"
                >
                  <option value="terbaru">Terbaru</option>
                  <option value="luas-terbesar">Luas Bangunan Terbesar</option>
                  <option value="nilai-tertinggi">Nilai Proyek Tertinggi</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-[#7B7367]">
            <span>
              Menampilkan {filteredProjects.length} dari {PROJECTS.length} studi kasus
            </span>
            {(selectedCategory !== 'Semua' || onlyBeforeAfter || searchQuery) && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-[#9E5338] hover:underline cursor-pointer"
              >
                Reset semua filter
              </button>
            )}
          </div>

          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="bg-[#FAF8F4] border border-[#DDD5C7] p-12 text-center space-y-4">
              <p className="font-serif text-3xl text-[#1C1A17]">
                Tidak ada proyek yang cocok dengan filter saat ini.
              </p>
              <p className="text-sm text-[#5C554C]">
                Coba ubah kata kunci pencarian atau tampilkan semua kategori proyek.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1C1A17] text-[#FAF8F4] text-xs font-medium uppercase tracking-wider hover:bg-[#9E5338] transition-colors cursor-pointer"
              >
                Tampilkan Semua Proyek
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
