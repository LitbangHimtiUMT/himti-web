# Website HIMTI UMT

Website resmi Himpunan Mahasiswa Teknik Informatika (HIMTI), Universitas
Muhammadiyah Tangerang. Live di https://himtiumt.org.

Isinya: profil himpunan, agenda dan acara, materi dan tutorial, pendaftaran
lomba dan kelas, daftar dosen, struktur pengurus, sampai validasi
e-sertifikat. Data acara, anggota, dan sertifikat diambil dari API HIMTI
([himti-api](https://github.com/LitbangHimtiUMT/himti-api),
`https://api.himtiumt.org`); repo ini cuma frontend.

## Stack

- React 18 + Vite 5
- Tailwind CSS 4
- React Router 7
- Axios buat manggil API

## Jalanin lokal

Butuh Node 18 ke atas dan npm. Jangan campur dengan yarn, lockfile di repo
ini cuma `package-lock.json`.

```bash
git clone https://github.com/LitbangHimtiUMT/himti-web-revamp.git
cd himti-web-revamp
npm install
cp .env.example .env
npm run dev
```

Isi `.env` dulu sebelum `npm run dev`. Satu-satunya variabel yang dipakai
saat ini:

```
VITE_API_BASE_URL=https://api.himtiumt.org
```

Dev server jalan di `http://localhost:5500`.

Perintah lain:

```bash
npm run build    # build production ke dist/
npm run preview  # sajikan hasil build di port 5500
npm run lint     # eslint
```

## Halaman

- `/` beranda
- `/tentang` profil dan galeri angkatan
- `/agenda` daftar acara, `/agenda/:id` detail acara + rundown
- `/angkatan` anggota per angkatan
- `/materi` dan `/tutorial` materi belajar
- `/dosen` dosen pembina dan pembimbing
- `/pendaftaran` pendaftaran lomba dan kelas
- `/sertifikat` validasi e-sertifikat ke API asli (status valid + PDF)
- `/portal` penghubung ke situs HIMTI lain (CMS, LMS, dan sebagainya)

## Struktur

```
src/
  api/         axios client, base URL dari VITE_API_BASE_URL
  components/  komponen UI dan komponen bersama
  core/assets/ gambar dan aset statis
  features/    satu folder per fitur (home, agenda, sertifikat, ...)
  lib/         helper kecil
  routes/      definisi route React Router
```

Tiap fitur di `src/features/<nama>/` umumnya berisi `components/`, `hooks/`,
dan `view/`. Service yang manggil API tinggal di `hooks/` atau `service`
di dalam folder fitur itu.

## Deploy

Deploy di Vercel dari branch `main`. Setiap merge ke `main` langsung
ke-deploy ke production. `vercel.json` di repo ini cuma ngatur dua hal:
security headers dan rewrite SPA ke `index.html`.

## Kontribusi

Baca [CONTRIBUTING.md](CONTRIBUTING.md) dulu. Intinya: branch dari `main`,
satu pull request untuk satu perubahan, dan jangan push langsung ke `main`.

## Lisensi

[MIT](LICENSE).
