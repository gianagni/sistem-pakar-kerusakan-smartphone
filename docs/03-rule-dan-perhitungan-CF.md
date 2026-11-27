# 03 - Rule dan Perhitungan CF

## Aturan Forward Chaining (14 aturan gabungan)
Satu rule per kerusakan. Bentuk umum:

```
IF gejala1 AND gejala2 AND ... THEN kerusakan
```

Contoh:
- R-K01: IF G01 AND G02 AND G03 AND G04 AND G05 THEN K01 (Kerusakan baterai)
- R-K02: IF G06 AND G07 AND G08 AND G09 AND G10 AND G11 THEN K02 (Kerusakan LCD)
- R-K13: IF G47 AND G48 AND G49 AND G50 AND G51 THEN K13 (Kerusakan software)

Daftar lengkap 14 rule ada di halaman Basis Pengetahuan dan di
`src/lib/inference.ts` (fungsi `forwardChainingRules`).

## Aturan CF atomik (55 aturan)
Satu rule per pasangan gejala-kerusakan. Bentuk umum:

```
IF Gxx THEN Kyy (CF pakar)
```

Contoh:
- IF G02 THEN K01 (CF 0,9)
- IF G09 THEN K02 (CF 0,9)
- IF G47 THEN K13 (CF 0,9)

Daftar lengkap 55 rule ada di halaman Basis Pengetahuan dan di
`src/lib/inference.ts` (fungsi `atomicCfRules`).

## Rumus CF
Rumus gabungan dua nilai CF:

```
CFcombine = CF1 + CF2 x (1 - CF1)
```

Untuk lebih dari dua gejala, gabungkan berurutan dari gejala pertama
ke gejala berikutnya.

## Contoh perhitungan manual 1 kasus lengkap

Kasus: pengguna memilih G06, G09, dan G11 (gejala LCD).

Langkah 1 - cari relasi yang cocok:
- G06 -> K02, CF 0,8
- G09 -> K02, CF 0,9
- G11 -> K02, CF 0,6

Langkah 2 - gabungkan CF untuk K02:
- Gabung G06 dan G09: 0,8 + 0,9 x (1 - 0,8) = 0,8 + 0,9 x 0,2 = 0,8 + 0,18 = 0,98
- Gabung hasil dengan G11: 0,98 + 0,6 x (1 - 0,98) = 0,98 + 0,6 x 0,02 = 0,98 + 0,012 = 0,992

Hasil: K02 Kerusakan LCD, CF 0,992 atau 99,2 persen. Tiga gejala cocok,
CF di atas 0,6, jadi hasil dinyatakan meyakinkan.

Kasus lain untuk perbandingan: G02 dan G03 (gejala baterai):
- G02 -> K01, CF 0,9
- G03 -> K01, CF 0,8
- Gabung: 0,9 + 0,8 x (1 - 0,9) = 0,9 + 0,08 = 0,98
- Hasil: K01 Kerusakan baterai, CF 98 persen.

Catatan: nilai CF di atas adalah estimasi awal yang wajib divalidasi
teknisi, bukan hasil wawancara pakar.
