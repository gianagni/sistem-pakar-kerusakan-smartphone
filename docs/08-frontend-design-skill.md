# 08 - Skill Frontend Design (Anthropic) dan Ikon Lucide

Status: DITERAPKAN pada 26 November 2026. Skill dipakai sebagai panduan
keputusan desain, bukan sebagai paket npm. Tidak ada library komponen
yang dipasang sebagai pengganti skill.

## Sumber skill

- Repo: https://github.com/anthropics/skills
- File skill: https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md
- Jalur di repo: `skills/frontend-design/SKILL.md`
- Nama skill: `frontend-design`
- Deskripsi (frontmatter): "Guidance for distinctive, intentional visual
  design when building new UI or reshaping an existing one. Helps with
  aesthetic direction, typography, and making choices that don't read as
  templated defaults."
- Lisensi: "Complete terms in LICENSE.txt" (skill lain di repo yang sama
  berlisensi Apache-2.0; lisensi tiap skill ada di file LICENSE.txt-nya).
- Cara pasang resmi (untuk Claude Code, bukan untuk aplikasi ini):
  `npx skills add anthropics/skills --skill frontend-design`
- Dicek: 26 November 2026. Isi SKILL.md dibaca penuh dari GitHub pada
  tanggal itu (128 baris). Menurut catatan Skills Docs, repo terakhir
  di-push 16 November 2026; menurut SkillHub, SKILL.md terakhir diubah
  20 Oktober 2026.

## Inti aturan skill (ringkasan, bukan salinan penuh)

1. Bersikap seperti design lead di studio desain: setiap klien punya
   identitas visual yang berbeda dan tidak tertukar dengan yang lain.
   Buat pilihan yang disengaja dan berpendapat soal palet, tipografi,
   dan layout yang spesifik untuk brief ini. Berani mengambil risiko
   estetika bila beralasan.
2. Dasarkan desain pada materi pokok (subject matter). Kenali satu
   subjek konkret, audiens, dan pekerjaan utama desain, lalu ambil
   pilihan visual dari dunia subjek itu, bukan dari default generik.
3. Hero adalah hal pertama yang dilihat. Buka dengan hal yang paling
   khas dari dunia subjek, dalam bentuk yang paling cocok. Angka besar
   dengan label kecil dan aksen gradien adalah treatment default, jadi
   pakai hanya bila memang paling cocok.
4. Tipografi membawa kepribadian halaman. Satu atau dua typeface, dan
   bila dua, harus jelas berbeda. Pilih typeface dengan sengaja, bukan
   keluarga default. Skala tipe yang jelas, baris kurang dari 80
   karakter.
5. Hindari penanda tipografi khas halaman hasil generate: memberi aksen
   pada satu kata saja di headline, label huruf besar semua (all caps),
   dan label tipografi yang tidak perlu di atas konten.
6. Struktur visual adalah informasi. Garis, border, penomoran, dan
   pembagi harus mengkodekan sesuatu tentang konten, bukan hiasan.
   Penomoran (01 / 02 / 03) hanya cocok bila kontennya memang urutan,
   seperti langkah atau timeline.
7. Gerakan non-interaktif dipakai hemat dan disengaja: satu momen
   terorkestrasi, bukan fade-and-slide-up di tiap section dan transisi
   hover di tiap kartu. Gerakan yang menjawab aksi pengguna
   (membuka, mengembang, mengonfirmasi) boleh, bila menunjukkan apa
   yang berubah.
8. Kata-kata adalah isi desain, bukan hiasan. Tulis dari sudut pandang
   pengguna akhir, dengan kata kerja aktif, kalimat yang menjelaskan
   apa yang terjadi bila tombol dipakai, dan nama aksi yang sama di
   seluruh alur.
9. Proses dua langkah: pertama buat rencana desain singkat (warna 4-6
   nilai hex bernama, typeface dan perannya, konsep layout, prinsip),
   lalu tinjau rencana itu terhadap brief sebelum menulis kode. Bila
   ada bagian yang terbaca seperti default generik untuk halaman
   sejenis, revisi bagian itu dan catat apa yang diubah dan kenapa.
10. Hemat keberanian di satu tempat. Satu elemen yang mudah diingat,
    sisanya tenang dan disiplin. Lantai kualitas: responsif sampai
    mobile, fokus keyboard terlihat, reduced motion dihormati, kontras
    aksesibel, palet harmonis.
11. Ciri-ciri desain AI yang dikalibrasi skill ini (dihindari bila
    bukan pilihan yang disengaja): latar krem hangat (#F4F1EA) dengan
    serif display dan aksen terakota (#D97757); latar hampir hitam
    dengan satu aksen hijau asam atau vermilion; layout koran dengan
    garis rambut, radius nol, dan kolom padat; "SaaS-card kit", konten
    dipotong ke kartu-kartu membulat identik dengan satu radius dan
    bayangan lembut yang sama; label eyebrow ALL-CAPS di atas tiap
    heading; string meta yang digabung titik tengah ('A · B · C');
    label 'WORD — fragment' dengan em dash; hitam yang ditint
    (#0B0B0B, #111) sebagai pengganti hitam; monospace untuk label
    data kecil; dan '→' di akhir teks tautan dan tombol.

## Rencana desain untuk aplikasi ini (dibuat sebelum menulis kode)

- Subjek: meja kerja teknisi HP. Bukan klinik (referensi Pinterest
  hanya dipakai strukturnya), bukan dashboard SaaS, bukan koran.
  Dunia subjeknya: komponen HP disortir di baki, meja kerja gelap,
  dan satu angka ukur yang menentukan keputusan.
- Audiens: pengguna HP yang bingung dan dosen pengampu yang menilai.
  Pekerjaan utama halaman: menjawab "HP kamu kenapa?" secepat
  mungkin, lalu menunjukkan seberapa yakin jawabannya.
- Warna (6 nilai bernama):
  - Bench navy #151530, meja kerja dan sidebar.
  - Paper #eef0f7, latar halaman (abu kebiruan yang dingin, bukan
    krem hangat).
  - Ink #0f172a, teks utama.
  - Signal pink #fce7f3 dengan teks #9d174d, satu-satunya aksen
    hangat, dipakai hemat.
  - Line #dbe0ec, garis pemisah sebagai ganti bayangan.
  - Pastel per kerusakan (lihat src/lib/theme.ts), sebagai kode
    kategori, satu warna per baki komponen.
- Tipografi: Space Grotesk untuk judul (geometris, karakter teknis)
  dan Inter untuk isi (netral, mudah dibaca). Keduanya lewat
  next/font/google, dengan fallback system-ui bila font tidak
  terunduh. Judul memakai bobot tebal dan tracking rapat; isi 16px
  dengan line-height 1,65 dan baris dibatasi 68 karakter.
- Layout: rata kiri, bukan rata tengah. Hero adalah panel navy
  penuh, bukan kartu putih. Angka premis (55 / 14 / 55 / 69)
  ditampilkan sebagai baris buku besar dengan garis pemisah, bukan
  sebagai pahlawan statistik, karena angka itu adalah tesis akademik
  tugas ini (premis di atas 45) dan memang harus terlihat, tetapi
  bukan hal pertama yang dibaca.
- Prinsip: struktur adalah informasi. Warna pastel mengkodekan
  kategori kerusakan; strip warna di sisi kiri kartu hasil
  mengkodekan kategori yang sama; garis pemisah mengelompokkan
  konten; angka CF besar hanya ada di satu tempat.

## Yang diubah dari UI sebelumnya

- Panel hero beranda dari kartu putih menjadi panel navy, dengan
  pertanyaan "HP kamu kenapa?" sebagai hal pertama yang dibaca.
  Label eyebrow all-caps "SISTEM PAKAR · FORWARD CHAINING + CERTAINTY
  FACTOR" dihapus.
- Angka premis dari 4 tile pastel menjadi baris buku besar dengan
  garis pemisah di dalam panel navy.
- Tile kerusakan: bayangan dan efek naik saat hover dihapus, diganti
  border yang menggelap saat hover. Meta "K01 · 5 gejala" (titik
  tengah) diganti "K01, 5 gejala" (koma).
- "Cara memakai": dari kartu putih dengan lingkaran bernomor pink
  menjadi daftar bergaris dengan nomor biasa. Penomoran dipertahankan
  karena ini memang urutan langkah yang nyata.
- Sidebar: label "MENU" all-caps di atas navigasi dihapus, karena
  navigasi sudah jelas tanpa label. Logo plus diganti ikon kunci
  inggris (Wrench) dari Lucide, sesuai dunia bengkel.
- Konsultasi: kartu grup dari rounded-3xl dengan bayangan menjadi
  rounded-2xl dengan border. Judul grup "K01 - Kerusakan baterai"
  menjadi nama kerusakan saja, dengan kode dan jumlah gejala di baris
  kecil berkoma. Kode gejala di checkbox tidak lagi monospace.
- Kartu hasil: hasil teratas menjadi panel navy dengan angka CF
  sebesar 4xl dan label "Hasil paling cocok". Ini satu-satunya tempat
  yang berani, sesuai aturan "hemat keberanian di satu tempat".
  Hasil lain menjadi kartu putih ber-border dengan strip warna
  kategori di sisi kiri, bukan header pastel penuh.
- Basis Pengetahuan: tile statistik menjadi baris buku besar;
  section dari kartu berbayang menjadi kartu ber-border. Tabel
  tetap memakai monospace untuk kode, karena di tabel kode adalah
  data tabular, bukan label hiasan.
- Admin: tab dari tombol berbayang menjadi tombol ber-border.
- globals.css: skala tipe yang disengaja, batas lebar baris 68
  karakter, fokus keyboard yang terlihat (outline pink 3px), warna
  seleksi pink, dan reduced motion yang dihormati.

## Yang sengaja TIDAK diubah

- Struktur referensi Pinterest yang sudah disetujui Dito: sidebar
  navy, tile pastel per kerusakan, judul "HP kamu kenapa?", dan
  kartu hasil. Skill dipakai untuk mempertajam, bukan untuk
  mengganti arah yang sudah disetujui.
- Data, logika inferensi, API, skema database, dan jumlah premis
  (55 gejala, 14 kerusakan, 55 relasi, 69 entri aturan).
- Tile pastel tetap dipakai, walaupun "kartu-kartu membulat" adalah
  salah satu ciri yang dikalibrasi skill. Alasannya: warna pastel di
  sini mengkodekan kategori kerusakan (struktur adalah informasi),
  dan Dito sudah menyetujui gaya ini dari referensi Pinterest.

## Kritik diri (sesuai proses skill)

- Sisa yang masih generik: grid tile 2-4 kolom masih menyerupai
  pola dashboard yang umum. Ini diterima karena grid adalah cara
  paling jelas untuk 14 kategori, dan pembedanya adalah warna
  kategori, ikon per kerusakan, dan panel hero navy.
- Tidak ada animasi masuk (fade/slide) di halaman mana pun, sesuai
  aturan gerakan hemat. Satu-satunya gerakan adalah perubahan
  border saat hover dan gulir halus ke anchor kerusakan.

## Revamp 27 November 2026: motion, ikon lucu, dan hierarchy

Dito menilai screenshot sebelumnya kurang keren dan meminta website
yang niat: ada motion yang menarik dan ikon yang lucu. Revamp ini
menjawab itu, dengan hierarchy yang rapi sebagai prioritas (tambahan
Dito di hari yang sama: hierarchy sebelumnya berantakan).

### Perbaikan kapitalisasi (bug)

`damageShortName` dulu hanya membuang kata "Kerusakan" dari nama di
data, sehingga tile jadi huruf kecil acak ("baterai", "touchscreen",
"speaker / audio"). Sekarang ada pemetaan eksplisit
`DAMAGE_SHORT_NAME` di src/lib/theme.ts: Baterai, LCD / Display,
Touchscreen, Speaker / Audio, Mikrofon, Kamera, Konektor SIM /
Sinyal, Port USB / Charging, WiFi, Bluetooth, Sensor, Tombol dan
Vibrator, Software / Bootloop, Mainboard / IC Power dan Overheat.
Judul grup konsultasi dan kartu hasil memakai `damageDisplayName`
("Kerusakan Baterai", dst) supaya konsisten juga.

### Hierarchy yang dirapikan

- Satu hal utama per layar. Di beranda, yang paling besar dan paling
  jelas hanya H1 "HP kamu kenapa?" (text-5xl / 6xl) dan CTA Mulai
  Konsultasi. Angka 55 / 14 / 55 / 69 yang dulu setinggi judul
  sekarang jadi satu baris kecil redup di bawah CTA.
- Skala tipe yang jelas: H1 5xl-6xl, H2 section 2xl, judul grup
  konsultasi text-base, isi text-sm, meta text-xs paling redup.
  Tidak ada dua elemen yang ukurannya mirip tapi perannya beda.
- Spacing berirama dan konsisten: beranda space-y-12, konsultasi
  space-y-8, antar grup 1,5rem, antar tile gap-4. Grup yang
  berhubungan didekatkan, grup yang beda dijauhkan.
- Urutan baca jelas atas ke bawah, kiri ke kanan: hero -> grid tile
  -> Cara Memakai; di Konsultasi: judul -> grup checklist -> bar
  Diagnosa menempel -> hasil diagnosa. Bar Diagnosa menempel di
  bawah (sticky) supaya CTA selalu terlihat, dan hasil diagnosa
  menggulir otomatis ke layar setelah dihitung, jadi tidak tenggelam
  di antara checklist.
- Sidebar: pil aktif meluncur (layoutId) dari satu menu ke menu lain,
  bukan sekadar ganti warna.

### Motion (framer-motion 14.14.0)

Paket `framer-motion` dipasang (cocok dengan Next.js 15 + React 19).
Gerak dipakai hemat dan beda-beda per tempat, bukan fade/slide yang
sama di tiap section:
- Hero: masuk bertahap (Reveal), glow berdenyut pelan (CSS).
- Grid tile beranda: staggered saat load (jeda 0,035 detik per tile),
  hover spring naik 5px, tap mengecil 0,97.
- Ikon: goyang kecil (wiggle keyframe) saat tile di-hover; ikon di
  hero melayang dengan kecepatan berbeda (float 5 detik dan 7 detik).
- Sidebar: pil aktif meluncur dengan spring; logo kunci inggris
  goyang saat hover; kartu maskot HP di bawah sidebar melayang pelan.
- Checkbox: pop kecil saat gejala dipilih (keyframes pop-in).
- Tombol Diagnosa: press micro-interaction (whileTap 0,98) dan
  spinner saat menghitung.
- Hasil diagnosa: kartu teratas masuk dengan spring, angka CF
  menghitung naik 0 ke target dalam 0,9 detik (ease-out cubic);
  hasil lain masuk bertahap. Angka CF adalah satu-satunya angka yang
  bergerak, karena inilah hasil ukur terpenting.
- Reduced motion: semua animasi framer-motion dicek dengan
  useReducedMotion, dan globals.css mematikan semua transition /
  animation bila prefers-reduced-motion aktif.
- Perbaikan saat verifikasi: `Reveal` awalnya memakai `whileInView`,
  dan screenshot headless menangkap hero dan tile masih kosong
  (opacity 0) karena deteksi viewport telat. Diubah ke `animate`
  saat mount, supaya konten di atas lipatan langsung tampil begitu
  halaman dimuat. Screenshot akhir diambil ulang dengan Playwright
  (jeda nyata 2,5-3 detik setelah load) dan semua tile sudah tampil.

### Ikon lucu (tetap Lucide, tanpa library baru)

Tidak ada library ikon baru. Ikon Lucide yang sudah ada diberi
sentuhan lucu: lingkaran putih dengan cincin lembut (box-shadow ring
putih + bayangan halus) di tiap tile, header grup, dan kartu hasil.
Maskot: HP (Smartphone) di lingkaran pink melayang di hero, ditemani
Wrench, BatteryCharging, dan Sparkles yang melayang lebih pelan;
kartu kecil di bawah sidebar berisi HP melayang dan teks "HP kamu
bisa diselamatkan". Tidak ada gambar eksternal, tidak ada emoji
sebagai ikon UI. Pemetaan 14 kerusakan tetap sama (lihat bawah).

## Ikon Lucide (keputusan final Dito, 26 November 2026)

- Dito memilih Lucide saja dari 23 library yang diriset
  (lihat docs/07-library-ikon.md). Tabler dan Hugeicons TIDAK
  dipasang.
- Paket: `lucide-react` versi 1.81.0, dipasang dengan
  `npm install lucide-react`. Lisensi ISC (ikon yang berasal dari
  Feather tetap MIT). Satu gaya outline, grid 24px, tree-shakeable.
- Pemetaan kerusakan (src/components/DamageIcon.tsx):
  K01 Battery, K02 Monitor, K03 Fingerprint, K04 Volume2,
  K05 Mic, K06 Camera, K07 Signal, K08 PlugZap, K09 Wifi,
  K10 Bluetooth, K11 Gauge, K12 CircleDot, K13 RefreshCw, K14 Cpu.
- Navigasi (src/components/Sidebar.tsx): Beranda Home, Konsultasi
  Stethoscope, Basis Pengetahuan BookOpen, Admin Settings. Logo
  memakai Wrench.
- Ikon inline SVG lama dihapus dari DamageIcon.tsx dan Sidebar.tsx.
  Tidak ada lagi SVG buatan tangan di komponen itu.
