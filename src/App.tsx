import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, FolderPlus, Linkedin, Mail, Search, UserCheck } from 'lucide-react';
import initialData from './data/portfolio.json';
import type { LocationInfo, PortfolioData, ProfileInfo, ProjectItem } from './types/portfolio';
import {
  checkLocalDevApi,
  isLocalhostEnvironment,
  loadInitialPortfolio,
  savePortfolioData,
} from './utils/storage';
import { Header } from './components/Header';
import { DashboardOverview } from './components/DashboardOverview';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { SkillsSection } from './components/SkillsSection';
import { ProfileCardModal } from './components/ProfileCardModal';
import { Footer } from './components/Footer';
import {
  LocationEditorModal,
  ProfileEditorModal,
  ProjectEditorModal,
} from './components/LocalEditorModals';

export function App() {
  const isLocalhost = isLocalhostEnvironment();
  const [data, setData] = useState<PortfolioData>(() =>
    loadInitialPortfolio(initialData as PortfolioData)
  );
  const [isEditMode, setIsEditMode] = useState(false);
  const [hasLocalDevApi, setHasLocalDevApi] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modals state
  const [profileOpen, setProfileOpen] = useState(false);
  const [detailProject, setDetailProject] = useState<{
    project: ProjectItem;
    photoIdx: number;
  } | null>(null);

  // Localhost-only editor modals
  const [editingProfile, setEditingProfile] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectItem | 'new' | null>(null);
  const [editingLocation, setEditingLocation] = useState(false);

  // Project filter
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (isLocalhost) {
      checkLocalDevApi().then(setHasLocalDevApi);
    }
  }, [isLocalhost]);

  useEffect(() => {
    document.title = `${data.profile.name} — Portofolio IT`;
  }, [data.profile.name]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => setToastMessage(null), 3200);
  };

  const persistUpdate = async (next: PortfolioData, label: string) => {
    setData(next);
    const result = await savePortfolioData(next);
    if (result.savedTo === 'file') {
      showToast(`${label} tersimpan ke src/data/portfolio.json (siap build publik).`);
    } else {
      showToast(`${label} tersimpan di draft lokal browser.`);
    }
  };

  const handleSaveProfile = async (updatedProfile: ProfileInfo) => {
    setEditingProfile(false);
    await persistUpdate({ ...data, profile: updatedProfile }, 'Profil');
  };

  const handleSaveLocation = async (updatedLocation: LocationInfo) => {
    setEditingLocation(false);
    await persistUpdate({ ...data, location: updatedLocation }, 'Lokasi peta');
  };

  const handleSaveProject = async (item: ProjectItem) => {
    const exists = data.projects.some((p) => p.id === item.id);
    const nextProjects = exists
      ? data.projects.map((p) => (p.id === item.id ? item : p))
      : [item, ...data.projects];

    setEditingProject(null);
    await persistUpdate({ ...data, projects: nextProjects }, exists ? 'Proyek diperbarui' : 'Proyek ditambahkan');
  };

  const handleDeleteProject = async (projectId: string) => {
    if (!window.confirm('Hapus proyek ini dari portofolio?')) return;
    const nextProjects = data.projects.filter((p) => p.id !== projectId);
    await persistUpdate({ ...data, projects: nextProjects }, 'Proyek dihapus');
  };

  const categories = useMemo(() => {
    const unique = Array.from(new Set(data.projects.map((p) => p.category).filter(Boolean)));
    return ['Semua', ...unique];
  }, [data.projects]);

  const filteredProjects = useMemo(() => {
    return data.projects.filter((project) => {
      const matchesCategory = activeCategory === 'Semua' || project.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [data.projects, activeCategory, searchQuery]);

  const mailtoHref = `mailto:${data.profile.email}?subject=${encodeURIComponent(
    `Kontak Portofolio — ${data.profile.name}`
  )}`;

  return (
    <div className="relative min-h-screen overflow-x-clip text-[#1E191B]">
      {/* Ambient Cream + Soft Pink Grid Backdrop */}
      <div className="bg-ambient" aria-hidden="true" />
      <div className="bg-grid" aria-hidden="true" />

      {/* Localhost Studio Banner (never rendered on public deploy) */}
      {isLocalhost && isEditMode && (
        <div className="border-b border-[#E8C5CE] bg-[#FBECEF] px-4 py-2 text-center text-xs font-medium text-[#8B2E49]">
          Mode Edit Localhost aktif — perubahan{' '}
          {hasLocalDevApi
            ? 'otomatis ditulis ke file proyek (src/data/portfolio.json & public/uploads) untuk build publik.'
            : 'disimpan di browser lokal. Jalankan "npm run dev" agar tersimpan langsung ke file proyek.'}
        </div>
      )}

      <Header
        profile={data.profile}
        isLocalhost={isLocalhost}
        isEditMode={isEditMode}
        onToggleEditMode={() => setIsEditMode((v) => !v)}
        onOpenProfile={() => setProfileOpen(true)}
        onEditStatusQuick={() => setEditingProfile(true)}
      />

      <main className="mx-auto max-w-7xl space-y-7 px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
        {/* 1. Executive KPI Row + Split Overview (Profile + Padang Map) */}
        <DashboardOverview
          profile={data.profile}
          location={data.location}
          projects={data.projects}
          isEditMode={isLocalhost && isEditMode}
          onOpenProfile={() => setProfileOpen(true)}
          onOpenEditProfile={() => setEditingProfile(true)}
          onEditLocation={() => setEditingLocation(true)}
        />

        {/* 2. Projects Showcase Panel */}
        <section id="proyek" className="panel-card scroll-mt-20 p-6 sm:p-7">
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-meta text-[11px] font-semibold tracking-[0.09em] text-[#C45371] uppercase">
                Project Deliverables &amp; Proof
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#1E191B]">
                Galeri &amp; Bukti Proyek
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono-meta text-xs text-[#8C7D82]">
                Menampilkan {filteredProjects.length} dari {data.projects.length} proyek
              </span>

              {isLocalhost && isEditMode && (
                <button
                  type="button"
                  onClick={() => setEditingProject('new')}
                  className="btn-rose-primary inline-flex items-center gap-1.5 rounded-[11px] px-4 py-2 text-xs font-semibold"
                >
                  <FolderPlus className="h-3.5 w-3.5" />
                  Tambah Proyek
                </button>
              )}
            </div>
          </div>

          {/* Filter Toolbar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#F1E8E1] pb-5">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    activeCategory === cat
                      ? 'border-[#C45371] bg-[#C45371] text-white shadow-xs'
                      : 'border-[#E8DDD5] bg-white text-[#5C5054] hover:border-[#E8C5CE] hover:text-[#1E191B]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#8C7D82]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari proyek, tech stack..."
                className="w-56 rounded-[11px] border border-[#E8DDD5] bg-[#FAF6F2]/70 py-2 pr-3 pl-8 text-xs text-[#1E191B] placeholder-[#9B8C91] focus:border-[#C45371] focus:bg-white focus:outline-none sm:w-64"
              />
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="rounded-[15px] border border-dashed border-[#DFD2CA] bg-[#FAF6F2]/60 p-12 text-center">
              <p className="text-sm font-medium text-[#5C5054]">
                Tidak ada proyek yang sesuai dengan filter saat ini.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  isEditMode={isLocalhost && isEditMode}
                  onOpenDetail={(proj, idx) => setDetailProject({ project: proj, photoIdx: idx })}
                  onEditProject={(proj) => setEditingProject(proj)}
                  onDeleteProject={handleDeleteProject}
                />
              ))}
            </div>
          )}
        </section>

        {/* 3. Programming Languages & Frameworks */}
        <SkillsSection
          profile={data.profile}
          isEditMode={isLocalhost && isEditMode}
          onEditSkills={() => setEditingProfile(true)}
        />

        {/* 4. Collaboration / Direct Email Contact CTA Banner */}
        <section
          id="kontak"
          className="panel-card flex flex-wrap items-center justify-between gap-6 bg-gradient-to-br from-white via-[#FFFBF9] to-[#FBECEF]/65 p-6 sm:p-7"
        >
          <div className="max-w-2xl">
            <p className="font-mono-meta text-[11px] font-semibold tracking-[0.09em] text-[#C45371] uppercase">
              Kolaborasi &amp; Kontak Langsung
            </p>
            <h2 className="font-display mt-1.5 text-xl font-bold tracking-tight text-[#1E191B] sm:text-2xl">
              {data.profile.availabilityText} — Mari berdiskusi untuk tim dan proyek digital Anda
            </h2>
            <p className="mt-1.5 text-sm text-[#5C5054]">
              Berbasis di {data.location.city}, {data.location.province} — terbuka untuk posisi magang, kolaborasi pengembangan web, maupun diskusi proyek.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={mailtoHref}
              className="btn-rose-primary inline-flex items-center gap-2 rounded-[11px] px-4 py-2.5 text-sm font-semibold"
            >
              <Mail className="h-4 w-4" />
              Hubungi via Email
            </a>

            <button
              type="button"
              onClick={() => setProfileOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-[11px] border border-[#E8DDD5] bg-white px-4 py-2.5 text-sm font-semibold text-[#1E191B] transition hover:border-[#C45371] hover:text-[#C45371]"
            >
              <UserCheck className="h-4 w-4" />
              Kartu Profil
            </button>

            <a
              href={data.profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[11px] border border-[#E8C5CE] bg-[#FBECEF] px-4 py-2.5 text-sm font-semibold text-[#AE425F] transition hover:bg-[#F7DCE4]"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>
      </main>

      <Footer profile={data.profile} />

      {/* Clickable Profile Card Modal */}
      <ProfileCardModal
        profile={data.profile}
        isOpen={profileOpen}
        isEditMode={isLocalhost && isEditMode}
        onClose={() => setProfileOpen(false)}
        onEditProfile={() => setEditingProfile(true)}
      />

      {/* Project Detail & Multi-Photo Modal */}
      <ProjectModal
        key={detailProject ? `${detailProject.project.id}-${detailProject.photoIdx}` : 'closed'}
        project={detailProject?.project ?? null}
        initialPhotoIdx={detailProject?.photoIdx ?? 0}
        onClose={() => setDetailProject(null)}
      />

      {/* Localhost-only Editor Modals */}
      {isLocalhost && editingProfile && (
        <ProfileEditorModal
          profile={data.profile}
          onSave={handleSaveProfile}
          onClose={() => setEditingProfile(false)}
        />
      )}

      {isLocalhost && editingProject && (
        <ProjectEditorModal
          project={editingProject === 'new' ? null : editingProject}
          onSave={handleSaveProject}
          onClose={() => setEditingProject(null)}
        />
      )}

      {isLocalhost && editingLocation && (
        <LocationEditorModal
          location={data.location}
          onSave={handleSaveLocation}
          onClose={() => setEditingLocation(false)}
        />
      )}

      {/* Save Toast Notification */}
      {toastMessage && (
        <div className="fixed right-5 bottom-5 z-50 rounded-2xl border border-[#E8C5CE] bg-[#1E191B] px-4 py-3 text-xs font-medium text-white shadow-xl">
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
