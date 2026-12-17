import { Pencil, User, Check, MapPin, Mail } from 'lucide-react';
import type { ProfileInfo } from '../types/portfolio';

interface HeaderProps {
  profile: ProfileInfo;
  isLocalhost: boolean;
  isEditMode: boolean;
  onToggleEditMode: () => void;
  onOpenProfile: () => void;
  onEditStatusQuick: () => void;
}

export function Header({
  profile,
  isLocalhost,
  isEditMode,
  onToggleEditMode,
  onOpenProfile,
  onEditStatusQuick,
}: HeaderProps) {
  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Kontak Portofolio — ${profile.name}`
  )}`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8DDD5] bg-[#FDFCFB]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Profile Trigger + Name + Availability Status */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenProfile}
            className="group flex min-w-0 items-center gap-2.5 rounded-full border border-transparent py-1 pl-1 pr-3 text-left transition hover:border-[#E8C5CE] hover:bg-[#FBECEF]/60"
            title="Klik untuk membuka Kartu Profil"
          >
            <img
              src={profile.photo}
              alt={profile.name}
              className="h-9 w-9 shrink-0 rounded-full border border-[#E8C5CE] bg-[#F5ECE6] object-cover"
            />
            <div className="min-w-0">
              <p className="font-display truncate text-sm font-bold tracking-tight text-[#1E191B] group-hover:text-[#AE425F]">
                {profile.name}
              </p>
              <p className="font-mono-meta hidden items-center gap-1 text-[10px] text-[#8C7D82] sm:flex">
                <MapPin className="h-3 w-3 text-[#C45371]" />
                PADANG, ID
              </p>
            </div>
          </button>

          {/* Availability Badge ("Siap untuk Magang" - editable on localhost) */}
          <div className="flex items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${
                profile.isAvailable
                  ? 'border-[#D9E6DC] bg-[#F3F8F4] text-[#2F5D3A]'
                  : 'border-[#E8DDD5] bg-[#F5EFEA] text-[#5C5054]'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  profile.isAvailable ? 'animate-pulse bg-[#3C8D50]' : 'bg-[#9E8F94]'
                }`}
              />
              <span>{profile.availabilityText}</span>
            </span>

            {isLocalhost && isEditMode && (
              <button
                type="button"
                onClick={onEditStatusQuick}
                className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#E8C5CE] bg-[#FBECEF] text-[#C45371] transition hover:bg-[#C45371] hover:text-white"
                title="Edit nama & status magang"
              >
                <Pencil className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>

        {/* Center/Right: Preserved Top Menu + Profil + Hubungi (direct email) + Localhost Edit */}
        <nav className="flex flex-wrap items-center gap-1 sm:gap-1.5" aria-label="Menu utama">
          <a
            href="#overview"
            className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#5C5054] transition hover:bg-[#F5ECE6] hover:text-[#1E191B] sm:text-sm"
          >
            Overview
          </a>
          <a
            href="#proyek"
            className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#5C5054] transition hover:bg-[#F5ECE6] hover:text-[#1E191B] sm:text-sm"
          >
            Proyek
          </a>
          <a
            href="#lokasi"
            className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#5C5054] transition hover:bg-[#F5ECE6] hover:text-[#1E191B] sm:text-sm"
          >
            Peta Lokasi
          </a>
          <a
            href="#keahlian"
            className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#5C5054] transition hover:bg-[#F5ECE6] hover:text-[#1E191B] sm:text-sm"
          >
            Keahlian
          </a>

          <button
            type="button"
            onClick={onOpenProfile}
            className="ml-1 inline-flex items-center gap-1.5 rounded-xl border border-[#E8C5CE] bg-[#FBECEF] px-3 py-1.5 text-xs font-semibold text-[#AE425F] transition hover:border-[#C45371] hover:bg-[#F7DCE4] sm:text-sm"
          >
            <User className="h-3.5 w-3.5" />
            Profil
          </button>

          <a
            href={mailtoHref}
            className="btn-rose-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold sm:text-sm"
            title={`Kirim email langsung ke ${profile.email}`}
          >
            <Mail className="h-3.5 w-3.5" />
            Hubungi
          </a>

          {isLocalhost && (
            <button
              type="button"
              onClick={onToggleEditMode}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
                isEditMode
                  ? 'border-[#1E191B] bg-[#1E191B] text-white'
                  : 'border-[#E8DDD5] bg-white text-[#1E191B] hover:border-[#C45371] hover:text-[#C45371]'
              }`}
              title="Mode Edit hanya aktif di localhost"
            >
              {isEditMode ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Selesai Edit
                </>
              ) : (
                <>
                  <Pencil className="h-3.5 w-3.5" />
                  Edit (Localhost)
                </>
              )}
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
