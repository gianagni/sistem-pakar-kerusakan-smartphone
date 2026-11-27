# Sistem Pakar Diagnosa Kerusakan Smartphone Android

Sistem pakar berbasis web untuk mendiagnosa kerusakan smartphone Android
dari gejala yang dialami pengguna. Metode: **Forward Chaining** sebagai
mesin inferensi dan **Certainty Factor (CF)** untuk tingkat keyakinan.

- Gejala: 55 (G01-G55)
- Kerusakan: 14 (K01-K14)
- Pasangan premis: 55
- Aturan: 14 aturan Forward Chaining + 55 aturan CF atomik = 69 entri aturan
- Semua angka di atas 45.

## Stack

- Next.js 15 App Router + TypeScript
- Tailwind CSS
- PostgreSQL + Drizzle ORM
- Docker Compose (app + postgres:16-alpine)
- Tanpa AI eksternal dan tanpa API berbayar.

## Struktur repo

```
.
├── README.md
├── docker-compose.yml
├── Dockerfile
├── .env.example
├── .gitignore
├── package.json
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── docs/
│   ├── 01-spesifikasi.md
│   ├── 02-basis-pengetahuan.md
│   ├── 03-rule-dan-perhitungan-CF.md
│   ├── 04-skema-database.md
│   ├── 05-cara-menjalankan.md
│   └── 06-pengujian.md
└── src/
    ├── app/            # App Router: beranda, konsultasi, basis-pengetahuan, admin, api
    ├── components/     # Komponen UI
    ├── lib/            # data.ts, inference.ts, auth.ts, store.ts
    └── db/             # schema.ts, index.ts, seed.ts (Drizzle)
```

## Cara menjalankan (Docker Compose, disarankan)

```bash
cp .env.example .env
# Isi ADMIN_PASSWORD_HASH di .env (lihat bagian Login Admin di bawah)
docker compose up --build
```

Buka http://localhost:3000

Seed database (di terminal lain, setelah database jalan):

```bash
docker compose exec app npm run db:seed
```

## Cara menjalankan lokal (tanpa Docker)

Butuh Node.js 20+ dan PostgreSQL 16 yang sudah jalan.

```bash
cp .env.example .env
# Isi DATABASE_URL di .env
npm install
npm run db:seed
npm run dev
```

Buka http://localhost:3000

Tanpa database pun halaman konsultasi tetap jalan, karena mesin
inferensi memakai data di `src/lib/data.ts`. Riwayat konsultasi dan
CRUD admin dalam mode ini tersimpan di memori server, bukan di database.
Lihat `docs/05-cara-menjalankan.md`.

## Login Admin

- Username dan password admin diambil dari env: `ADMIN_USERNAME` dan
  `ADMIN_PASSWORD_HASH`.
- `ADMIN_PASSWORD_HASH` adalah hash SHA-256 dari password.
  Contoh membuat hash:

```bash
printf 'password-baru' | sha256sum
```

- Jangan commit file `.env` ke GitHub. Jangan seed password lemah di repo.
- Halaman admin: CRUD gejala, CRUD kerusakan, CRUD relasi dan nilai CF,
  serta riwayat konsultasi.

## Catatan jujur (penting untuk dosen)

- Nilai CF dan estimasi biaya di aplikasi ini adalah **estimasi awal
  untuk tugas kuliah**. Nilai ini **wajib divalidasi teknisi** sebelum
  dipakai sebagai klaim pakar.
- Aplikasi ini **tidak mengklaim** nilai CF berasal dari wawancara
  teknisi, karena wawancara itu belum dilakukan.
- Gejala G46 (tombol harus ditekan keras agar berfungsi) adalah gejala
  keempat tambahan untuk melengkapi K12, ditandai sebagai kandidat
  validasi teknisi.
- Hasil diagnosa adalah perkiraan awal, bukan vonis final. Perbaikan
  tetap dilakukan teknisi.

## Referensi

- Prihatin, T. A. dan Purnomo, A. S. (2016). Sistem Pakar Kerusakan
  Smartphone Menggunakan Metode Forward Chaining. Teknomatika Vol.8 No.2.
- Noviardi, R. (2022). Sistem Pakar Menggunakan Forward Chaining dan
  Certainty Factor Untuk Diagnosa Kerusakan Smartphone. SATIN Vol.8 No.1.
- Arhami, M. (2005). Konsep Dasar Sistem Pakar. Yogyakarta: Andi Offset.
- Shortliffe, E. H. dan Buchanan, B. G. (1975). Teori Certainty Factor.
