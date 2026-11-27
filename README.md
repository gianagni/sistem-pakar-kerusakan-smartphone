Sistem Pakar Diagnosa Kerusakan Smartphone Android
HP kamu kenapa? Pilih yang kamu alami, sistem akan mendiagnosa
kerusakannya dengan Forward Chaining dan Certainty Factor.
!Next.js
!TypeScript
!PostgreSQL
!Docker
!Forward Chaining
!Certainty Factor
Sistem pakar berbasis web untuk mendiagnosa kerusakan smartphone Android
dari gejala yang dialami pengguna. Metode: Forward Chaining sebagai
mesin inferensi dan Certainty Factor (CF) untuk tingkat keyakinan.
Tanpa AI eksternal dan tanpa API berbayar.
Catatan dari meja kerja
Gejala
Kerusakan
Relasi
Entri aturan
55 (G01-G55)
14 (K01-K14)
55 pasangan premis
69 (14 Forward Chaining + 55 CF atomik)
Semua angka di atas 45.
HP kamu kenapa? Pilih yang kamu alami
Sama seperti tile di beranda aplikasi, tiap kerusakan punya warna pastel
sendiri sebagai kode kategori di UI. Di README ini warnanya tidak bisa
ditampilkan, jadi daftarnya dibuat rapi sebagai tabel, dengan nama dan
jumlah gejala yang sama persis dengan tile di aplikasi.
Kode
Kerusakan
Gejala
K01
Baterai
5
K02
LCD / Display
6
K03
Touchscreen
4
K04
Speaker / Audio
4
K05
Mikrofon
3
K06
Kamera
4
K07
Konektor SIM / Sinyal
3
K08
Port USB / Charging
4
K09
WiFi
3
K10
Bluetooth
3
K11
Sensor
3
K12
Tombol dan Vibrator
4
K13
Software / Bootloop
5
K14
Mainboard / IC Power dan Overheat
4
Halaman
Sama seperti sidebar navy di aplikasi, empat halaman ini yang ada:
Halaman
Isi
Beranda (/)
Judul "HP kamu kenapa?", 14 tile pastel, satu tombol Mulai Konsultasi
Konsultasi (/konsultasi)
Checklist gejala per grup kerusakan, bar Diagnosa menempel di bawah, kartu hasil dengan angka CF besar
Basis Pengetahuan (/basis-pengetahuan)
Daftar 55 gejala, 14 kerusakan, dan 55 relasi beserta nilai CF
Admin (/admin)
CRUD gejala, kerusakan, relasi dan nilai CF, serta riwayat konsultasi
Stack
Next.js 15 App Router + TypeScript
Tailwind CSS
PostgreSQL + Drizzle ORM
Docker Compose (app + postgres:16-alpine)
Lucide untuk ikon, framer-motion untuk motion, Space Grotesk untuk
  judul dan Inter untuk isi
Tanpa AI eksternal dan tanpa API berbayar.
Struktur repo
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
├── public/
│   └── .gitkeep
├── docs/
│   ├── 00-kiro-spec-asli.md
│   ├── 01-spesifikasi.md
│   ├── 02-basis-pengetahuan.md
│   ├── 03-rule-dan-perhitungan-CF.md
│   ├── 04-skema-database.md
│   ├── 05-cara-menjalankan.md
│   ├── 06-pengujian.md
│   ├── 07-library-ikon.md
│   └── 08-frontend-design-skill.md
└── src/
    ├── app/            # App Router: beranda, konsultasi, basis-pengetahuan, admin, api
    ├── components/     # Komponen UI (Sidebar, DamageIcon, motion)
    ├── lib/            # data.ts, inference.ts, auth.ts, store.ts, theme.ts
    └── db/             # schema.ts, index.ts, seed.ts (Drizzle)
Cara menjalankan (Docker Compose, disarankan)
cp .env.example .env
# Isi ADMIN_PASSWORD_HASH di .env (lihat bagian Login Admin di bawah)
docker compose up --build
Buka http://localhost:3000
Seed database (di terminal lain, setelah database jalan):
docker compose exec app npm run db:seed
Berhenti:
docker compose down
Cara menjalankan lokal (tanpa Docker)
Butuh Node.js 20+ dan PostgreSQL 16 yang sudah jalan.
cp .env.example .env
# Isi DATABASE_URL di .env
npm install
npm run db:seed
npm run dev
Buka http://localhost:3000
Build produksi lokal:
npm run build
npm start
Tanpa database pun halaman konsultasi tetap jalan, karena mesin
inferensi memakai data di src/lib/data.ts. Riwayat konsultasi dan
CRUD admin dalam mode ini tersimpan di memori server, bukan di database.
Lihat docs/05-cara-menjalankan.md.
Login Admin
Username dan password admin diambil dari env: ADMIN_USERNAME dan
  ADMIN_PASSWORD_HASH.
ADMIN_PASSWORD_HASH adalah hash SHA-256 dari password, bukan
  password polos. Contoh membuat hash:
printf 'password-baru' | sha256sum
Jangan commit file .env ke GitHub. Jangan seed password lemah di repo.
Halaman admin: CRUD gejala, CRUD kerusakan, CRUD relasi dan nilai CF,
  serta riwayat konsultasi.
Basis Pengetahuan
Detail lengkap ada di docs/02-basis-pengetahuan.md dan
docs/03-rule-dan-perhitungan-CF.md. Ringkasnya:
Rumus gabung CF: CFgabung = CF1 + CF2 x (1 - CF1)
Satu gejala saja tidak cukup untuk yakin, hasil butuh beberapa gejala
  yang saling menguatkan.
Gejala kosong tidak menghasilkan diagnosa.
Catatan jujur (penting untuk dosen)
Nilai CF dan estimasi biaya di aplikasi ini adalah **estimasi awal
  untuk tugas kuliah. Nilai ini **wajib divalidasi teknisi sebelum
  dipakai sebagai klaim pakar.
Aplikasi ini tidak mengklaim nilai CF berasal dari wawancara
  teknisi, karena wawancara itu belum dilakukan.
Gejala G46 (tombol harus ditekan keras agar berfungsi) adalah gejala
  keempat tambahan untuk melengkapi K12, ditandai sebagai kandidat
  validasi teknisi.
Hasil diagnosa adalah perkiraan awal, bukan vonis final. Perbaikan
  tetap dilakukan teknisi.
Referensi
Prihatin, T. A. dan Purnomo, A. S. (2016). Sistem Pakar Kerusakan
  Smartphone Menggunakan Metode Forward Chaining. Teknomatika Vol.8 No.2.
Noviardi, R. (2022). Sistem Pakar Menggunakan Forward Chaining dan
  Certainty Factor Untuk Diagnosa Kerusakan Smartphone. SATIN Vol.8 No.1.
Arhami, M. (2005). Konsep Dasar Sistem Pakar. Yogyakarta: Andi Offset.
Shortliffe, E. H. dan Buchanan, B. G. (1975). Teori Certainty Factor.