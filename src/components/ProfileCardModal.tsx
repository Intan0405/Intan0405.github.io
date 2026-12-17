import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Pencil,
  Phone,
  X,
} from 'lucide-react';
import type { ProfileInfo } from '../types/portfolio';

interface ProfileCardModalProps {
  profile: ProfileInfo;
  isOpen: boolean;
  isEditMode: boolean;
  onClose: () => void;
  onEditProfile: () => void;
}

export function ProfileCardModal({
  profile,
  isOpen,
  isEditMode,
  onClose,
  onEditProfile,
}: ProfileCardModalProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // clipboard blocked
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Kartu Profil Kandidat"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E191B]/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E8DDD5] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Banner */}
        <div className="flex items-center justify-between border-b border-[#EFE4DC] bg-[#F9F4EF] px-6 py-4">
          <span className="text-xs font-semibold tracking-wider text-[#8C7D82] uppercase">
            Kartu Profil Kandidat
          </span>
          <div className="flex items-center gap-2">
            {isEditMode && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEditProfile();
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-[#E8C5CE] bg-white px-3 py-1.5 text-xs font-semibold text-[#C45371] transition hover:bg-[#FBECEF]"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit Profil
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#E8DDD5] bg-white p-1.5 text-[#5C5054] transition hover:border-[#C45371] hover:text-[#C45371]"
              aria-label="Tutup kartu profil"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          {/* Header Identity */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <img
              src={profile.photo}
              alt={profile.name}
              className="h-24 w-24 shrink-0 rounded-3xl border-2 border-[#E8C5CE] bg-[#F5ECE6] object-cover shadow-xs"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                    profile.isAvailable
                      ? 'border-[#D9E6DC] bg-[#F3F8F4] text-[#2F5D3A]'
                      : 'border-[#E8DDD5] bg-[#F5EFEA] text-[#5C5054]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      profile.isAvailable ? 'bg-[#3C8D50]' : 'bg-[#9E8F94]'
                    }`}
                  />
                  {profile.availabilityText}
                </span>
              </div>

              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1E191B]">
                {profile.name}
              </h2>
              <p className="text-sm font-medium text-[#C45371]">{profile.role}</p>
            </div>
          </div>

          {/* Education & Contact Info Grid */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {/* Pendidikan */}
            <div className="rounded-2xl border border-[#EFE4DC] bg-[#FAF6F2] p-4 sm:col-span-2">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-[#C45371] border border-[#E8C5CE]">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#8C7D82] uppercase">
                    Pendidikan
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#1E191B]">
                    {profile.education}
                  </p>
                  {profile.educationPeriod && (
                    <p className="font-mono-meta mt-0.5 text-xs text-[#5C5054]">
                      {profile.educationPeriod}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="rounded-2xl border border-[#EFE4DC] bg-white p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C45371]" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-wider text-[#8C7D82] uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-0.5 block break-all text-sm font-medium text-[#1E191B] hover:text-[#C45371]"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 rounded-lg border border-[#E8DDD5] p-1.5 text-[#5C5054] transition hover:border-[#C45371] hover:text-[#C45371]"
                  title="Salin email"
                >
                  {copiedEmail ? <Check className="h-3.5 w-3.5 text-[#2F5D3A]" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>

            {/* No Telp */}
            <div className="rounded-2xl border border-[#EFE4DC] bg-white p-4">
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C45371]" />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-[#8C7D82] uppercase">
                    No. Telepon
                  </p>
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                    className="mt-0.5 block text-sm font-medium text-[#1E191B] hover:text-[#C45371]"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Alamat */}
            <div className="rounded-2xl border border-[#EFE4DC] bg-white p-4 sm:col-span-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C45371]" />
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#8C7D82] uppercase">
                    Alamat
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#1E191B]">
                    {profile.address}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Tech Stack inside Profile Card */}
          <div className="mt-6 space-y-4 rounded-2xl border border-[#EFE4DC] bg-[#FDF8F9] p-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#8C7D82] uppercase">
                Bahasa Pemrograman
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {profile.programmingLanguages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-lg border border-[#E8DDD5] bg-white px-2.5 py-1 text-xs font-medium text-[#1E191B]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-[#EFE4DC] pt-3.5">
              <p className="text-xs font-semibold tracking-wider text-[#8C7D82] uppercase">
                Framework & Tools
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {profile.frameworks.map((fw) => (
                  <span
                    key={fw}
                    className="rounded-lg border border-[#E8C5CE] bg-[#FBECEF] px-2.5 py-1 text-xs font-medium text-[#9A3A55]"
                  >
                    {fw}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Actions: LinkedIn */}
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#F1E8E1] pt-5">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#C45371] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#AE425F]"
            >
              <Linkedin className="h-4 w-4" />
              Kunjungi LinkedIn
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
