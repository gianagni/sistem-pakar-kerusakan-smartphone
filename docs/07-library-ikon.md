# 07 - Library Ikon: Riset dan Perbandingan

Status: DIPUTUSKAN DAN DIPASANG. Dito memilih Lucide saja pada
26 November 2026 (keputusan final). `lucide-react` 1.81.0 dipasang
dengan `npm install lucide-react` pada tanggal yang sama. Tabler dan
Hugeicons TIDAK dipasang. Ikon inline SVG lama di DamageIcon.tsx dan
Sidebar.tsx diganti ikon Lucide; pemetaan lengkap ada di
docs/08-frontend-design-skill.md.
Tanggal riset: 26 November 2026.
Proyek: Sistem Pakar Diagnosa Kerusakan Smartphone Android, Next.js 15 App Router + TypeScript + Tailwind CSS 3, React 19.
Kebutuhan proyek ini: ikon garis (outline) yang konsisten untuk 14 kerusakan (baterai, LCD, touchscreen, speaker, mikrofon, kamera, SIM/sinyal, USB/charging, WiFi, Bluetooth, sensor, tombol/vibrator, software/bootloop, mainboard), navigasi (Beranda, Konsultasi, Basis Pengetahuan, Admin), dan tombol admin. Ikon harus berupa komponen React yang tree-shakeable, cocok dengan Tailwind (warna lewat `currentColor`, ukuran lewat class), dan lisensinya aman dipakai di tugas kuliah tanpa biaya dan tanpa atribusi yang tampil di UI.

Catatan soal angka: jumlah ikon berubah tiap rilis dan tiap sumber menghitung dengan cara berbeda (nama unik, file SVG, atau semua gaya digabung). Angka di bawah adalah angka yang ditemukan pada 26 November 2026 dari repo GitHub dan perbandingan yang dikutip, jadi anggap sebagai perkiraan, bukan angka abadi. Periksa lagi di repo sebelum memakai.

## Cara membaca tabel

- Lisensi: lisensi file ikon, bukan hanya lisensi kode. Beberapa library memakai lisensi berbeda untuk ikon, font, dan kode.
- React: paket resmi untuk React. "Komunitas" berarti paketnya bukan dari pembuat ikonnya.
- Cocok: penilaian untuk proyek ini saja, bukan penilaian umum.

## Tabel ringkas

| No | Library | GitHub | Lisensi | Jumlah ikon (perkiraan) | Paket React | Cocok buat proyek ini |
|---:|---|---|---|---|---|---|
| 1 | Lucide | https://github.com/lucide-icons/lucide | ISC (ikon dari Feather tetap MIT) | 2.098 | `lucide-react` | Ya, rekomendasi utama |
| 2 | Heroicons | https://github.com/tailwindlabs/heroicons | MIT | 324 nama, 4 gaya (1.288 file) | `@heroicons/react` | Ya, tapi kecil |
| 3 | Phosphor Icons | https://github.com/phosphor-icons/core | MIT | 1.512, 6 bobot (9.072 file) | `@phosphor-icons/react` | Ya, dengan catatan |
| 4 | Tabler Icons | https://github.com/tabler/tabler-icons | MIT | 6.563 (5.509 outline + 1.054 filled) | `@tabler/icons-react` | Ya, sangat cocok |
| 5 | Remix Icon | https://github.com/Remix-Design/RemixIcon | Remix Icon License v1.0 (sejak Jan 2026; sebelumnya Apache 2.0) | 3.200+ | `@remixicon/react` | Ya, dengan catatan lisensi |
| 6 | Feather Icons | https://github.com/feathericons/feather | MIT | 287 | `react-feather` (komunitas) | Tidak |
| 7 | Material Symbols / Material Icons | https://github.com/google/material-design-icons | Apache 2.0 | 3.800+ simbol (15.000+ file bila semua varian dihitung) | Tidak ada paket React resmi | Kurang cocok |
| 8 | Bootstrap Icons | https://github.com/twbs/icons | MIT | 2.078 | Tidak ada paket resmi; `react-bootstrap-icons` (komunitas) | Cukup |
| 9 | Font Awesome | https://github.com/FortAwesome/Font-Awesome | CC BY 4.0 (ikon), SIL OFL 1.1 (font), MIT (kode); Pro berbayar | 2.163 gratis (1.422 solid + 169 regular + 572 brand, v7.3.1) | `@fortawesome/react-fontawesome` (butuh 3 paket) | Cukup, tapi berat |
| 10 | Iconify | https://github.com/iconify/iconify | MIT (kode); lisensi ikon mengikuti tiap set | 200.000-300.000+, 200+ set | `@iconify/react` | Cocok sebagai agregator, bukan satu set |
| 11 | Simple Icons | https://github.com/simple-icons/simple-icons | CC0 1.0 (merek tetap milik pemiliknya) | 3.400+ | `simple-icons` (data, bukan komponen React) | Tidak, hanya logo brand |
| 12 | Hugeicons | https://github.com/hugeicons/hugeicons | MIT (gratis); Pro License (berbayar) | 6.000+ gratis, 60.000+ Pro (10 gaya) | `@hugeicons/react` + `@hugeicons/core-free-icons` (2 paket) | Ya, sangat cocok |
| 13 | Solar Icons | https://github.com/saoudi-h/solar-icons | Kode MIT; ikon CC BY 4.0 (atribusi wajib) | 1.451 nama, 6 gaya (8.706 file) | `@solar-icons/react` (komunitas, bukan resmi 480 Design) | Kurang cocok |
| 14 | Fluent UI System Icons | https://github.com/microsoft/fluentui-system-icons | MIT | 2.999 nama (19.900 file bila semua ukuran dihitung) | `@fluentui/react-icons` | Ya |
| 15 | Ant Design Icons | https://github.com/ant-design/ant-design-icons | MIT | 848 | `@ant-design/icons` | Ya, bila pakai Ant Design |
| 16 | Iconoir | https://github.com/iconoir-icons/iconoir | MIT | 1.383 (+288 solid = 1.671 file) | `iconoir-react` | Ya |
| 17 | Ionicons | https://github.com/ionic-team/ionicons | MIT | 1.357 file (421 nama x 3 gaya + 94 logo) | Web component `ion-icon`; `@ionic/react` | Kurang cocok |
| 18 | Material Design Icons (MDI, Pictogrammers) | https://github.com/Templarian/MaterialDesign | Apache 2.0 (ikon), MIT (kode); sebagian ikon redistribusi | 7.447 | `@mdi/react` + `@mdi/js` | Ya |
| 19 | React Icons (agregator) | https://github.com/react-icons/react-icons | MIT (paket); lisensi mengikuti tiap pack | 50.000+ (31 pack) | `react-icons` | Cocok untuk cakupan, bukan konsistensi |
| 20 | Radix Icons | https://github.com/radix-ui/icons | MIT | 318-345 | `@radix-ui/react-icons` | Tidak, terlalu kecil |
| 21 | Carbon (IBM) | https://github.com/carbon-design-system/carbon | Apache 2.0 | 2.788 | `@carbon/icons-react` | Ya, untuk gaya enterprise |
| 22 | Boxicons | https://github.com/box-icons/boxicons | v2 MIT; v3 CC BY 4.0 (ikon), SIL OFL 1.1 (font), MIT (kode); Pro berbayar | v2 1.634; v3 3.768 gratis | `@boxicons/react` (v3) | Cukup, dengan catatan lisensi |
| 23 | Octicons (Primer, GitHub) | https://github.com/primer/octicons | MIT | 929 | `@primer/octicons-react` | Kurang cocok |

## 1. Lucide

- GitHub: https://github.com/lucide-icons/lucide
- Lisensi: ISC. Ikon yang berasal dari Feather tetap membawa pemberitahuan MIT. Gratis komersial dan personal, tanpa tier berbayar.
- Jumlah ikon: 2.098 (perbandingan 20 November 2026; 2.141 pada lucide 1.55.0, Oktober 2026). Satu gaya outline, grid 24px, stroke 2px yang bisa diubah.
- React: `lucide-react`, paket resmi. Komponen React ber-type, import per ikon (`import { BatteryCharging } from "lucide-react"`), tree-shakeable, `sideEffects: false`. Next.js mengoptimalkan import `lucide-react` secara bawaan. Dipakai sebagai default oleh shadcn/ui.
- Pemeliharaan: sangat aktif, 102 rilis dalam 12 bulan sampai 20 November 2026, rilis terbaru 1.77.0 pada 20 November 2026. Unduhan `lucide-react` sekitar 143 juta per minggu (13-19 November 2026). Bintang GitHub sekitar 26.000 (26.016 saat repo dibuka 26 November 2026).
- Cocok: YA, REKOMENDASI UTAMA. Alasan: satu gaya outline yang konsisten dan cocok dengan UI Pinterest yang sudah dipakai (sidebar navy, tile pastel), semua ikon yang dibutuhkan proyek ini ada (BatteryCharging, MonitorSmartphone, Fingerprint, Volume2, Mic, Camera, Signal, PlugZap, Wifi, Bluetooth, Gauge, CircleDot, RefreshCw, Cpu, House, Stethoscope, BookOpen, Shield), instalasi satu paket, dan tidak ada atribusi yang harus tampil di UI.
- Kekurangan: hanya satu gaya outline, tidak ada varian solid/filled. Tidak ada logo brand (sengaja, Lucide menolak logo brand).

## 2. Heroicons

- GitHub: https://github.com/tailwindlabs/heroicons
- Lisensi: MIT. Pembuat: Tailwind Labs, pembuat Tailwind CSS.
- Jumlah ikon: 324 nama, masing-masing dalam 4 gaya (outline 24px, solid 24px, mini 20px, micro 16px), total 1.288 file.
- React: `@heroicons/react`, paket resmi. Import berdasarkan gaya, misalnya `@heroicons/react/24/outline`.
- Pemeliharaan: rilis stabil terakhir 2.2.0 (18 November 2024). Tidak ada rilis stabil baru dalam 12 bulan terakhir sampai November 2026, tapi set ini sengaja kecil dan kurasi, bukan ditinggalkan.
- Cocok: YA, TAPI KECIL. Alasan cocok: resmi dari Tailwind, gaya outline 1,5px yang rapi, dan semua ikon navigasi dasar ada. Alasan hati-hati: hanya 324 nama, jadi ikon khusus seperti Bluetooth, sensor, atau mainboard bisa tidak ada atau harus diganti dengan ikon umum. Cocok bila Dito mau set yang sangat kecil dan kurasi.

## 3. Phosphor Icons

- GitHub: https://github.com/phosphor-icons/core (aset mentah dan katalog); paket React di https://github.com/phosphor-icons/react
- Lisensi: MIT.
- Jumlah ikon: 1.512 ikon, masing-masing dalam 6 bobot (thin, light, regular, bold, fill, duotone), total 9.072 file.
- React: `@phosphor-icons/react`, paket resmi, tree-shakeable. Catatan Next.js: untuk Server Component, import dari `@phosphor-icons/react/ssr`; tambahkan ke `optimizePackageImports` di `next.config` supaya build dev tetap cepat.
- Pemeliharaan: ikon terakhir ditambah Maret 2024 (rilis 2.1); paket React terakhir 2.1.10 pada 22 Mei 2025, 0 rilis dalam 12 bulan terakhir. Unduhan sekitar 8,3 juta per minggu.
- Cocok: YA, DENGAN CATATAN. Alasan cocok: 6 bobot per ikon berguna untuk hierarki visual (ikon aktif tebal, ikon biasa regular). Alasan hati-hati: tidak ada ikon baru sejak 2024, jadi bila butuh ikon yang belum ada, harus gambar sendiri dalam 6 bobot supaya konsisten.

## 4. Tabler Icons

- GitHub: https://github.com/tabler/tabler-icons
- Lisensi: MIT, tanpa tier berbayar.
- Jumlah ikon: 6.563 total menurut README repo saat dibuka 26 November 2026 (5.509 outline + 1.054 filled); perbandingan lain mencatat 5.491 outline pada 20 November 2026. Grid 24px, stroke 2px, sama seperti Lucide.
- React: `@tabler/icons-react`, paket resmi, ESM dan tree-shakeable, dengan deklarasi TypeScript sendiri. Nama ikon memakai awalan `Icon`, misalnya `IconBatteryCharging`.
- Pemeliharaan: sangat aktif, 18 rilis dalam 12 bulan terakhir, tiap rilis menambah 18-20 ikon.
- Cocok: YA, SANGAT COCOK. Alasan: set MIT terbesar tanpa tier berbayar, jadi hampir pasti semua ikon yang dibutuhkan ada, termasuk ikon perangkat keras yang spesifik. Kekurangan: nama ikon berawalan `Icon` terasa lebih panjang, dan set yang sangat besar membuat pencarian nama ikon sedikit lebih lama. Ini pilihan kedua setelah Lucide.

## 5. Remix Icon

- GitHub: https://github.com/Remix-Design/RemixIcon
- Lisensi: Remix Icon License v1.0 sejak Januari 2026. Versi sampai 4.8.0 masih Apache 2.0. Lisensi baru tetap mengizinkan pemakaian komersial dan klien, tapi melarang menjual ikon sebagai paket, membangun library ikon pesaing dari ikon ini, dan memakai satu ikon sebagai logo, app icon, atau brand mark.
- Jumlah ikon: 3.200+ (README repo: 3.200+), gaya line dan fill, grid 24px.
- React: `@remixicon/react`, paket resmi. Import misalnya `RiHeartFill`.
- Pemeliharaan: aktif, rilis 4.9.0 pada Januari 2026, unduhan sekitar 573 ribu per minggu.
- Cocok: YA, DENGAN CATATAN LISENSI. Alasan cocok: banyak ikon, gaya netral dan rapi. Alasan hati-hati: lisensi baru bukan lisensi open source biasa, dan banyak artikel lama masih menulis Apache 2.0, jadi harus baca lisensi v1.0 dulu sebelum dipakai di produk yang dijual.

## 6. Feather Icons

- GitHub: https://github.com/feathericons/feather
- Lisensi: MIT.
- Jumlah ikon: 287.
- React: tidak ada paket resmi. Paket komunitas `react-feather`, rilis terakhir Mei 2022.
- Pemeliharaan: tidak aktif. Rilis terakhir 4.29.2 pada Mei 2024, 0 rilis dalam 12 bulan terakhir, tidak ada PR yang di-merge sejak Maret 2025. Lucide adalah kelanjutan komunitas dari Feather.
- Cocok: TIDAK. Alasan: set terlalu kecil dan tidak berkembang. Hanya dipakai bila proyek memang mau set asli Feather yang persis. Untuk proyek baru, pakai Lucide saja.

## 7. Material Symbols / Material Icons (Google)

- GitHub: https://github.com/google/material-design-icons
- Lisensi: Apache 2.0.
- Jumlah ikon: Material Symbols 3.800+ simbol (3.929 pada paket `@material-symbols/svg-400` 0.48.0); bila semua varian ukuran dan gaya dihitung, katalog pihak ketiga mencatat 15.000+ file. Material Icons klasik tidak lagi diperbarui sejak 2022.
- React: tidak ada paket React resmi dari Google. Cara pakai: font variabel (outlined, rounded, sharp; sumbu fill, weight, grade, optical size) atau paket SVG `@material-symbols/svg`. Paket `@mui/icons-material` memakai set Material Icons lama, bukan Symbols.
- Pemeliharaan: aktif sebagai font Google, tapi bukan sebagai paket React.
- Cocok: KURANG COCOK. Alasan: tidak ada komponen React resmi, jadi integrasi di Next.js App Router lebih ribet (font atau SVG mentah). Cocok bila aplikasi memang mengikuti gaya Google/Android. Tidak cocok bila mau instal satu paket React dan langsung import.

## 8. Bootstrap Icons

- GitHub: https://github.com/twbs/icons
- Lisensi: MIT.
- Jumlah ikon: 2.078 (v1.13.2). Grid 16px, gaya outline plus varian `-fill` untuk sebagian ikon. Ada 85 logo brand.
- React: tidak ada paket resmi dari tim Bootstrap. Paket komunitas `react-bootstrap-icons` (rilis terakhir Mei 2025) atau pakai SVG/sprite/font langsung.
- Pemeliharaan: rilis lambat, 1.13.1 pada Mei 2025 masih yang terbaru saat diperiksa September 2026.
- Cocok: CUKUP. Alasan cocok: set besar, MIT, dan grid 16px terbaca baik di ukuran kecil. Alasan hati-hati: tidak ada paket React resmi, jadi harus andalkan paket komunitas atau salin SVG.

## 9. Font Awesome

- GitHub: https://github.com/FortAwesome/Font-Awesome
- Lisensi: CC BY 4.0 untuk ikon, SIL OFL 1.1 untuk font, MIT untuk kode. Atribusi wajib; komentar di dalam file yang diunduh sudah dihitung sebagai atribusi, jadi jangan hapus komentar itu. Gaya light, thin, duotone, dan sharp hanya di Pro berbayar (Solo 96 dolar per tahun, Team 192 dolar per tahun).
- Jumlah ikon: gratis 2.163 pada v7.3.1 (1.422 solid + 169 regular + 572 brand); perbandingan lain mencatat 2.001 solid + 273 regular + 609 brand. Pro menambah ribuan ikon lagi.
- React: `@fortawesome/react-fontawesome`, paket resmi, tapi butuh 3 paket (`@fortawesome/fontawesome-svg-core`, `@fortawesome/react-fontawesome`, dan satu paket ikon seperti `@fortawesome/free-solid-svg-icons`). Paket React memakai context, jadi tidak cocok untuk Server Component.
- Pemeliharaan: sangat aktif, rilis stabil 7.3.1 pada 15 Juli 2026.
- Cocok: CUKUP, TAPI BERAT. Alasan cocok: set paling dikenal, banyak ikon, dan ada logo brand. Alasan hati-hati: setup 3 paket, gaya solid yang berat (bukan outline seperti UI sekarang), atribusi CC BY 4.0, dan gaya yang paling diinginkan ada di Pro berbayar.

## 10. Iconify

- GitHub: https://github.com/iconify/iconify
- Lisensi: MIT untuk kode Iconify. Lisensi ikon mengikuti tiap set (MIT, Apache 2.0, ISC, CC BY 4.0, CC BY-SA, GPL, dan lain-lain). Satu set bahkan melarang pemakaian komersial, jadi harus cek per set.
- Jumlah ikon: 200.000-300.000+ ikon dari 200+ set, termasuk Lucide, Tabler, Phosphor, Heroicons, dan Material Symbols.
- React: `@iconify/react` dan web component `iconify-icon`, paket resmi. Ikon dimuat on-demand dari API Iconify, atau di-bundle lewat paket `@iconify-json/<set>`.
- Pemeliharaan: aktif.
- Cocok: COCOK SEBAGAI AGREGATOR, BUKAN SATU SET. Alasan cocok: satu import bisa memakai banyak set, jadi tidak akan kehabisan ikon. Alasan hati-hati: gaya visual jadi tidak konsisten bila campur set, lisensi harus dicek per set, dan pemakaian lewat API publik berarti browser pengunjung menghubungi server Iconify (bisa dihindari dengan install paket `@iconify-json` per set). Untuk proyek ini, Iconify lebih berguna sebagai alat cari ikon daripada sebagai library utama.

## 11. Simple Icons

- GitHub: https://github.com/simple-icons/simple-icons
- Lisensi: CC0 1.0 untuk file SVG (domain publik). Merek dan logo tetap milik pemiliknya, jadi aturan trademark tetap berlaku.
- Jumlah ikon: 3.400+ (3.461 pada rilis 16.32.0, September 2026; 3.714 pada katalog pihak ketiga).
- React: tidak ada komponen React resmi. Paket `simple-icons` memberi data (judul, slug, hex, path SVG) per brand, bukan komponen.
- Pemeliharaan: sangat aktif, rilis baru sekitar tiap 7 hari.
- Cocok: TIDAK, HANYA LOGO BRAND. Alasan: semua isinya logo brand (GitHub, Android, dan lain-lain), bukan ikon antarmuka seperti baterai atau WiFi. Berguna hanya bila proyek butuh logo brand, misalnya di footer. Jangan dipakai sebagai library ikon utama.

## 12. Hugeicons

- GitHub: https://github.com/hugeicons/hugeicons
- Lisensi: MIT untuk ikon gratis dan kode. Pro memakai Pro License berbayar (99 dolar per tahun untuk 1 seat).
- Jumlah ikon: 6.000+ gratis dalam satu gaya Stroke Rounded (6.059 pada `@hugeicons/core-free-icons` 4.4.0, Oktober 2026); 60.000+ Pro dalam 10 gaya (Stroke, Solid, Bulk, Duotone, Twotone, masing-masing rounded/sharp/standard).
- React: `@hugeicons/react` (renderer) + `@hugeicons/core-free-icons` (data ikon), jadi instal 2 paket. Tree-shakeable, tiap ikon sekitar 450 byte.
- Pemeliharaan: aktif, 41 rilis sejak Januari 2025, unduhan `@hugeicons/react` sekitar 1,96 juta per minggu (9-15 November 2026).
- Cocok: YA, SANGAT COCOK. Alasan: set gratis terbesar kedua setelah Tabler, gaya Stroke Rounded yang lembut cocok dengan tile pastel, dan ada 10 gaya bila nanti mau upgrade ke Pro. Kekurangan: instal 2 paket (bukan 1), dan 9 gaya lainnya berbayar. Ini pilihan ketiga setelah Lucide dan Tabler.

## 13. Solar Icons

- GitHub (paket React komunitas): https://github.com/saoudi-h/solar-icons
- Lisensi: kode MIT; ikon asli CC BY 4.0 oleh 480 Design, atribusi wajib. Paket `solar-icon-set` di npm malah menulis GPL-3.0, jadi baca lisensi dulu sebelum install.
- Jumlah ikon: 1.451 nama, masing-masing dalam 6 gaya (Linear, Broken, Outline, Bold, Line Duotone, Bold Duotone), total 8.706 file.
- React: `@solar-icons/react`, paket komunitas oleh Hakim Saoudi, bukan paket resmi 480 Design. Repo asli 480 Design terakhir di-push Juni 2025.
- Pemeliharaan: paket komunitas aktif, rilis 2.3.4 pada 3 November 2026, unduhan sekitar 68 ribu per minggu.
- Cocok: KURANG COCOK. Alasan: 6 gaya per ikon itu menarik, tapi lisensi CC BY 4.0 mewajibkan atribusi tampil di produk, dan paket React-nya bukan resmi pembuat ikonnya. Cocok bila Dito memang mau gaya Solar yang lembut dan bersedia mencantumkan kredit 480 Design.

## 14. Fluent UI System Icons (Microsoft)

- GitHub: https://github.com/microsoft/fluentui-system-icons
- Lisensi: MIT.
- Jumlah ikon: 2.999 nama unik (19.900 file bila semua ukuran 16-48px dihitung). Gaya regular, filled, sebagian light dan color.
- React: `@fluentui/react-icons`, paket resmi, React only. Ada helper `bundleIcon` untuk ganti regular/filled.
- Pemeliharaan: aktif, 32 rilis dalam 12 bulan terakhir, rilis 1.1.347 pada 18 November 2026, unduhan sekitar 874 ribu per minggu.
- Cocok: YA. Alasan cocok: set besar dari Microsoft, dipakai di Microsoft 365 dan Windows 11, dan ada paket React resmi. Alasan hati-hati: gaya visualnya terasa Microsoft, dan tiap ikon digambar ulang per ukuran, jadi nama import memakai ukuran (misalnya `AccessTime24Filled`).

## 15. Ant Design Icons

- GitHub: https://github.com/ant-design/ant-design-icons
- Lisensi: MIT.
- Jumlah ikon: 848 (katalog pihak ketiga; dokumen Ant Design menyebut 498 nama dalam gaya outline, filled, dan two-tone).
- React: `@ant-design/icons`, paket resmi, plus paket Vue dan Angular. Import per ikon, tree-shakeable.
- Pemeliharaan: aktif, push terakhir 21 November 2025 pada data yang dikutip.
- Cocok: YA, BILA PAKAI ANT DESIGN. Alasan cocok: resmi dari Ant Design (Alibaba), gaya enterprise yang rapi, dan ada two-tone. Alasan hati-hati: set lebih kecil dari Lucide/Tabler, grid 16px, dan gayanya terasa enterprise. Tidak ada alasan memakai ini bila tidak memakai komponen Ant Design.

## 16. Iconoir

- GitHub: https://github.com/iconoir-icons/iconoir
- Lisensi: MIT, tanpa tier berbayar.
- Jumlah ikon: 1.383 outline + 288 solid = 1.671 file. Grid 24px, stroke 1,5px.
- React: `iconoir-react`, paket resmi, ESM dan tree-shakeable, plus `IconoirProvider` untuk set warna dan stroke global.
- Pemeliharaan: lambat, 4 rilis dalam 12 bulan terakhir, rilis 7.12.2 pada 4 November 2026, unduhan sekitar 245 ribu per minggu.
- Cocok: YA. Alasan cocok: gratis semua, gaya outline 1,5px yang bersih dan ringan, dan semua ikon navigasi dasar ada. Alasan hati-hati: set lebih kecil dari Lucide dan Tabler, jadi ikon perangkat keras yang spesifik bisa tidak ada.

## 17. Ionicons

- GitHub: https://github.com/ionic-team/ionicons
- Lisensi: MIT.
- Jumlah ikon: 421 nama x 3 gaya (outline, filled, sharp) + 94 logo, total 1.357 file pada v8.1.0.
- React: web component `<ion-icon>` yang memuat SVG saat terlihat (lazy load), atau wrapper `@ionic/react` dengan import dari `ionicons/icons`. Bukan komponen React murni.
- Pemeliharaan: aktif, dari tim Ionic sejak 2013.
- Cocok: KURANG COCOK. Alasan: web component bisa menimbulkan masalah hydration di Next.js Server Component, dan gaya iOS/Android-nya terasa mobile. Cocok bila aplikasi memang aplikasi Ionic/hybrid. Tidak cocok untuk Next.js App Router yang mau komponen React murni.

## 18. Material Design Icons (MDI, Pictogrammers)

- GitHub: https://github.com/Templarian/MaterialDesign
- Lisensi: Apache 2.0 untuk ikon dan font, MIT untuk kode. Sebagian ikon adalah redistribusi dengan lisensi sendiri, jadi GitHub menampilkan lisensi repo sebagai NOASSERTION. Baca halaman lisensi Pictogrammers sebelum distribusi.
- Jumlah ikon: 7.447 pada v7.4.47. Sebagian besar filled, sekitar 1.900 punya varian outline.
- React: `@mdi/react` + `@mdi/js`, paket resmi. Import path per ikon, misalnya `mdiAccount`.
- Pemeliharaan: aktif, komunitas Pictogrammers.
- Cocok: YA. Alasan cocok: set sangat besar, Apache 2.0, dan hampir semua ikon perangkat keras ada. Alasan hati-hati: sebagian besar ikon filled (bukan outline), jadi tampilannya lebih berat dari UI sekarang, dan ada ikon duplikat dari beberapa generasi visual.

## 19. React Icons (agregator)

- GitHub: https://github.com/react-icons/react-icons
- Lisensi: MIT untuk paket `react-icons` sendiri. Lisensi tiap pack mengikuti pack-nya (misalnya Font Awesome CC BY 4.0, Material Design Apache 2.0, Lucide ISC, dan lain-lain).
- Jumlah ikon: 50.000+ dari 31 pack (Font Awesome, Material Design, Heroicons, Lucide, Tabler, Phosphor, Remix, Bootstrap, Simple Icons, dan lain-lain).
- React: `react-icons`, paket resmi agregator. Import per pack, misalnya `react-icons/fa6` atau `react-icons/lu`. Next.js mengoptimalkan tiap path pack secara bawaan.
- Pemeliharaan: aktif, v5.7.0 pada 30 Juni 2026, unduhan sekitar 12 juta per minggu.
- Cocok: COCOK UNTUK CAKUPAN, BUKAN KONSISTENSI. Alasan cocok: satu install, semua set ada. Alasan hati-hati: mencampur pack merusak konsistensi visual dengan cepat, lisensi harus dicek per pack, dan versi pack di dalamnya tertinggal dari upstream (Lucide di dalamnya 1.215-1.541 ikon, padahal Lucide sendiri sudah 2.098).

## 20. Radix Icons

- GitHub: https://github.com/radix-ui/icons
- Lisensi: MIT.
- Jumlah ikon: 318-345 (318 pada `@radix-ui/react-icons` 1.3.2; 345 pada katalog pihak ketiga). Grid 15px, bentuk filled.
- React: `@radix-ui/react-icons`, paket resmi, React only.
- Pemeliharaan: tidak ada rilis stabil sejak 14 November 2024 (rilis 1.3.2); kandidat rilis 2.0 muncul April 2026.
- Cocok: TIDAK, TERLALU KECIL. Alasan: hanya 318 ikon, jadi hampir pasti ada ikon kerusakan yang tidak ada. Cocok hanya bila proyek memang memakai Radix UI dan hanya butuh ikon antarmuka dasar.

## 21. Carbon (IBM)

- GitHub: https://github.com/carbon-design-system/carbon (paket ikon di `packages/icons-react`)
- Lisensi: Apache 2.0.
- Jumlah ikon: 2.788 (2.646 SVG pada folder 32px, v11.92.0). Satu gaya, digambar ulang per ukuran (16, 20, 24, 32px).
- React: `@carbon/icons-react`, paket resmi, plus `@carbon/icons-vue`. Import per ikon, tree-shakeable.
- Pemeliharaan: aktif, 23 rilis dalam 12 bulan terakhir, rilis 11.92.0 pada 4 November 2026, unduhan sekitar 483 ribu per minggu.
- Cocok: YA, UNTUK GAYA ENTERPRISE. Alasan cocok: set besar, Apache 2.0, dan rapi untuk antarmuka data yang padat. Alasan hati-hati: gayanya terasa IBM/enterprise, dan paket Carbon memakai IBM Telemetry (mengumpulkan metrik anonim hanya saat install di CI atau container, bisa dimatikan dengan `IBM_TELEMETRY_DISABLED=true`).

## 22. Boxicons

- GitHub: https://github.com/box-icons/boxicons (v2); https://github.com/box-icons/boxicons-core (v3)
- Lisensi: v2 MIT. v3: CC BY 4.0 untuk ikon, SIL OFL 1.1 untuk font, MIT untuk kode; atribusi wajib pada v3. Pro berbayar 39 dolar per tahun.
- Jumlah ikon: v2 1.634 (814 regular + 665 solid + 155 logo); v3 3.768 gratis, 50.000+ variasi Pro.
- React: `@boxicons/react` (v3, paket resmi baru, rilis Januari 2026), plus `@boxicons/vue` dan `@boxicons/js`. Distribusi utama v2 masih webfont CSS.
- Pemeliharaan: aktif pada v3, rilis 3.0.8 pada 16 Februari 2026.
- Cocok: CUKUP, DENGAN CATATAN LISENSI. Alasan cocok: banyak ikon, gaya Material yang familiar. Alasan hati-hati: lisensi berubah antara v2 dan v3, jadi harus pastikan versi yang dipakai. Distribusi webfont v2 tidak tree-shakeable per ikon.

## 23. Octicons (Primer, GitHub)

- GitHub: https://github.com/primer/octicons
- Lisensi: MIT. Logo GitHub sendiri tetap tunduk pada aturan trademark GitHub.
- Jumlah ikon: 929. Grid 16px, gaya outline.
- React: `@primer/octicons-react`, paket resmi. Komponen SVG murni, bisa jadi Server Component, tree-shakeable, dan ada contoh Next.js di repo.
- Pemeliharaan: aktif, dari GitHub sejak 2014.
- Cocok: KURANG COCOK. Alasan: set dirancang untuk antarmuka GitHub/developer (git, issue, pull request), jadi ikon perangkat keras seperti baterai, WiFi, atau sensor tidak lengkap. Cocok bila proyek memang alat developer. Tidak cocok untuk diagnosa HP.

## Rekomendasi untuk Dito (belum dipasang)

Pilihan utama yang saya sarankan, urut dari yang paling aman:

1. Lucide (`lucide-react`) - Pilihan utama. Satu gaya outline yang konsisten, 2.098 ikon, ISC, 143 juta unduhan per minggu, 102 rilis setahun, dan Next.js mengoptimalkannya otomatis. Semua ikon yang dibutuhkan proyek ini ada, instalasi satu paket, dan tidak ada atribusi di UI.
2. Tabler Icons (`@tabler/icons-react`) - Pilihan kedua. Set MIT terbesar tanpa tier berbayar (6.563 ikon), jadi paling aman dari sisi cakupan. Kekurangannya hanya nama ikon berawalan `Icon`.
3. Hugeicons (`@hugeicons/react` + `@hugeicons/core-free-icons`) - Pilihan ketiga. 6.000+ ikon gratis, gaya Stroke Rounded yang lembut dan cocok dengan tile pastel. Kekurangannya instal 2 paket, dan 9 gaya lainnya berbayar.

Bila Dito mau 6 bobot per ikon, pilih Phosphor Icons. Bila Dito mau set yang paling besar tanpa peduli konsistensi gaya, pilih React Icons atau Iconify sebagai agregator, tapi jangan campur pack sembarangan.

Yang tidak saya sarankan untuk proyek ini: Feather Icons (tidak aktif), Radix Icons (terlalu kecil), Simple Icons (hanya logo brand), dan Octicons (ikon developer, bukan ikon perangkat keras).

## Yang belum dilakukan (menunggu pilihan Dito)

- Belum ada `npm install` library ikon apa pun. `package.json` tidak berubah.
- Belum ada ikon di kode yang diganti. `src/components/DamageIcon.tsx` dan `src/components/Sidebar.tsx` masih memakai inline SVG buatan tangan.
- Setelah Dito memilih satu library, langkah berikutnya: install satu paket itu saja, ganti `DamageIcon.tsx` (K01-K14) dan ikon navigasi di `Sidebar.tsx` dengan ikon dari library tersebut, lalu jalankan `npm run test:inference` dan `npm run build` untuk verifikasi.

## Sumber

Perbandingan yang dipakai untuk angka dan lisensi (diperiksa 26 November 2026): https://dbggr.dev/articles/open-source-icon-sets-compared/ , https://we.inc/guides/best-free-icon-libraries , https://horizonx.so/blog/open-source-icon-libraries , https://ui.wensity.com/blog/best-react-icon-libraries , dan halaman README tiap repo GitHub di tabel di atas.
