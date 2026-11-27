# 01 - Spesifikasi

## Judul
Sistem Pakar Diagnosa Kerusakan Smartphone Android Menggunakan Metode
Forward Chaining dan Certainty Factor Berbasis Web.

## Latar belakang ringkas
Pengguna smartphone sering bingung menentukan kerusakan HP-nya dari
gejala yang dialami, sementara teknisi tidak selalu langsung tersedia.
Sistem pakar menyimpan pengetahuan teknisi dalam bentuk gejala, kerusakan,
dan aturan, lalu meniru penalaran teknisi saat konsultasi.

## Tujuan
Mendiagnosa kerusakan smartphone Android dari gejala yang dipilih
pengguna, menampilkan kerusakan terurut dari nilai Certainty Factor
tertinggi, beserta solusi dan estimasi biaya awal.

## Ruang lingkup
- Smartphone Android, semua merek.
- Kerusakan hardware dan software ringan, 14 kerusakan (K01-K14).
- Bukan kerusakan akibat air parah atau korosi berat yang butuh pembongkaran.
- 55 gejala (G01-G55), 55 pasangan premis, 69 entri aturan.

## Metode
- Forward Chaining: gejala yang dipilih dicocokkan dengan bagian IF dari
  rule tiap kerusakan.
- Certainty Factor: tiap gejala punya nilai CF 0-1. Nilai CF yang cocok
  digabung dengan rumus CFcombine = CF1 + CF2 x (1 - CF1).
- Hasil dinyatakan meyakinkan bila minimal 2 gejala cocok dan CF minimal 0,6.
  Di bawah itu, sistem menampilkan peringatan dan menyarankan ke teknisi.

## Stack
Next.js 15 App Router + TypeScript, Tailwind CSS, PostgreSQL + Drizzle
ORM, Docker Compose (app + postgres:16-alpine). Tanpa AI eksternal dan
tanpa API berbayar. Bahasa antarmuka: Bahasa Indonesia.

## Tampilan (UI)
Gaya diambil dari referensi dashboard medis yang dipilih Dito di
Pinterest, diadaptasi ke diagnosa HP (bukan dokter atau janji temu):
- Sidebar kiri navy gelap (#151530) untuk navigasi Beranda, Konsultasi,
  Basis Pengetahuan, dan Admin. Di HP, sidebar berubah menjadi bar atas
  navy dengan navigasi ikon yang bisa digulir horizontal.
- Beranda berjudul "HP kamu kenapa?" dengan subjudul "Pilih yang kamu
  alami", lalu grid 14 tile pastel, satu per kerusakan. Tiap tile punya
  warna pastel berbeda (pink, kuning, biru muda, lavender, mint, peach,
  dan seterusnya), ikon garis inline SVG, nama kerusakan, kode, dan
  jumlah gejala. Klik tile melompat ke grup kerusakan itu di halaman
  Konsultasi (`/konsultasi#K01` sampai `#K14`).
- Halaman Konsultasi: tiap grup kerusakan adalah kartu putih membulat
  dengan header pastel dan ikon yang sama dengan tile-nya.
- Kartu hasil: model kartu "Your Appointments" pada referensi, yaitu
  kartu putih membulat dengan nama kerusakan, badge CF pink, gejala
  yang cocok, solusi, dan estimasi biaya awal. Peringatan CF di bawah
  60 persen dan catatan estimasi biaya tetap dipertahankan.
- Tidak ada gambar eksternal, tidak ada foto dokter, tidak ada emoji
  sebagai ikon. Semua warna hanya CSS. Ikon memakai Lucide
  (lucide-react 1.81.0), satu gaya outline yang konsisten; lihat
  docs/07-library-ikon.md dan docs/08-frontend-design-skill.md.
  Data, logika inferensi, API, dan skema database tidak berubah karena
  revamp ini.
- Revamp 27 Nov 2026 (motion + hierarchy): kapitalisasi nama tile
  diperbaiki jadi title case konsisten (Baterai, LCD / Display,
  Touchscreen, dst, lihat DAMAGE_SHORT_NAME di src/lib/theme.ts).
  Hierarchy: satu hal utama per layar, H1 jauh lebih besar dari H2,
  angka premis di hero jadi sekunder kecil, spacing antar section
  konsisten (space-y-12 di beranda, space-y-8 di konsultasi).
  Motion memakai framer-motion 14: hero masuk, tile beranda staggered,
  hover spring dengan ikon goyang, pil aktif sidebar meluncur, angka
  CF menghitung naik, bar Diagnosa menempel di bawah. Ikon lucu:
  lingkaran putih bercincin lembut, maskot HP melayang di hero dan
  kartu kecil di sidebar. Reduced motion dihormati (semua animasi
  dimatikan). Rincian ada di docs/08-frontend-design-skill.md.

## Arah visual (skill frontend-design Anthropic)

Arahnya "meja kerja teknisi": navy #151530 sebagai meja kerja, tile
pastel sebagai baki komponen per kategori kerusakan, dan satu angka CF
besar sebagai hasil ukur yang paling penting. Tipografi disengaja:
Space Grotesk untuk judul, Inter untuk isi. Yang dihindari sesuai
skill: label all-caps, string meta bertitik tengah, monospace untuk
label kecil di UI, kartu-kartu identik berbayang lembut, dan efek
hover naik di tiap kartu. Rencana lengkap, aturan skill, dan kritik
diri ada di docs/08-frontend-design-skill.md.

## Fitur
1. Beranda dengan ringkasan jumlah premis.
2. Konsultasi: checklist 55 gejala dikelompokkan per kerusakan, hasil
   terurut CF, solusi, estimasi biaya.
3. Basis Pengetahuan: tabel gejala, kerusakan, relasi, dan rule.
4. Admin: login env, CRUD gejala, kerusakan, relasi dan CF, riwayat konsultasi.
5. API diagnosa: POST /api/diagnose.

## Referensi
Prihatin dan Purnomo (2016), Noviardi (2022), Arhami (2005),
Shortliffe dan Buchanan (1975). Rincian lengkap ada di README.md.
