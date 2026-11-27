# 02 - Basis Pengetahuan
55 gejala unik, 14 kerusakan, 55 pasangan premis, 69 entri aturan (14 aturan Forward Chaining + 55 aturan CF atomik). Semua angka di atas 45.
Nilai CF dan estimasi biaya adalah estimasi awal yang wajib divalidasi teknisi, bukan hasil wawancara pakar. Gejala G46 ditandai sebagai kandidat validasi teknisi.
## Tabel Gejala (55)

| Kode | Gejala |
|---|---|
| G01 | Baterai cepat habis / boros |
| G02 | Baterai kembung |
| G03 | HP mati saat baterai masih 20-30 persen |
| G04 | HP panas saat dicharge |
| G05 | Baterai tidak terisi penuh |
| G06 | Layar blank / hitam tapi HP bergetar |
| G07 | Garis pada layar |
| G08 | Layar berkedip |
| G09 | Layar hanya terlihat saat disorot cahaya |
| G10 | Sentuhan tidak respons di sebagian layar |
| G11 | Warna layar pudar |
| G12 | Touchscreen tidak respons sama sekali |
| G13 | Respons sentuhan tertunda |
| G14 | Sentuhan loncat (ghost touch) |
| G15 | Sebagian area layar tidak bisa disentuh |
| G16 | Speaker tidak berbunyi |
| G17 | Suara kecil / pecah |
| G18 | Suara hanya keluar lewat earphone |
| G19 | Speaker berdengung |
| G20 | Lawan bicara tidak mendengar suara |
| G21 | Suara putus-putus saat telepon |
| G22 | Perekam suara tidak merekam |
| G23 | Kamera depan tidak berfungsi |
| G24 | Kamera belakang tidak berfungsi |
| G25 | Hasil foto buram / berbintik |
| G26 | Aplikasi kamera force close |
| G27 | SIM tidak terbaca |
| G28 | Sinyal hilang |
| G29 | Sinyal lemah padahal di area bagus |
| G30 | Charger tidak masuk |
| G31 | Harus digoyang agar mengisi |
| G32 | Port longgar |
| G33 | HP hanya mengisi dengan charger tertentu |
| G34 | WiFi tidak bisa diaktifkan |
| G35 | WiFi terputus-putus |
| G36 | Tidak menemukan jaringan WiFi |
| G37 | Bluetooth tidak bisa diaktifkan |
| G38 | Tidak menemukan perangkat Bluetooth |
| G39 | Koneksi Bluetooth putus |
| G40 | Auto-rotate tidak berfungsi |
| G41 | Sensor sidik jari tidak merespons |
| G42 | Layar tidak mati saat telepon ditempel ke telinga |
| G43 | Tombol power tidak berfungsi |
| G44 | Tombol volume macet |
| G45 | Vibrator tidak bergetar |
| G46 | Tombol harus ditekan keras agar berfungsi |
| G47 | HP bootloop / restart sendiri |
| G48 | Aplikasi sering force close |
| G49 | HP lemot setelah update |
| G50 | Memori penuh padahal sedikit aplikasi |
| G51 | HP panas saat idle |
| G52 | HP mati total |
| G53 | HP panas berlebih |
| G54 | HP hanya hidup saat dicharge |
| G55 | HP mati mendadak saat dipakai |

## Tabel Kerusakan (14)

| Kode | Kerusakan | Solusi | Estimasi Biaya Awal (Rp) |
|---|---|---|---|
| K01 | Kerusakan baterai | Ganti baterai original / berkualitas, cek konektor baterai. | 150,000 - 350,000 |
| K02 | Kerusakan LCD / display | Ganti LCD, cek fleksibel LCD. | 300,000 - 900,000 |
| K03 | Kerusakan touchscreen | Ganti touchscreen / LCD set, kalibrasi ulang. | 250,000 - 700,000 |
| K04 | Kerusakan speaker / audio | Bersihkan / ganti speaker, cek IC audio. | 100,000 - 300,000 |
| K05 | Kerusakan mikrofon | Bersihkan / ganti mikrofon. | 100,000 - 250,000 |
| K06 | Kerusakan kamera | Ganti modul kamera, cek fleksibel kamera. | 200,000 - 600,000 |
| K07 | Kerusakan konektor SIM / sinyal | Ganti konektor SIM, cek IC sinyal. | 150,000 - 400,000 |
| K08 | Kerusakan port USB / charging | Ganti konektor charge / port USB. | 150,000 - 350,000 |
| K09 | Kerusakan WiFi | Reset pengaturan jaringan, cek IC WiFi. | 150,000 - 400,000 |
| K10 | Kerusakan Bluetooth | Reset pengaturan, cek IC Bluetooth. | 150,000 - 400,000 |
| K11 | Kerusakan sensor | Kalibrasi sensor, ganti sensor. | 150,000 - 400,000 |
| K12 | Kerusakan tombol dan vibrator | Ganti tombol fleksibel / motor vibrator. | 100,000 - 250,000 |
| K13 | Kerusakan software / bootloop | Factory reset / flash ulang, hapus aplikasi bermasalah. | 50,000 - 200,000 |
| K14 | Kerusakan mainboard / IC power dan overheat | Perbaikan / ganti IC power, cek mainboard di teknisi. | 300,000 - 800,000 |

## Tabel Relasi Gejala-Kerusakan dengan CF (55)

| Gejala | Kerusakan | CF |
|---|---|---|
| G01 | K01 | 0.7 |
| G02 | K01 | 0.9 |
| G03 | K01 | 0.8 |
| G04 | K01 | 0.6 |
| G05 | K01 | 0.7 |
| G06 | K02 | 0.8 |
| G07 | K02 | 0.8 |
| G08 | K02 | 0.6 |
| G09 | K02 | 0.9 |
| G10 | K02 | 0.7 |
| G11 | K02 | 0.6 |
| G12 | K03 | 0.8 |
| G13 | K03 | 0.6 |
| G14 | K03 | 0.8 |
| G15 | K03 | 0.7 |
| G16 | K04 | 0.8 |
| G17 | K04 | 0.7 |
| G18 | K04 | 0.8 |
| G19 | K04 | 0.6 |
| G20 | K05 | 0.8 |
| G21 | K05 | 0.6 |
| G22 | K05 | 0.7 |
| G23 | K06 | 0.8 |
| G24 | K06 | 0.8 |
| G25 | K06 | 0.6 |
| G26 | K06 | 0.6 |
| G27 | K07 | 0.8 |
| G28 | K07 | 0.7 |
| G29 | K07 | 0.6 |
| G30 | K08 | 0.8 |
| G31 | K08 | 0.9 |
| G32 | K08 | 0.8 |
| G33 | K08 | 0.6 |
| G34 | K09 | 0.8 |
| G35 | K09 | 0.6 |
| G36 | K09 | 0.7 |
| G37 | K10 | 0.8 |
| G38 | K10 | 0.7 |
| G39 | K10 | 0.6 |
| G40 | K11 | 0.7 |
| G41 | K11 | 0.8 |
| G42 | K11 | 0.7 |
| G43 | K12 | 0.8 |
| G44 | K12 | 0.7 |
| G45 | K12 | 0.8 |
| G46 | K12 | 0.6 |
| G47 | K13 | 0.9 |
| G48 | K13 | 0.6 |
| G49 | K13 | 0.6 |
| G50 | K13 | 0.6 |
| G51 | K13 | 0.6 |
| G52 | K14 | 0.8 |
| G53 | K14 | 0.7 |
| G54 | K14 | 0.8 |
| G55 | K14 | 0.7 |

## Hitungan premis

- Gejala unik: 55
- Pasangan premis: 55
- Aturan Forward Chaining: 14
- Aturan CF atomik: 55
- Total entri aturan: 69
