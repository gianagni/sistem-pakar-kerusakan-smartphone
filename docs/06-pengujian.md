# 06 - Pengujian

## Uji mesin inferensi (otomatis)
Perintah:

```bash
npm run test:inference
```

File uji: `scripts/test-inference.ts`. Uji ini tidak butuh database
dan tidak butuh Docker.

Kasus uji dan hasil yang diharapkan:

| No | Kasus | Harapan | Status |
|---|---|---|---|
| 1 | Jumlah data | 55 gejala, 14 kerusakan, 55 relasi, 69 entri aturan | Lolos, 26 Nov 2026 di VM fallback |
| 2 | CFcombine 0,9 dan 0,8 | 0,98 | Lolos |
| 3 | Gejala K01 lengkap (G01-G05) | Kerusakan baterai teratas, CF >= 0,6 | Lolos |
| 4 | Gejala K02 lengkap (G06-G11) | Kerusakan LCD teratas, CF >= 0,6 | Lolos |
| 5 | Satu gejala saja (G02) | Tidak confident (butuh minimal 2 gejala) | Lolos |
| 6 | Tanpa gejala | Hasil kosong | Lolos |

## Uji build
Perintah:

```bash
npm run build
```

Harapan: build lolos tanpa error TypeScript. Hasil: lolos 26 Nov 2026
di VM fallback (`npm run build`, Next.js 15.5.4, 12 halaman, 0 error
TypeScript). Uji runtime juga lolos di hari yang sama: halaman /,
/konsultasi, /basis-pengetahuan, dan /admin mengembalikan HTTP 200,
POST /api/diagnose gejala K01 lengkap mengembalikan Kerusakan baterai
CF 99,9 persen, gejala K02 lengkap mengembalikan Kerusakan LCD CF 100
persen (pembulatan tampilan dari 99,98 persen), dan gejala kosong
mengembalikan HTTP 400.

## Uji manual (black-box)
| No | Menu | Langkah | Harapan |
|---|---|---|---|
| 1 | Beranda | Buka / | Judul, angka premis, dan tombol Mulai Konsultasi tampil |
| 2 | Konsultasi | Buka /konsultasi, centang G01-G05, klik Diagnosa | Kerusakan baterai di urutan pertama |
| 3 | Konsultasi kosong | Klik Diagnosa tanpa memilih gejala | Pesan pilih minimal 1 gejala |
| 4 | Konsultasi tidak meyakinkan | Pilih 1 gejala saja | Peringatan CF di bawah 60 persen tampil |
| 5 | Basis Pengetahuan | Buka /basis-pengetahuan | Tabel 55 gejala, 14 kerusakan, 55 relasi, 69 rule tampil |
| 6 | Admin belum login | Buka /admin | Form login tampil |
| 7 | Admin login salah | Masukkan password salah | Pesan login gagal |
| 8 | Admin CRUD | Login, tambah gejala, hapus gejala | Data berubah dan jumlah ikut berubah |
| 9 | API diagnosa | POST /api/diagnose dengan gejala K02 | JSON berisi Kerusakan LCD teratas |

## Uji dengan Docker (tidak bisa di VM fallback)
VM tempat build fallback ini tidak punya Docker, jadi
`docker compose up --build` belum terverifikasi di sini.
Langkah ini wajib dijalankan di laptop atau server yang punya Docker
sebelum diserahkan ke dosen. Lihat docs/05-cara-menjalankan.md.
