import { useState } from 'react';
import { ArrowLeft, ArrowRight, Plus, Trash2, Upload, X } from 'lucide-react';
import type { LocationInfo, ProfileInfo, ProjectItem, ProjectLink } from '../types/portfolio';
import { uploadAssetFile } from '../utils/storage';

interface ProfileEditorModalProps {
  profile: ProfileInfo;
  onSave: (updated: ProfileInfo) => void;
  onClose: () => void;
}

export function ProfileEditorModal({ profile, onSave, onClose }: ProfileEditorModalProps) {
  const [form, setForm] = useState<ProfileInfo>({ ...profile });
  const [langText, setLangText] = useState(profile.programmingLanguages.join(', '));
  const [fwText, setFwText] = useState(profile.frameworks.join(', '));
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const url = await uploadAssetFile(file);
      setForm((prev) => ({ ...prev, photo: url }));
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parseTags = (raw: string) =>
      raw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

    onSave({
      ...form,
      programmingLanguages: parseTags(langText),
      frameworks: parseTags(fwText),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E191B]/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E8DDD5] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#EFE4DC] bg-[#F9F4EF] px-6 py-4">
          <h2 className="text-base font-bold text-[#1E191B]">Edit Profil, Header & Keahlian</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#E8DDD5] bg-white p-1.5 text-[#5C5054] hover:text-[#C45371]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {/* Header & Availability */}
          <div className="rounded-2xl border border-[#EFE4DC] bg-[#FDF8F9] p-4 space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#C45371] uppercase">
              Header & Status Ketersediaan
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-medium text-[#5C5054]">Nama Lengkap</span>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#E8DDD5] bg-white px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[#5C5054]">Teks Status (Header)</span>
                <input
                  type="text"
                  required
                  value={form.availabilityText}
                  onChange={(e) => setForm({ ...form, availabilityText: e.target.value })}
                  placeholder="Contoh: Siap untuk Magang"
                  className="mt-1 w-full rounded-xl border border-[#E8DDD5] bg-white px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
                />
              </label>
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#1E191B]">
              <input
                type="checkbox"
                checked={form.isAvailable}
                onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })}
                className="h-4 w-4 accent-[#C45371]"
              />
              Tampilkan indikator aktif (hijau) pada status
            </label>
          </div>

          {/* Photo */}
          <div className="rounded-2xl border border-[#EFE4DC] p-4">
            <span className="text-xs font-medium text-[#5C5054]">Foto Profil</span>
            <div className="mt-2 flex items-center gap-3">
              <img
                src={form.photo}
                alt="Preview"
                className="h-14 w-14 rounded-2xl border border-[#E8C5CE] object-cover bg-[#F5ECE6]"
              />
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E8C5CE] bg-[#FBECEF] px-3 py-2 text-xs font-semibold text-[#AE425F] hover:bg-[#C45371] hover:text-white">
                <Upload className="h-3.5 w-3.5" />
                {uploadingPhoto ? 'Mengunggah...' : 'Unggah Foto'}
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              </label>
            </div>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[#5C5054]">Role / Bidang Utama</span>
            <input
              type="text"
              required
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-[#5C5054]">Headline Dashboard</span>
            <input
              type="text"
              required
              value={form.headline}
              onChange={(e) => setForm({ ...form, headline: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-[#5C5054]">Bio Singkat</span>
            <textarea
              rows={3}
              required
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-medium text-[#5C5054]">Pendidikan</span>
              <input
                type="text"
                required
                value={form.education}
                onChange={(e) => setForm({ ...form, education: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#5C5054]">Periode Pendidikan</span>
              <input
                type="text"
                value={form.educationPeriod}
                onChange={(e) => setForm({ ...form, educationPeriod: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-medium text-[#5C5054]">Email</span>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#5C5054]">No. Telepon</span>
              <input
                type="text"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[#5C5054]">Alamat (Kartu Profil & Footer)</span>
            <input
              type="text"
              required
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-[#5C5054]">Link LinkedIn</span>
            <input
              type="url"
              required
              value={form.linkedin}
              onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-medium text-[#5C5054]">
                Bahasa Pemrograman (pisahkan koma)
              </span>
              <textarea
                rows={2}
                value={langText}
                onChange={(e) => setLangText(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#5C5054]">
                Framework & Tools (pisahkan koma)
              </span>
              <textarea
                rows={2}
                value={fwText}
                onChange={(e) => setFwText(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
              />
            </label>
          </div>

          <div className="flex justify-end gap-2 border-t border-[#EFE4DC] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E8DDD5] px-4 py-2 text-sm font-medium text-[#5C5054] hover:bg-[#F9F4EF]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#C45371] px-5 py-2 text-sm font-semibold text-white hover:bg-[#AE425F]"
            >
              Simpan Perubahan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface ProjectEditorModalProps {
  project: ProjectItem | null;
  onSave: (item: ProjectItem) => void;
  onClose: () => void;
}

export function ProjectEditorModal({ project, onSave, onClose }: ProjectEditorModalProps) {
  const isNew = !project;
  const [title, setTitle] = useState(project?.title || '');
  const [period, setPeriod] = useState(project?.period || '');
  const [category, setCategory] = useState(project?.category || 'Web Application');
  const [role, setRole] = useState(project?.role || '');
  const [client, setClient] = useState(project?.client || '');
  const [description, setDescription] = useState(project?.description || '');
  const [photos, setPhotos] = useState<string[]>(project?.photos || []);
  const [techText, setTechText] = useState((project?.techStack || []).join(', '));
  const [links, setLinks] = useState<ProjectLink[]>(project?.links || []);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleUploadPhotos = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploading(true);
    try {
      const uploaded: string[] = [];
      for (const file of files) {
        const url = await uploadAssetFile(file);
        uploaded.push(url);
      }
      setPhotos((prev) => [...prev, ...uploaded]);
    } finally {
      setUploading(false);
    }
  };

  const handleAddPhotoUrl = () => {
    const trimmed = newPhotoUrl.trim();
    if (!trimmed) return;
    setPhotos((prev) => [...prev, trimmed]);
    setNewPhotoUrl('');
  };

  const movePhoto = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= photos.length) return;
    const copy = [...photos];
    [copy[idx], copy[nextIdx]] = [copy[nextIdx], copy[idx]];
    setPhotos(copy);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedLinks = links.filter((l) => l.label.trim() && l.url.trim());
    const cleanedTech = techText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    onSave({
      id: project?.id || `proj-${Date.now()}`,
      title: title.trim(),
      period: period.trim(),
      category: category.trim() || 'Web Application',
      role: role.trim() || undefined,
      client: client.trim() || undefined,
      description: description.trim(),
      photos: photos.length > 0 ? photos : ['/samples/project-1a.svg'],
      techStack: cleanedTech,
      links: cleanedLinks,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E191B]/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E8DDD5] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#EFE4DC] bg-[#F9F4EF] px-6 py-4">
          <h2 className="text-base font-bold text-[#1E191B]">
            {isNew ? 'Tambah Proyek Baru' : 'Edit Proyek'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#E8DDD5] bg-white p-1.5 text-[#5C5054] hover:text-[#C45371]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <label className="block">
            <span className="text-xs font-medium text-[#5C5054]">Judul Proyek</span>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Sistem Inventaris Gudang"
              className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-medium text-[#5C5054]">Periode Pembuatan</span>
              <input
                type="text"
                required
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                placeholder="Contoh: Jan 2026 – Mar 2026"
                className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#5C5054]">Kategori</span>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Web Application / Mobile / GIS"
                className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-medium text-[#5C5054]">Peran dalam Proyek</span>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Contoh: Full-Stack Web Developer"
                className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#5C5054]">Klien / Instansi</span>
              <input
                type="text"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                placeholder="Contoh: PT. Sinergi Prima Servisindo"
                className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[#5C5054]">Deskripsi Proyek</span>
            <textarea
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
            />
          </label>

          {/* Multi-photo manager */}
          <div className="rounded-2xl border border-[#EFE4DC] bg-[#FDF8F9] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#1E191B]">
                Foto-Foto Proyek ({photos.length})
              </span>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E8C5CE] bg-white px-3 py-1.5 text-xs font-semibold text-[#AE425F] hover:bg-[#FBECEF]">
                <Upload className="h-3.5 w-3.5" />
                {uploading ? 'Mengunggah...' : 'Unggah Foto (Bisa Banyak)'}
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleUploadPhotos}
                  className="hidden"
                />
              </label>
            </div>

            {photos.length > 0 && (
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {photos.map((src, i) => (
                  <div
                    key={`${src}-${i}`}
                    className="group relative overflow-hidden rounded-xl border border-[#E8DDD5] bg-white"
                  >
                    <img src={src} alt={`Foto ${i + 1}`} className="h-24 w-full object-cover" />
                    <div className="flex items-center justify-between border-t border-[#EFE4DC] px-2 py-1">
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => movePhoto(i, -1)}
                          disabled={i === 0}
                          className="rounded p-0.5 text-[#5C5054] disabled:opacity-30"
                        >
                          <ArrowLeft className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => movePhoto(i, 1)}
                          disabled={i === photos.length - 1}
                          className="rounded p-0.5 text-[#5C5054] disabled:opacity-30"
                        >
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPhotos(photos.filter((_, idx) => idx !== i))}
                        className="rounded p-0.5 text-[#A04356] hover:bg-[#FDF0F2]"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-3 flex gap-2">
              <input
                type="text"
                value={newPhotoUrl}
                onChange={(e) => setNewPhotoUrl(e.target.value)}
                placeholder="Atau tempel URL / path gambar..."
                className="flex-1 rounded-xl border border-[#E8DDD5] bg-white px-3 py-1.5 text-xs focus:border-[#C45371] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddPhotoUrl}
                className="rounded-xl border border-[#E8DDD5] bg-white px-3 py-1.5 text-xs font-semibold text-[#1E191B] hover:border-[#C45371]"
              >
                Tambah URL
              </button>
            </div>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[#5C5054]">Tech Stack (pisahkan koma)</span>
            <input
              type="text"
              value={techText}
              onChange={(e) => setTechText(e.target.value)}
              placeholder="React, TypeScript, Laravel, PostgreSQL"
              className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
            />
          </label>

          {/* Optional Links */}
          <div className="rounded-2xl border border-[#EFE4DC] p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#1E191B]">
                Link Proyek (Opsional)
              </span>
              <button
                type="button"
                onClick={() => setLinks([...links, { label: 'Tautan Proyek', url: '' }])}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E8C5CE] bg-[#FBECEF] px-2.5 py-1 text-xs font-semibold text-[#AE425F]"
              >
                <Plus className="h-3 w-3" />
                Tambah Link
              </button>
            </div>

            {links.length === 0 ? (
              <p className="mt-2 text-xs text-[#8C7D82]">
                Belum ada link. Tidak masalah—jika dikosongkan, tombol link tidak akan ditampilkan.
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                {links.map((link, idx) => (
                  <div key={idx} className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={link.label}
                      onChange={(e) => {
                        const copy = [...links];
                        copy[idx] = { ...copy[idx], label: e.target.value };
                        setLinks(copy);
                      }}
                      placeholder="Label (mis. GitHub / Demo)"
                      className="w-36 rounded-xl border border-[#E8DDD5] px-3 py-1.5 text-xs focus:border-[#C45371] focus:outline-none"
                    />
                    <input
                      type="url"
                      value={link.url}
                      onChange={(e) => {
                        const copy = [...links];
                        copy[idx] = { ...copy[idx], url: e.target.value };
                        setLinks(copy);
                      }}
                      placeholder="https://..."
                      className="min-w-[180px] flex-1 rounded-xl border border-[#E8DDD5] px-3 py-1.5 text-xs focus:border-[#C45371] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setLinks(links.filter((_, i) => i !== idx))}
                      className="rounded-lg p-1.5 text-[#A04356] hover:bg-[#FDF0F2]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 border-t border-[#EFE4DC] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E8DDD5] px-4 py-2 text-sm font-medium text-[#5C5054] hover:bg-[#F9F4EF]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#C45371] px-5 py-2 text-sm font-semibold text-white hover:bg-[#AE425F]"
            >
              {isNew ? 'Tambah Proyek' : 'Simpan Proyek'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface LocationEditorModalProps {
  location: LocationInfo;
  onSave: (updated: LocationInfo) => void;
  onClose: () => void;
}

export function LocationEditorModal({ location, onSave, onClose }: LocationEditorModalProps) {
  const [form, setForm] = useState<LocationInfo>({ ...location });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E191B]/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#E8DDD5] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#EFE4DC] bg-[#F9F4EF] px-6 py-4">
          <h2 className="text-base font-bold text-[#1E191B]">Edit Lokasi & Pin Peta</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#E8DDD5] bg-white p-1.5 text-[#5C5054] hover:text-[#C45371]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-medium text-[#5C5054]">Kota</span>
              <input
                type="text"
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#5C5054]">Provinsi</span>
              <input
                type="text"
                required
                value={form.province}
                onChange={(e) => setForm({ ...form, province: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[#5C5054]">Alamat Pin Peta</span>
            <input
              type="text"
              required
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-3 gap-3">
            <label className="block">
              <span className="text-xs font-medium text-[#5C5054]">Latitude</span>
              <input
                type="number"
                step="0.0001"
                required
                value={form.lat}
                onChange={(e) => setForm({ ...form, lat: Number(e.target.value) })}
                className="font-mono-meta mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#5C5054]">Longitude</span>
              <input
                type="number"
                step="0.0001"
                required
                value={form.lng}
                onChange={(e) => setForm({ ...form, lng: Number(e.target.value) })}
                className="font-mono-meta mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#5C5054]">Zoom</span>
              <input
                type="number"
                min={5}
                max={18}
                required
                value={form.zoom}
                onChange={(e) => setForm({ ...form, zoom: Number(e.target.value) })}
                className="font-mono-meta mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={() =>
              setForm({
                ...form,
                city: 'Padang',
                province: 'Sumatera Barat',
                lat: -0.9244,
                lng: 100.3626,
                zoom: 13,
              })
            }
            className="text-xs font-semibold text-[#C45371] hover:underline"
          >
            Reset ke Koordinat Kota Padang (-0.9244, 100.3626)
          </button>

          <label className="block">
            <span className="text-xs font-medium text-[#5C5054]">Catatan Ketersediaan Lokasi</span>
            <textarea
              rows={2}
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#E8DDD5] px-3 py-2 text-sm focus:border-[#C45371] focus:outline-none"
            />
          </label>

          <div className="flex justify-end gap-2 border-t border-[#EFE4DC] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E8DDD5] px-4 py-2 text-sm font-medium text-[#5C5054] hover:bg-[#F9F4EF]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#C45371] px-5 py-2 text-sm font-semibold text-white hover:bg-[#AE425F]"
            >
              Simpan Lokasi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
