# Portofolio IT — Dashboard

Portofolio IT berbasis dashboard web dengan palet **putih, pink (dusty rose), dan cream** yang profesional, lengkap dengan peta lokasi Kota Padang, galeri foto multi-gambar per proyek, kartu profil lengkap yang bisa diklik, dan mode edit khusus `localhost`.

## Cara Mengedit di Localhost

1. Jalankan server pengembangan lokal:
   ```bash
   npm run dev
   ```
2. Buka alamat `http://localhost:5173` di browser.
3. Klik tombol **Edit (Localhost)** di pojok kanan atas header.
4. Anda dapat langsung mengubah:
   - **Header & Status**: Nama, status `"Siap untuk Magang"` (teks & indikator aktif).
   - **Profil**: Foto profil, pendidikan, email, no. telp, alamat, Link LinkedIn, unggah file CV PDF, serta bahasa pemrograman & framework.
   - **Proyek**: Tambah/edit/hapus proyek beserta **banyak foto**, judul, periode pembuatan, deskripsi, dan link opsional.
   - **Peta Lokasi**: Sesuaikan koordinat, alamat, dan catatan lokasi Padang.
5. Saat berjalan melalui `npm run dev` di localhost, setiap perubahan otomatis disimpan ke `src/data/portfolio.json` dan file gambar/CV ke `public/uploads/`.

## Cara Deploy Publik (View-Only)

Saat di-build dan di-deploy ke domain publik (Vercel, Netlify, Cloudflare Pages, dll.), tombol dan fitur edit otomatis **tidak ditampilkan** karena mode edit hanya aktif di `localhost` / `127.0.0.1`.

```bash
npm run build
```

Hasil build publik tersedia di folder `dist/`.
