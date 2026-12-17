import { useState } from 'react';
import { Building2, Calendar, ChevronLeft, ChevronRight, ExternalLink, Layers, UserCheck, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialPhotoIdx?: number;
  onClose: () => void;
}

export function ProjectModal({ project, initialPhotoIdx = 0, onClose }: ProjectModalProps) {
  const [idx, setIdx] = useState(initialPhotoIdx);

  if (!project) return null;

  const photos = project.photos.length > 0 ? project.photos : ['/samples/project-1a.svg'];
  const currentIdx = Math.min(idx, photos.length - 1);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E191B]/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[24px] border border-[#E8DDD5] bg-[#FFFDFB] shadow-[0_28px_70px_-20px_rgba(30,25,27,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle rose-cream top accent bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#F3D5DE] via-[#C45371] to-[#E8C5CE]" />

        <div className="grid grid-cols-1 gap-6 p-6 sm:p-7 lg:grid-cols-12">
          {/* Left: 16:10 Gallery Stage + Caption + Thumbnails */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] border border-[#E8DDD5] bg-[#F7F1EB]">
              <img
                src={photos[currentIdx]}
                alt={`${project.title} - foto ${currentIdx + 1}`}
                className="h-full w-full object-contain bg-[#FAF6F2]"
              />

              {/* Counter pill */}
              <div className="font-mono-meta absolute right-3 bottom-3 rounded-full border border-[#E8C5CE] bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#1E191B] shadow-xs backdrop-blur-xs">
                {currentIdx + 1} / {photos.length}
              </div>

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setIdx((currentIdx - 1 + photos.length) % photos.length)}
                    aria-label="Foto sebelumnya"
                    className="absolute top-1/2 left-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8DDD5] bg-white/95 text-[#1E191B] shadow-sm transition hover:border-[#C45371] hover:text-[#C45371]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIdx((currentIdx + 1) % photos.length)}
                    aria-label="Foto berikutnya"
                    className="absolute top-1/2 right-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8DDD5] bg-white/95 text-[#1E191B] shadow-sm transition hover:border-[#C45371] hover:text-[#C45371]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 px-0.5">
              <p className="truncate text-xs font-medium text-[#5C5054]">
                Dokumentasi #{currentIdx + 1} — {project.title}
              </p>
              <span className="font-mono-meta shrink-0 text-[11px] text-[#8C7D82]">
                {photos.length} Lampiran
              </span>
            </div>

            {photos.length > 1 && (
              <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                {photos.map((src, i) => (
                  <button
                    key={`${src}-${i}`}
                    type="button"
                    onClick={() => setIdx(i)}
                    className={`h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 bg-[#FAF6F2] transition ${
                      i === currentIdx
                        ? 'border-[#C45371] ring-2 ring-[#FBECEF]'
                        : 'border-[#E8DDD5] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={src} alt={`Thumbnail ${i + 1}`} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Structured Cream/Rose Project Summary */}
          <div className="flex flex-col lg:col-span-5">
            <div className="flex items-start justify-between gap-3">
              <span className="font-mono-meta inline-flex items-center rounded-full border border-[#E8C5CE] bg-[#FBECEF] px-3 py-1 text-[10px] font-semibold tracking-[0.09em] text-[#AE425F] uppercase">
                Preview Proyek
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-[#E8DDD5] bg-white p-1.5 text-[#5C5054] transition hover:border-[#C45371] hover:text-[#C45371]"
                aria-label="Tutup modal proyek"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h2 className="font-display mt-3 text-2xl font-bold leading-snug tracking-tight text-[#1E191B]">
              {project.title}
            </h2>

            {/* Structured Info Boxes: Peran, Periode, Klien, Kategori */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div className="rounded-[14px] border border-[#EFE4DC] bg-[#FAF6F2] p-3.5">
                <p className="font-mono-meta flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[#8C7D82] uppercase">
                  <UserCheck className="h-3 w-3 text-[#C45371]" />
                  Peran
                </p>
                <p className="mt-1 text-sm font-bold text-[#1E191B]">
                  {project.role || 'Developer'}
                </p>
              </div>

              <div className="rounded-[14px] border border-[#EFE4DC] bg-[#FAF6F2] p-3.5">
                <p className="font-mono-meta flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[#8C7D82] uppercase">
                  <Calendar className="h-3 w-3 text-[#C45371]" />
                  Periode Pembuatan
                </p>
                <p className="mt-1 text-sm font-bold text-[#1E191B]">{project.period}</p>
              </div>

              <div className="rounded-[14px] border border-[#EFE4DC] bg-[#FAF6F2] p-3.5">
                <p className="font-mono-meta flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[#8C7D82] uppercase">
                  <Building2 className="h-3 w-3 text-[#C45371]" />
                  Klien / Instansi
                </p>
                <p className="mt-1 text-sm font-bold text-[#1E191B]">
                  {project.client || 'Proyek Mandiri'}
                </p>
              </div>

              <div className="rounded-[14px] border border-[#EFE4DC] bg-[#FAF6F2] p-3.5">
                <p className="font-mono-meta flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[#8C7D82] uppercase">
                  <Layers className="h-3 w-3 text-[#C45371]" />
                  Kategori
                </p>
                <p className="mt-1 text-sm font-bold text-[#1E191B]">{project.category}</p>
              </div>
            </div>

            {/* Description Panel */}
            <div className="mt-3 flex-1 rounded-[16px] border border-[#EFE4DC] bg-[#FDF8F9]/85 p-4">
              <p className="font-mono-meta text-[10px] font-semibold tracking-wider text-[#C45371] uppercase">
                Deskripsi Proyek
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#4E4246]">{project.description}</p>
            </div>

            {/* Tech Stack */}
            {project.techStack.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#E8C5CE] bg-white px-3 py-1 text-xs font-semibold text-[#8A344D]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {/* Optional Custom Links (only displayed if user adds any) */}
            {project.links && project.links.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2 border-t border-[#F1E8E1] pt-4">
                {project.links.map((link, i) => (
                  <a
                    key={`${link.url}-${i}`}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-rose-primary inline-flex items-center gap-1.5 rounded-[11px] px-3.5 py-2 text-xs font-semibold"
                  >
                    {link.label}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
