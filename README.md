<div align="center">
<table>
<tr>
<td align="center" bgcolor="#151530">
<br>
<font color="#ffffff"><b>SISTEM PAKAR &middot; MEJA KERJA TEKNISI</b></font>
<br><br>
<font color="#ffffff" size="6"><b>HP kamu kenapa?</b></font>
<br><br>
<font color="#dbe0ec">Pilih yang kamu alami, sistem akan mendiagnosa kerusakannya<br>
dengan Forward Chaining dan Certainty Factor.</font>
<br><br>
<a href="http://localhost:3000"><font color="#fce7f3"><b>Mulai Konsultasi</b></font></a>
<font color="#dbe0ec">&nbsp;&middot;&nbsp;</font>
<a href="#cara-menjalankan"><font color="#dbe0ec">Cara Menjalankan</font></a>
<font color="#dbe0ec">&nbsp;&middot;&nbsp;</font>
<a href="#basis-pengetahuan"><font color="#dbe0ec">Basis Pengetahuan</font></a>
<br><br>
</td>
</tr>
</table>
<br>
!Next.js
!TypeScript
!PostgreSQL
!Docker
!Forward Chaining
!Certainty Factor
</div>

Catatan dari meja kerja
55 gejala
14 kerusakan
55 relasi
69 entri aturan
G01-G55
K01-K14
pasangan premis
14 Forward Chaining + 55 CF atomik
Semua angka di atas 45. Sistem pakar berbasis web untuk mendiagnosa
kerusakan smartphone Android dari gejala yang dialami pengguna. Metode:
Forward Chaining sebagai mesin inferensi dan Certainty Factor (CF)
untuk tingkat keyakinan.
Tanpa AI eksternal dan tanpa API berbayar.
HP kamu kenapa? Pilih yang kamu alami
Sama seperti tile di beranda aplikasi, tiap kerusakan punya warna pastel
sendiri sebagai kode kategori. Warna di bawah ini diambil langsung dari
src/lib/theme.ts, jadi README dan UI memakai palet yang sama.
<table>
<tr>
<td align="center" bgcolor="#fce7f3"><b>K01 &middot; Baterai</b><br>5 gejala</td>
<td align="center" bgcolor="#fef3c7"><b>K02 &middot; LCD / Display</b><br>6 gejala</td>
</tr>
<tr>
<td align="center" bgcolor="#dbeafe"><b>K03 &middot; Touchscreen</b><br>4 gejala</td>
<td align="center" bgcolor="#ede9fe"><b>K04 &middot; Speaker / Audio</b><br>4 gejala</td>
</tr>
<tr>
<td align="center" bgcolor="#d1fae5"><b>K05 &middot; Mikrofon</b><br>3 gejala</td>
<td align="center" bgcolor="#ffedd5"><b>K06 &middot; Kamera</b><br>4 gejala</td>
</tr>
<tr>
<td align="center" bgcolor="#e0f2fe"><b>K07 &middot; Konektor SIM / Sinyal</b><br>3 gejala</td>
<td align="center" bgcolor="#ffe4e6"><b>K08 &middot; Port USB / Charging</b><br>4 gejala</td>
</tr>
<tr>
<td align="center" bgcolor="#ccfbf1"><b>K09 &middot; WiFi</b><br>3 gejala</td>
<td align="center" bgcolor="#e0e7ff"><b>K10 &middot; Bluetooth</b><br>3 gejala</td>
</tr>
<tr>
<td align="center" bgcolor="#ecfccb"><b>K11 &middot; Sensor</b><br>3 gejala</td>
<td align="center" bgcolor="#f5d0fe"><b>K12 &middot; Tombol dan Vibrator</b><br>4 gejala</td>
</tr>
<tr>
<td align="center" bgcolor="#cffafe"><b>K13 &middot; Software / Bootloop</b><br>5 gejala</td>
<td align="center" bgcolor="#e5e7eb"><b>K14 &middot; Mainboard / IC Power dan Overheat</b><br>4 gejala</td>
</tr>
</table>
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