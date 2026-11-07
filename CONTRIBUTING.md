# Berkontribusi ke Website HIMTI UMT

Terima kasih sudah mau berkontribusi. Baca [README.md](README.md) dulu
sebelum mulai, supaya paham stack, halaman, dan struktur fiturnya.

## Setup

```bash
git clone https://github.com/LitbangHimtiUMT/himti-web-revamp.git
cd himti-web-revamp
npm install
cp .env.example .env   # isi VITE_API_BASE_URL, jangan pernah commit file .env
npm run dev
```

Pakai npm secara konsisten. Jangan campur dengan yarn, lockfile di repo ini
cuma `package-lock.json`.

## Branch dan pull request

- Branch dari `main`. `main` adalah production (Vercel auto-deploy dari
  sini); pull request ditujukan ke `main`.
- Nama branch: `fix/<topik>`, `feat/<topik>`, `docs/<topik>`.
  Contoh: `fix/galeri-2022`, `feat/agenda-detail`.
- Jangan push langsung ke `main`. Semua perubahan lewat pull request.
- Satu pull request untuk satu perubahan logis. Kalau perubahannya beda
  topik, pisah jadi pull request terpisah.
- Di deskripsi pull request tulis: apa yang diubah, kenapa, dampaknya,
  dan cara ngeceknya.
- Commit message ditulis kayak engineer manusia nulis: terse, conventional
  commits per-scope (`fix(galeri): ...`), tanpa frasa AI. Satu commit per
  perubahan logis.

## Sebelum push

- `npm run build` wajib lolos.
- `npm run lint` di file yang lu ubah wajib bersih. Catatan: total lint
  di `main` saat ini masih ada 34 temuan lama (27 error, 7 warning) di
  file-file yang belum disentuh, jadi patokannya jangan nambah temuan baru,
  bukan nol absolut.
- Cek dulu halaman yang lu ubah di dev server, jangan cuma ngandelin build
  lolos.

## Catatan

- Halaman sertifikat (`/sertifikat`) manggil API asli di
  `https://api.himtiumt.org`. Jangan balikin mock atau data contoh ke
  halaman itu.
- Perubahan backend (endpoint, auth, database) bukan di repo ini, tapi di
  [himti-api](https://github.com/LitbangHimtiUMT/himti-api).
