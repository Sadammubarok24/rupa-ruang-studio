import { ArrowUpRight, SlidersHorizontal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PROJECTS, type ProjectCaseStudy } from '../data/projects'

interface ProjectCardProps {
  project: ProjectCaseStudy
}

const TOTAL_PROJECTS_LABEL = String(PROJECTS.length).padStart(2, '0')

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col bg-[#FAF8F4] border border-[#DDD5C7] transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(28,26,23,0.28)]">
      <Link
        id={`project-card-${project.slug}`}
        to={`/proyek/${project.slug}`}
        className="flex flex-col flex-1 focus:outline-none"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-[#EDE7DC]">
          <img
            src={project.coverImage}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 bg-[#FAF8F4]/92 backdrop-blur-sm text-[11px] font-mono uppercase tracking-[0.14em] text-[#1C1A17]">
              {project.category}
            </span>
            {project.beforeAfter && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#9E5338] text-[#FAF8F4] text-[11px] font-mono uppercase tracking-[0.12em]">
                <SlidersHorizontal className="w-3 h-3" />
                Before–After
              </span>
            )}
          </div>
          <span className="absolute bottom-3 right-3 px-2.5 py-1 bg-[#1C1A17]/80 text-[#FAF8F4] text-[11px] font-mono">
            {project.indexNumber} / {TOTAL_PROJECTS_LABEL}
          </span>
        </div>

        <div className="p-6 flex flex-col flex-1 justify-between gap-5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs text-[#7B7367] font-mono">
              <span>{project.location}</span>
              <span>{project.year}</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-[26px] font-medium text-[#1C1A17] leading-snug group-hover:text-[#9E5338] transition-colors flex items-start justify-between gap-3">
              <span>{project.title}</span>
              <ArrowUpRight className="w-5 h-5 shrink-0 mt-1 text-[#7B7367] group-hover:text-[#9E5338] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </h3>
            <p className="text-sm text-[#5C554C] leading-relaxed line-clamp-2">
              {project.subtitle}
            </p>
          </div>

          <div className="pt-4 border-t border-[#EAE3D7] grid grid-cols-3 gap-2 text-xs">
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#7B7367]">Luas</span>
              <span className="font-mono font-medium text-[#1C1A17]">{project.buildingAreaSqm} m²</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#7B7367]">Durasi</span>
              <span className="font-mono font-medium text-[#1C1A17]">{project.durationMonths} Bln</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#7B7367]">Estimasi</span>
              <span className="font-mono font-medium text-[#1C1A17] truncate block">
                {project.budgetRangeLabel.split('–')[0].trim()}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  )
}
