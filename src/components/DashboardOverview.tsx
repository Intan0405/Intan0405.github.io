import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ExternalLink,
  FolderGit2,
  Images,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Pencil,
  UserCheck,
} from 'lucide-react';
import type { LocationInfo, ProfileInfo, ProjectItem } from '../types/portfolio';
import { PadangMapCard } from './PadangMapCard';

interface DashboardOverviewProps {
  profile: ProfileInfo;
  location: LocationInfo;
  projects: ProjectItem[];
  isEditMode: boolean;
  onOpenProfile: () => void;
  onOpenEditProfile: () => void;
  onEditLocation: () => void;
}

export function DashboardOverview({
  profile,
  location,
  projects,
  isEditMode,
  onOpenProfile,
  onOpenEditProfile,
  onEditLocation,
}: DashboardOverviewProps) {
  const [padangTime, setPadangTime] = useState<string>('WIB (UTC+7)');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('id-ID', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setPadangTime(`${formatted} WIB`);
      } catch {
        setPadangTime('WIB (UTC+7)');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const totalTechCount = profile.programmingLanguages.length + profile.frameworks.length;
  const totalPhotos = projects.reduce((acc, item) => acc + item.photos.length, 0);
  const combinedSkills = [...profile.programmingLanguages, ...profile.frameworks].slice(0, 8);
  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Kontak Portofolio — ${profile.name}`
  )}`;

  return (
    <section id="overview" className="scroll-mt-20 space-y-5">
      {/* 1. 4-Column Executive KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <a href="#proyek" className="kpi-card p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono-meta text-[11px] font-semibold tracking-wider text-[#8C7D82] uppercase">
                Total Proyek
              </p>
              <p className="font-display mt-2 text-3xl font-bold tracking-tight text-[#1E191B]">
                {projects.length}
              </p>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#E8C5CE] bg-[#FBECEF] text-[#C45371]">
              <FolderGit2 className="h-4 w-4" />
            </span>
          </div>
          <p className="font-mono-meta mt-2.5 text-[11px] text-[#5C5054]">
            Proyek terkurasi & aktif
          </p>
        </a>

        <a href="#proyek" className="kpi-card p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono-meta text-[11px] font-semibold tracking-wider text-[#8C7D82] uppercase">
                Bukti Foto Proyek
              </p>
              <p className="font-display mt-2 text-3xl font-bold tracking-tight text-[#1E191B]">
                {totalPhotos}
              </p>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#E8DDD5] bg-[#FAF6F2] text-[#5C5054]">
              <Images className="h-4 w-4" />
            </span>
          </div>
          <p className="font-mono-meta mt-2.5 text-[11px] text-[#5C5054]">
            Galeri antarmuka & sistem
          </p>
        </a>

        <a href="#keahlian" className="kpi-card p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono-meta text-[11px] font-semibold tracking-wider text-[#8C7D82] uppercase">
                Stack & Teknologi
              </p>
              <p className="font-display mt-2 text-3xl font-bold tracking-tight text-[#1E191B]">
                {totalTechCount}
              </p>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#E8C5CE] bg-[#FBECEF] text-[#C45371]">
              <Layers className="h-4 w-4" />
            </span>
          </div>
          <p className="font-mono-meta mt-2.5 text-[11px] text-[#5C5054]">
            {profile.programmingLanguages.length} bahasa • {profile.frameworks.length} framework
          </p>
        </a>

        <a href="#lokasi" className="kpi-card p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono-meta text-[11px] font-semibold tracking-wider text-[#8C7D82] uppercase">
                Operasional Base
              </p>
              <p className="font-display mt-2 text-2xl font-bold tracking-tight text-[#1E191B] sm:text-[1.7rem]">
                {location.city}
              </p>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#E8DDD5] bg-[#FAF6F2] text-[#C45371]">
              <MapPin className="h-4 w-4" />
            </span>
          </div>
          <p className="font-mono-meta mt-2.5 text-[11px] text-[#5C5054]">
            {location.province} • {padangTime}
          </p>
        </a>
      </div>

      {/* 2. Overview Split Grid (1.15fr Executive Profile + 1fr Geospatial Map) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.15fr_1fr]">
        {/* Left: Executive Profile Card */}
        <div className="panel-card flex flex-col justify-between p-6 sm:p-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-meta text-[11px] font-semibold tracking-[0.09em] text-[#C45371] uppercase">
                Executive Profile
              </span>
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-[#E8C5CE] bg-[#FBECEF] px-3 py-1 text-[11px] font-semibold text-[#AE425F]">
                  {location.country}
                </span>
                {isEditMode && (
                  <button
                    type="button"
                    onClick={onOpenEditProfile}
                    className="inline-flex items-center gap-1 rounded-full border border-dashed border-[#C45371] bg-[#FDF8F9] px-2.5 py-1 text-[11px] font-semibold text-[#C45371] transition hover:bg-[#FBECEF]"
                  >
                    <Pencil className="h-3 w-3" />
                    Edit Profil
                  </button>
                )}
              </div>
            </div>

            <h1 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#1E191B] sm:text-[1.95rem] sm:leading-[1.18]">
              Halo, saya <span className="text-rose-gradient">{profile.name}</span>
            </h1>

            <p className="mt-2 text-[15px] font-semibold text-[#C45371]">{profile.headline}</p>

            <p className="mt-3 text-sm leading-relaxed text-[#5C5054]">{profile.bio}</p>

            {/* 3-Column Highlight Boxes */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <div className="rounded-[11px] border border-[#EFE4DC] bg-[#FAF6F2] p-3">
                <p className="text-[11px] font-medium text-[#8C7D82]">Pendidikan</p>
                <p className="mt-1 line-clamp-2 text-xs font-bold text-[#1E191B]">
                  {profile.education}
                </p>
              </div>
              <div className="rounded-[11px] border border-[#EFE4DC] bg-[#FAF6F2] p-3">
                <p className="text-[11px] font-medium text-[#8C7D82]">Ketersediaan</p>
                <p className="mt-1 text-xs font-bold text-[#2F5D3A]">{profile.availabilityText}</p>
              </div>
              <div className="rounded-[11px] border border-[#EFE4DC] bg-[#FAF6F2] p-3">
                <p className="text-[11px] font-medium text-[#8C7D82]">Bidang Fokus</p>
                <p className="mt-1 line-clamp-2 text-xs font-bold text-[#1E191B]">{profile.role}</p>
              </div>
            </div>

            {/* Skill Chips Strip */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {combinedSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-[#E8C5CE] bg-[#FDF8F9] px-3 py-1 text-xs font-medium text-[#8A344D]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Row */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#F1E8E1] pt-5">
            <a
              href="#proyek"
              className="btn-rose-primary inline-flex items-center gap-1.5 rounded-[11px] px-4 py-2 text-xs font-semibold sm:text-sm"
            >
              Lihat Bukti Proyek
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={mailtoHref}
              className="inline-flex items-center gap-1.5 rounded-[11px] border border-[#E8C5CE] bg-[#FBECEF] px-3.5 py-2 text-xs font-semibold text-[#AE425F] transition hover:bg-[#F7DCE4] sm:text-sm"
            >
              <Mail className="h-3.5 w-3.5" />
              Hubungi
            </a>

            <button
              type="button"
              onClick={onOpenProfile}
              className="inline-flex items-center gap-1.5 rounded-[11px] border border-[#E8DDD5] bg-white px-3.5 py-2 text-xs font-semibold text-[#1E191B] transition hover:border-[#C45371] hover:text-[#C45371] sm:text-sm"
            >
              <UserCheck className="h-3.5 w-3.5" />
              Kartu Profil
            </button>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[11px] border border-[#E8DDD5] bg-white px-3.5 py-2 text-xs font-semibold text-[#5C5054] transition hover:border-[#C45371] hover:text-[#1E191B] sm:text-sm"
            >
              <Linkedin className="h-3.5 w-3.5 text-[#C45371]" />
              LinkedIn
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Right: Geospatial Location Map Card */}
        <PadangMapCard
          location={location}
          ownerName={profile.name}
          isEditMode={isEditMode}
          onEditLocation={onEditLocation}
        />
      </div>
    </section>
  );
}
