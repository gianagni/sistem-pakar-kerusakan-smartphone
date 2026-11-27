# Sistem Pakar Diagnosa Kerusakan Smartphone Android
## Spesifikasi untuk Kiro Web (app.kiro.dev)

- Judul: Sistem Pakar Diagnosa Kerusakan Smartphone Android Menggunakan Metode Forward Chaining dan Certainty Factor Berbasis Web
- Stack yang sudah disetujui Dito: Next.js App Router + TypeScript, Tailwind CSS, PostgreSQL + Drizzle ORM, Docker Compose (app + postgres:16-alpine), tanpa AI eksternal, tanpa API berbayar
- Metode: Forward Chaining sebagai mesin inferensi utama, Certainty Factor untuk ketidakpastian. Rumus gabungan: CFcombine = CF1 + CF2 x (1 - CF1). Tampilkan kerusakan dengan CF tertinggi, dengan ambang minimal CF 0,6 atau minimal 2 gejala terpenuhi.
- Bahasa antarmuka: Bahasa Indonesia
- Repo tujuan (jangan connect GitHub di Kiro): gianagni/sistem-pakar-kerusakan-smartphone. Kiro bekerja tanpa koneksi GitHub. Push ke GitHub dilakukan terpisah oleh Muse memakai akun gianagni.
- Referensi utama: Prihatin dan Purnomo (2016), Teknomatika Vol.8 No.2, 54 gejala / 16 kerusakan; Noviardi (2022), SATIN Vol.8 No.1, Forward Chaining + Certainty Factor; Arhami (2005), Konsep Dasar Sistem Pakar.

## Aturan hitung premis (harus lolos semua)
- Gejala unik: 55 (G01-G55)
- Pasangan premis: 55
- Aturan: 14 aturan gabungan Forward Chaining (1 per kerusakan) + 55 aturan CF atomik (1 per pasangan gejala-kerusakan) = 69 entri aturan
- Semua angka di atas 45.

## Daftar kerusakan, gejala, dan nilai CF awal
Nilai CF di bawah ini adalah estimasi awal untuk tugas kuliah, bukan klaim pakar. Wajib ditandai di README dan di halaman admin sebagai nilai awal yang harus divalidasi teknisi. Jangan klaim nilai ini berasal dari wawancara teknisi.

### K01 Kerusakan baterai (5 gejala)
- G01 Baterai cepat habis / boros, CF 0,7
- G02 Baterai kembung, CF 0,9
- G03 HP mati saat baterai masih 20-30 persen, CF 0,8
- G04 HP panas saat dicharge, CF 0,6
- G05 Baterai tidak terisi penuh, CF 0,7
- Solusi: ganti baterai original / berkualitas, cek konektor baterai. Estimasi awal: Rp150.000-Rp350.000

### K02 Kerusakan LCD / display (6 gejala)
- G06 Layar blank / hitam tapi HP bergetar, CF 0,8
- G07 Garis pada layar, CF 0,8
- G08 Layar berkedip, CF 0,6
- G09 Layar hanya terlihat saat disorot cahaya, CF 0,9
- G10 Sentuhan tidak respons di sebagian layar, CF 0,7
- G11 Warna layar pudar, CF 0,6
- Solusi: ganti LCD, cek fleksibel LCD. Estimasi awal: Rp300.000-Rp900.000

### K03 Kerusakan touchscreen (4 gejala)
- G12 Touchscreen tidak respons sama sekali, CF 0,8
- G13 Respons sentuhan tertunda, CF 0,6
- G14 Sentuhan loncat (ghost touch), CF 0,8
- G15 Sebagian area layar tidak bisa disentuh, CF 0,7
- Solusi: ganti touchscreen / LCD set, kalibrasi ulang. Estimasi awal: Rp250.000-Rp700.000

### K04 Kerusakan speaker / audio (4 gejala)
- G16 Speaker tidak berbunyi, CF 0,8
- G17 Suara kecil / pecah, CF 0,7
- G18 Suara hanya keluar lewat earphone, CF 0,8
- G19 Speaker berdengung, CF 0,6
- Solusi: bersihkan / ganti speaker, cek IC audio. Estimasi awal: Rp100.000-Rp300.000

### K05 Kerusakan mikrofon (3 gejala)
- G20 Lawan bicara tidak mendengar suara, CF 0,8
- G21 Suara putus-putus saat telepon, CF 0,6
- G22 Perekam suara tidak merekam, CF 0,7
- Solusi: bersihkan / ganti mikrofon. Estimasi awal: Rp100.000-Rp250.000

### K06 Kerusakan kamera (4 gejala)
- G23 Kamera depan tidak berfungsi, CF 0,8
- G24 Kamera belakang tidak berfungsi, CF 0,8
- G25 Hasil foto buram / berbintik, CF 0,6
- G26 Aplikasi kamera force close, CF 0,6
- Solusi: ganti modul kamera, cek fleksibel kamera. Estimasi awal: Rp200.000-Rp600.000

### K07 Kerusakan konektor SIM / sinyal (3 gejala)
- G27 SIM tidak terbaca, CF 0,8
- G28 Sinyal hilang, CF 0,7
- G29 Sinyal lemah padahal di area bagus, CF 0,6
- Solusi: ganti konektor SIM, cek IC sinyal. Estimasi awal: Rp150.000-Rp400.000

### K08 Kerusakan port USB / charging (4 gejala)
- G30 Charger tidak masuk, CF 0,8
- G31 Harus digoyang agar mengisi, CF 0,9
- G32 Port longgar, CF 0,8
- G33 HP hanya mengisi dengan charger tertentu, CF 0,6
- Solusi: ganti konektor charge / port USB. Estimasi awal: Rp150.000-Rp350.000

### K09 Kerusakan WiFi (3 gejala)
- G34 WiFi tidak bisa diaktifkan, CF 0,8
- G35 WiFi terputus-putus, CF 0,6
- G36 Tidak menemukan jaringan WiFi, CF 0,7
- Solusi: reset pengaturan jaringan, cek IC WiFi. Estimasi awal: Rp150.000-Rp400.000

### K10 Kerusakan Bluetooth (3 gejala)
- G37 Bluetooth tidak bisa diaktifkan, CF 0,8
- G38 Tidak menemukan perangkat Bluetooth, CF 0,7
- G39 Koneksi Bluetooth putus, CF 0,6
- Solusi: reset pengaturan, cek IC Bluetooth. Estimasi awal: Rp150.000-Rp400.000

### K11 Kerusakan sensor (3 gejala)
- G40 Auto-rotate tidak berfungsi, CF 0,7
- G41 Sensor sidik jari tidak merespons, CF 0,8
- G42 Layar tidak mati saat telepon ditempel ke telinga, CF 0,7
- Solusi: kalibrasi sensor, ganti sensor. Estimasi awal: Rp150.000-Rp400.000

### K12 Kerusakan tombol dan vibrator (4 gejala)
- G43 Tombol power tidak berfungsi, CF 0,8
- G44 Tombol volume macet, CF 0,7
- G45 Vibrator tidak bergetar, CF 0,8
- G46 Tombol harus ditekan keras agar berfungsi, CF 0,6
- Catatan: G46 adalah gejala keempat tambahan untuk melengkapi K12, ditandai di kode sebagai kandidat validasi teknisi.
- Solusi: ganti tombol fleksibel / motor vibrator. Estimasi awal: Rp100.000-Rp250.000

### K13 Kerusakan software / bootloop (5 gejala)
- G47 HP bootloop / restart sendiri, CF 0,9
- G48 Aplikasi sering force close, CF 0,6
- G49 HP lemot setelah update, CF 0,6
- G50 Memori penuh padahal sedikit aplikasi, CF 0,6
- G51 HP panas saat idle, CF 0,6
- Solusi: factory reset / flash ulang, hapus aplikasi bermasalah. Estimasi awal: Rp50.000-Rp200.000

### K14 Kerusakan mainboard / IC power dan overheat (4 gejala)
- G52 HP mati total, CF 0,8
- G53 HP panas berlebih, CF 0,7
- G54 HP hanya hidup saat dicharge, CF 0,8
- G55 HP mati mendadak saat dipakai, CF 0,7
- Solusi: perbaikan / ganti IC power, cek mainboard di teknisi. Estimasi awal: Rp300.000-Rp800.000

## Contoh rule
- R-K02: IF G06 (0,8) AND G09 (0,9) THEN Kerusakan LCD. CF gabungan dihitung dari CF tiap gejala yang dipilih pengguna.
- R-K01: IF G02 (0,9) AND G03 (0,8) THEN Kerusakan baterai.
- R-K13: IF G47 (0,9) AND G48 (0,6) THEN Kerusakan software.
- Aturan CF atomik: IF Gxx THEN Kyy (CF pakar), satu per pasangan di atas, total 55.

## Skema database (Drizzle + PostgreSQL)
- symptoms: id (G01-G55), code, name, created_at
- damages: id (K01-K14), code, name, solution, cost_min, cost_max
- symptom_damage: id, symptom_code, damage_code, cf_value (decimal 0-1)
- consultations: id, selected_symptom_codes (json), result_damage_code, result_cf, created_at
- admin_users: id, username, password_hash (satu akun admin dari env, jangan seed password lemah di repo)
- Seed semua data di atas dari file seed, bukan dari input manual.

## Halaman dan fitur yang harus ada
1. Halaman utama: penjelasan singkat, tombol Mulai Konsultasi.
2. Halaman konsultasi: checklist semua 55 gejala, dikelompokkan per kerusakan agar mudah dibaca, tombol Diagnosa. Hasil: daftar kerusakan terurut dari CF tertinggi, tampilkan CF dalam persen, gejala yang cocok, solusi, estimasi biaya. Jika tidak ada gejala yang dipilih, tampilkan pesan untuk memilih minimal 1 gejala. Jika CF tertinggi di bawah 0,6, tampilkan peringatan hasil tidak meyakinkan dan sarankan ke teknisi.
3. Halaman admin: login sederhana satu akun admin, CRUD gejala, CRUD kerusakan, CRUD relasi dan nilai CF, lihat riwayat konsultasi.
4. Halaman basis pengetahuan: tabel gejala, tabel kerusakan, tabel relasi dan rule, supaya dosen bisa memeriksa jumlah premis (55 gejala, 55 pasangan, 69 entri aturan).
5. README.md: cara jalanin dengan Docker Compose, cara jalanin lokal tanpa Docker, cara login admin, dan catatan jujur bahwa nilai CF dan estimasi biaya adalah nilai awal yang harus divalidasi teknisi.

## Definisi selesai (definition of done)
- `npm run build` lolos tanpa error TypeScript.
- `docker compose up --build` jalan, app di localhost:3000, database ter-seed 55 gejala, 14 kerusakan, 55 relasi.
- Konsultasi dengan gejala K01 lengkap menghasilkan Kerusakan baterai sebagai hasil teratas.
- Konsultasi dengan gejala K02 lengkap menghasilkan Kerusakan LCD sebagai hasil teratas.
- Semua menu bisa dibuka, tidak ada halaman 404 yang tidak disengaja.
- Tidak ada secret, password, atau API key di repo. Gunakan .env.example saja.
- Jangan connect GitHub di Kiro. Jangan buat repo GitHub dari Kiro.

## Prompt singkat untuk Kiro Web
Bangun aplikasi web sistem pakar diagnosa kerusakan smartphone Android sesuai spesifikasi di file ini. Stack: Next.js App Router + TypeScript, Tailwind CSS, PostgreSQL + Drizzle ORM, Docker Compose. Metode: Forward Chaining + Certainty Factor. Data: 55 gejala, 14 kerusakan, 55 relasi dengan nilai CF, 69 entri aturan. Buat halaman konsultasi checklist gejala, halaman hasil dengan CF tertinggi, halaman admin CRUD, halaman basis pengetahuan, dan seed database lengkap. Verifikasi dengan npm run build dan docker compose up.
