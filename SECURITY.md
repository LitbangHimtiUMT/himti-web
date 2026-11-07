# Kebijakan Keamanan

## Versi yang didukung

Hanya branch `main` (production) yang menerima perbaikan keamanan.

| Branch | Didukung |
| --- | --- |
| `main` | Ya |
| Branch lain / commit lama | Tidak |

## Melaporkan kerentanan

Jangan buka issue publik untuk kerentanan keamanan.

Laporkan lewat **GitHub Security Advisory** (private vulnerability
reporting): buka tab **Security** di repo ini, lalu **Report a
vulnerability**. Laporanmu hanya terlihat oleh maintainer sampai
perbaikan selesai.

Tulis di laporan: halaman atau endpoint yang kena, langkah buat
ngulanginnya, dan dampak yang lu lihat. Kalau ada, sertakan tangkapan
layar atau contoh request.

## Lingkup

Repo ini cuma frontend website HIMTI UMT. Kerentanan di sisi API
(endpoint, auth, database) dilaporin ke repo
[himti-api](https://github.com/LitbangHimtiUMT/himti-api), bukan di sini.

Jangan ngelakuin pengujian yang ngerusak data atau ngeganggu layanan,
misalnya brute force login, spam form, atau nembak endpoint API
berkali-kali di luar pemakaian normal.
