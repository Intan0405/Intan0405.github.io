import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Images,
  Pencil,
  Trash2,
} from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  isEditMode: boolean;
  onOpenDetail: (project: ProjectItem, initialPhotoIdx: number) => void;
  onEditProject: (project: ProjectItem) => void;
  onDeleteProject: (projectId: string) => void;
}

export function ProjectCard({
  project,
  isEditMode,
  onOpenDetail,
  onEditProject,
  onDeleteProject,
}: ProjectCardProps) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const photos = project.photos.length > 0 ? project.photos : ['/samples/project-1a.svg'];
  const safeIdx = Math.min(photoIdx, photos.length - 1);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoIdx((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoIdx((prev) => (prev + 1) % photos.length);
  };

  return (
    <article className="project-card-exec flex h-full flex-col">
      {/* Media Area (16:10) */}
      <div
        onClick={() => onOpenDetail(project, safeIdx)}
        className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-[#EFE4DC] bg-[#F6EFE9]"
      >
        <img
          src={photos[safeIdx]}
          alt={`${project.title} - foto ${safeIdx + 1}`}
          className="project-card-img h-full w-full object-cover"
        />

        {/* Subtle bottom fade */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#1E191B]/18 to-transparent" />

        {/* Photo count badge bottom-right */}
        <div className="font-mono-meta absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border border-white/70 bg-white/92 px-2.5 py-1 text-[10px] font-semibold text-[#1E191B] shadow-xs backdrop-blur-sm">
          <Images className="h-3 w-3 text-[#C45371]" />
          {photos.length} Foto
        </div>

        {/* Prev/Next Controls when multiple photos */}
        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Foto sebelumnya"
              className="absolute top-1/2 left-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8DDD5] bg-white/92 text-[#1E191B] opacity-90 shadow-sm transition hover:border-[#C45371] hover:text-[#C45371] sm:opacity-0 sm:group-hover:opacity-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Foto berikutnya"
              className="absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8DDD5] bg-white/92 text-[#1E191B] opacity-90 shadow-sm transition hover:border-[#C45371] hover:text-[#C45371] sm:opacity-0 sm:group-hover:opacity-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <div className="absolute bottom-2.5 left-3 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 backdrop-blur-sm">
              {photos.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Pilih foto ${idx + 1}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setPhotoIdx(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === safeIdx ? 'w-3.5 bg-[#C45371]' : 'w-1.5 bg-[#D5C7C0] hover:bg-[#AE425F]'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-[#E8C5CE] bg-[#FBECEF] px-2.5 py-0.5 text-[11px] font-semibold text-[#AE425F]">
            {project.category}
          </span>
          <span className="font-mono-meta inline-flex items-center gap-1 text-[11px] text-[#8C7D82]">
            <Calendar className="h-3 w-3 text-[#C45371]" />
            {project.period}
          </span>
        </div>

        <h3
          onClick={() => onOpenDetail(project, safeIdx)}
          className="font-display mt-3 cursor-pointer text-[1.06rem] font-bold leading-snug tracking-tight text-[#1E191B] transition hover:text-[#C45371]"
        >
          {project.title}
        </h3>

        <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-[#5C5054]">
          {project.description}
        </p>

        {/* Footer Row */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-2 border-t border-[#F2E9E1] pt-3.5">
            <button
              type="button"
              onClick={() => onOpenDetail(project, safeIdx)}
              className="group/btn inline-flex items-center gap-1.5 text-xs font-semibold text-[#C45371] transition hover:text-[#AE425F]"
            >
              Buka Preview Proyek
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
            </button>

            {isEditMode && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onEditProject(project)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E8C5CE] bg-[#FDF8F9] px-2 py-1 text-[11px] font-semibold text-[#C45371] transition hover:bg-[#FBECEF]"
                >
                  <Pencil className="h-3 w-3" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteProject(project.id)}
                  className="inline-flex items-center justify-center rounded-lg border border-[#EAD4D8] bg-white p-1 text-[#A04356] transition hover:bg-[#FDF0F2]"
                  title="Hapus proyek"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
