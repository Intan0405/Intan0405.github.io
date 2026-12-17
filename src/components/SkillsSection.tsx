import { Code2, Cpu, Pencil } from 'lucide-react';
import type { ProfileInfo } from '../types/portfolio';

interface SkillsSectionProps {
  profile: ProfileInfo;
  isEditMode: boolean;
  onEditSkills: () => void;
}

export function SkillsSection({ profile, isEditMode, onEditSkills }: SkillsSectionProps) {
  return (
    <section id="keahlian" className="panel-card scroll-mt-20 p-6 sm:p-7">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono-meta text-[11px] font-semibold tracking-[0.09em] text-[#C45371] uppercase">
            Technical Capabilities
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#1E191B]">
            Bahasa Pemrograman & Framework
          </h2>
        </div>

        {isEditMode && (
          <button
            type="button"
            onClick={onEditSkills}
            className="inline-flex items-center gap-1.5 rounded-[11px] border border-dashed border-[#C45371] bg-[#FDF8F9] px-3.5 py-2 text-xs font-semibold text-[#C45371] transition hover:bg-[#FBECEF]"
          >
            <Pencil className="h-3.5 w-3.5" />
            Edit Keahlian
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Programming Languages Card */}
        <div className="rounded-[15px] border border-[#E8DDD5] bg-[#FAF6F2]/70 p-5">
          <div className="flex items-center gap-3 border-b border-[#EFE4DC] pb-3.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8C5CE] bg-[#FBECEF] text-[#C45371]">
              <Code2 className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-base font-bold text-[#1E191B]">
                Bahasa Pemrograman
              </h3>
              <p className="font-mono-meta text-[11px] text-[#8C7D82]">
                {profile.programmingLanguages.length} bahasa dikuasai
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {profile.programmingLanguages.map((lang) => (
              <span
                key={lang}
                className="rounded-full border border-[#E8DDD5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1E191B]"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>

        {/* Frameworks & Tools Card */}
        <div className="rounded-[15px] border border-[#E8DDD5] bg-[#FDF8F9] p-5">
          <div className="flex items-center gap-3 border-b border-[#EFE4DC] pb-3.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8DDD5] bg-white text-[#5C5054]">
              <Cpu className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-base font-bold text-[#1E191B]">
                Framework & Teknologi
              </h3>
              <p className="font-mono-meta text-[11px] text-[#8C7D82]">
                {profile.frameworks.length} framework & database
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {profile.frameworks.map((fw) => (
              <span
                key={fw}
                className="rounded-full border border-[#E8C5CE] bg-[#FBECEF] px-3.5 py-1.5 text-xs font-semibold text-[#9A3A55]"
              >
                {fw}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
