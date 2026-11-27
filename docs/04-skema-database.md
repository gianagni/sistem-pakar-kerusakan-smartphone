# 04 - Skema Database

Database: PostgreSQL 16. ORM: Drizzle ORM. Definisi tabel ada di
`src/db/schema.ts`. Seed ada di `src/db/seed.ts`.

## Tabel symptoms

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | SERIAL PRIMARY KEY | ID internal |
| code | VARCHAR(10) UNIQUE | Kode gejala, G01-G55 |
| name | TEXT | Nama gejala |
| created_at | TIMESTAMPTZ | Waktu dibuat |

## Tabel damages

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | SERIAL PRIMARY KEY | ID internal |
| code | VARCHAR(10) UNIQUE | Kode kerusakan, K01-K14 |
| name | TEXT | Nama kerusakan |
| solution | TEXT | Solusi |
| cost_min | INTEGER | Estimasi biaya minimum (rupiah) |
| cost_max | INTEGER | Estimasi biaya maksimum (rupiah) |
| created_at | TIMESTAMPTZ | Waktu dibuat |

## Tabel symptom_damage

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | SERIAL PRIMARY KEY | ID internal |
| symptom_code | VARCHAR(10) | Kode gejala, merujuk symptoms.code |
| damage_code | VARCHAR(10) | Kode kerusakan, merujuk damages.code |
| cf_value | NUMERIC(3,2) | Nilai CF 0-1 |
| created_at | TIMESTAMPTZ | Waktu dibuat |

## Tabel consultations

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | SERIAL PRIMARY KEY | ID internal |
| selected_symptom_codes | JSONB | Kode gejala yang dipilih, mis. ["G01","G02"] |
| result_damage_code | VARCHAR(10) | Kode kerusakan teratas, bisa null |
| result_cf | NUMERIC(4,3) | CF hasil teratas, bisa null |
| created_at | TIMESTAMPTZ | Waktu konsultasi |

## Tabel admin_users

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | SERIAL PRIMARY KEY | ID internal |
| username | VARCHAR(100) UNIQUE | Username admin |
| password_hash | TEXT | Hash password admin |
| created_at | TIMESTAMPTZ | Waktu dibuat |

Catatan: login admin di aplikasi ini memakai env
(ADMIN_USERNAME dan ADMIN_PASSWORD_HASH), bukan tabel admin_users.
Tabel admin_users disediakan sebagai skema lengkap sesuai spesifikasi,
dan tidak di-seed dengan password lemah.

## ERD (teks)

```
symptoms (1) ---< symptom_damage >--- (1) damages
consultations (terpisah, menyimpan hasil diagnosa)
admin_users (terpisah, untuk admin)
```

Relasi gejala-kerusakan bersifat banyak-ke-banyak lewat tabel
symptom_damage. Dalam data saat ini tiap gejala dipakai satu kerusakan,
sehingga total relasi sama dengan total gejala (55).
