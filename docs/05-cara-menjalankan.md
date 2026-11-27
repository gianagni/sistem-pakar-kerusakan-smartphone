# 05 - Cara Menjalankan

## Prasyarat
- Docker dan Docker Compose (untuk cara Docker), atau
- Node.js 20+ dan PostgreSQL 16 (untuk cara lokal).

## Cara 1: Docker Compose (disarankan)

```bash
cp .env.example .env
# Isi ADMIN_PASSWORD_HASH di .env, lihat README.md bagian Login Admin
docker compose up --build
```

Buka http://localhost:3000

Seed database (di terminal lain):

```bash
docker compose exec app npm run db:seed
```

Berhenti:

```bash
docker compose down
```

Data database tersimpan di volume `pakar-db-data`, jadi tidak hilang
saat container berhenti. Untuk menghapus data juga, pakai
`docker compose down -v`.

## Cara 2: Lokal tanpa Docker

```bash
cp .env.example .env
# Isi DATABASE_URL di .env, misal:
# DATABASE_URL=postgres://pakar:pakar@localhost:5432/sistem_pakar
npm install
npm run db:seed
npm run dev
```

Buka http://localhost:3000

Build produksi lokal:

```bash
npm run build
npm start
```

## Tanpa database
Halaman konsultasi tetap jalan tanpa database, karena mesin inferensi
memakai data di `src/lib/data.ts`. Dalam mode ini riwayat konsultasi
dan CRUD admin tersimpan di memori server dan hilang saat server
restart. Mode ini hanya untuk demo cepat, bukan untuk pemakaian
produksi.

## Login admin
Isi di `.env`:

```
ADMIN_USERNAME=admin
ADMIN_PASSWORD_HASH=<hash SHA-256 dari password>
```

Buat hash dengan:

```bash
printf 'password-baru' | sha256sum
```

Jangan commit file `.env` ke GitHub.
