import { ExternalLink, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import type { ProfileInfo } from '../types/portfolio';

interface FooterProps {
  profile: ProfileInfo;
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-[#E8DDD5] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-base font-bold text-[#1E191B]">{profile.name}</p>
            <p className="mt-1 text-sm text-[#5C5054]">{profile.role}</p>
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#E8C5CE] bg-[#FBECEF] px-3 py-1 text-xs font-medium text-[#AE425F]">
              {profile.availabilityText}
            </span>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 md:col-span-7">
            {/* Alamat */}
            <div className="flex min-w-0 items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C45371]" />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-wider text-[#8C7D82] uppercase">
                  Alamat
                </p>
                <p className="mt-0.5 break-words text-sm text-[#1E191B]">{profile.address}</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex min-w-0 items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C45371]" />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-wider text-[#8C7D82] uppercase">
                  Email
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-0.5 block break-all text-sm text-[#1E191B] hover:text-[#C45371]"
                >
                  {profile.email}
                </a>
              </div>
            </div>

            {/* No Telp */}
            <div className="flex min-w-0 items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C45371]" />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-wider text-[#8C7D82] uppercase">
                  No. Telepon
                </p>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="mt-0.5 block text-sm text-[#1E191B] hover:text-[#C45371]"
                >
                  {profile.phone}
                </a>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="flex min-w-0 items-start gap-2.5">
              <Linkedin className="mt-0.5 h-4 w-4 shrink-0 text-[#C45371]" />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-wider text-[#8C7D82] uppercase">
                  LinkedIn
                </p>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex items-center gap-1 text-sm font-medium text-[#AE425F] hover:underline"
                >
                  Lihat Profil LinkedIn
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#F1E8E1] pt-6 text-xs text-[#8C7D82]">
          <p>&copy; {new Date().getFullYear()} {profile.name}. Portofolio IT.</p>
          <p>Padang, Sumatera Barat</p>
        </div>
      </div>
    </footer>
  );
}
