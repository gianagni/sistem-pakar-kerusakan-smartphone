// Basis pengetahuan: Sistem Pakar Diagnosa Kerusakan Smartphone Android
// Sumber rancangan: Prihatin dan Purnomo (2016), Noviardi (2022), Arhami (2005).
// Nilai CF dan estimasi biaya di bawah ini adalah ESTIMASI AWAL untuk tugas
// kuliah. Nilai ini WAJIB divalidasi teknisi sebelum dipakai sebagai klaim
// pakar. Jangan klaim nilai ini berasal dari wawancara teknisi.

export type Symptom = { code: string; name: string };
export type Damage = {
  code: string;
  name: string;
  solution: string;
  costMin: number;
  costMax: number;
};
export type Relation = { symptomCode: string; damageCode: string; cf: number };

export const SYMPTOMS: Symptom[] = [
  { code: "G01", name: "Baterai cepat habis / boros" },
  { code: "G02", name: "Baterai kembung" },
  { code: "G03", name: "HP mati saat baterai masih 20-30 persen" },
  { code: "G04", name: "HP panas saat dicharge" },
  { code: "G05", name: "Baterai tidak terisi penuh" },
  { code: "G06", name: "Layar blank / hitam tapi HP bergetar" },
  { code: "G07", name: "Garis pada layar" },
  { code: "G08", name: "Layar berkedip" },
  { code: "G09", name: "Layar hanya terlihat saat disorot cahaya" },
  { code: "G10", name: "Sentuhan tidak respons di sebagian layar" },
  { code: "G11", name: "Warna layar pudar" },
  { code: "G12", name: "Touchscreen tidak respons sama sekali" },
  { code: "G13", name: "Respons sentuhan tertunda" },
  { code: "G14", name: "Sentuhan loncat (ghost touch)" },
  { code: "G15", name: "Sebagian area layar tidak bisa disentuh" },
  { code: "G16", name: "Speaker tidak berbunyi" },
  { code: "G17", name: "Suara kecil / pecah" },
  { code: "G18", name: "Suara hanya keluar lewat earphone" },
  { code: "G19", name: "Speaker berdengung" },
  { code: "G20", name: "Lawan bicara tidak mendengar suara" },
  { code: "G21", name: "Suara putus-putus saat telepon" },
  { code: "G22", name: "Perekam suara tidak merekam" },
  { code: "G23", name: "Kamera depan tidak berfungsi" },
  { code: "G24", name: "Kamera belakang tidak berfungsi" },
  { code: "G25", name: "Hasil foto buram / berbintik" },
  { code: "G26", name: "Aplikasi kamera force close" },
  { code: "G27", name: "SIM tidak terbaca" },
  { code: "G28", name: "Sinyal hilang" },
  { code: "G29", name: "Sinyal lemah padahal di area bagus" },
  { code: "G30", name: "Charger tidak masuk" },
  { code: "G31", name: "Harus digoyang agar mengisi" },
  { code: "G32", name: "Port longgar" },
  { code: "G33", name: "HP hanya mengisi dengan charger tertentu" },
  { code: "G34", name: "WiFi tidak bisa diaktifkan" },
  { code: "G35", name: "WiFi terputus-putus" },
  { code: "G36", name: "Tidak menemukan jaringan WiFi" },
  { code: "G37", name: "Bluetooth tidak bisa diaktifkan" },
  { code: "G38", name: "Tidak menemukan perangkat Bluetooth" },
  { code: "G39", name: "Koneksi Bluetooth putus" },
  { code: "G40", name: "Auto-rotate tidak berfungsi" },
  { code: "G41", name: "Sensor sidik jari tidak merespons" },
  { code: "G42", name: "Layar tidak mati saat telepon ditempel ke telinga" },
  { code: "G43", name: "Tombol power tidak berfungsi" },
  { code: "G44", name: "Tombol volume macet" },
  { code: "G45", name: "Vibrator tidak bergetar" },
  { code: "G46", name: "Tombol harus ditekan keras agar berfungsi" },
  { code: "G47", name: "HP bootloop / restart sendiri" },
  { code: "G48", name: "Aplikasi sering force close" },
  { code: "G49", name: "HP lemot setelah update" },
  { code: "G50", name: "Memori penuh padahal sedikit aplikasi" },
  { code: "G51", name: "HP panas saat idle" },
  { code: "G52", name: "HP mati total" },
  { code: "G53", name: "HP panas berlebih" },
  { code: "G54", name: "HP hanya hidup saat dicharge" },
  { code: "G55", name: "HP mati mendadak saat dipakai" },
];

export const DAMAGES: Damage[] = [
  { code: "K01", name: "Kerusakan baterai", solution: "Ganti baterai original / berkualitas, cek konektor baterai.", costMin: 150000, costMax: 350000 },
  { code: "K02", name: "Kerusakan LCD / display", solution: "Ganti LCD, cek fleksibel LCD.", costMin: 300000, costMax: 900000 },
  { code: "K03", name: "Kerusakan touchscreen", solution: "Ganti touchscreen / LCD set, kalibrasi ulang.", costMin: 250000, costMax: 700000 },
  { code: "K04", name: "Kerusakan speaker / audio", solution: "Bersihkan / ganti speaker, cek IC audio.", costMin: 100000, costMax: 300000 },
  { code: "K05", name: "Kerusakan mikrofon", solution: "Bersihkan / ganti mikrofon.", costMin: 100000, costMax: 250000 },
  { code: "K06", name: "Kerusakan kamera", solution: "Ganti modul kamera, cek fleksibel kamera.", costMin: 200000, costMax: 600000 },
  { code: "K07", name: "Kerusakan konektor SIM / sinyal", solution: "Ganti konektor SIM, cek IC sinyal.", costMin: 150000, costMax: 400000 },
  { code: "K08", name: "Kerusakan port USB / charging", solution: "Ganti konektor charge / port USB.", costMin: 150000, costMax: 350000 },
  { code: "K09", name: "Kerusakan WiFi", solution: "Reset pengaturan jaringan, cek IC WiFi.", costMin: 150000, costMax: 400000 },
  { code: "K10", name: "Kerusakan Bluetooth", solution: "Reset pengaturan, cek IC Bluetooth.", costMin: 150000, costMax: 400000 },
  { code: "K11", name: "Kerusakan sensor", solution: "Kalibrasi sensor, ganti sensor.", costMin: 150000, costMax: 400000 },
  { code: "K12", name: "Kerusakan tombol dan vibrator", solution: "Ganti tombol fleksibel / motor vibrator.", costMin: 100000, costMax: 250000 },
  { code: "K13", name: "Kerusakan software / bootloop", solution: "Factory reset / flash ulang, hapus aplikasi bermasalah.", costMin: 50000, costMax: 200000 },
  { code: "K14", name: "Kerusakan mainboard / IC power dan overheat", solution: "Perbaikan / ganti IC power, cek mainboard di teknisi.", costMin: 300000, costMax: 800000 },
];

// 55 relasi gejala-kerusakan. G46 ditandai sebagai kandidat validasi teknisi
// (lihat docs/02-basis-pengetahuan.md).
export const RELATIONS: Relation[] = [
  { symptomCode: "G01", damageCode: "K01", cf: 0.7 },
  { symptomCode: "G02", damageCode: "K01", cf: 0.9 },
  { symptomCode: "G03", damageCode: "K01", cf: 0.8 },
  { symptomCode: "G04", damageCode: "K01", cf: 0.6 },
  { symptomCode: "G05", damageCode: "K01", cf: 0.7 },
  { symptomCode: "G06", damageCode: "K02", cf: 0.8 },
  { symptomCode: "G07", damageCode: "K02", cf: 0.8 },
  { symptomCode: "G08", damageCode: "K02", cf: 0.6 },
  { symptomCode: "G09", damageCode: "K02", cf: 0.9 },
  { symptomCode: "G10", damageCode: "K02", cf: 0.7 },
  { symptomCode: "G11", damageCode: "K02", cf: 0.6 },
  { symptomCode: "G12", damageCode: "K03", cf: 0.8 },
  { symptomCode: "G13", damageCode: "K03", cf: 0.6 },
  { symptomCode: "G14", damageCode: "K03", cf: 0.8 },
  { symptomCode: "G15", damageCode: "K03", cf: 0.7 },
  { symptomCode: "G16", damageCode: "K04", cf: 0.8 },
  { symptomCode: "G17", damageCode: "K04", cf: 0.7 },
  { symptomCode: "G18", damageCode: "K04", cf: 0.8 },
  { symptomCode: "G19", damageCode: "K04", cf: 0.6 },
  { symptomCode: "G20", damageCode: "K05", cf: 0.8 },
  { symptomCode: "G21", damageCode: "K05", cf: 0.6 },
  { symptomCode: "G22", damageCode: "K05", cf: 0.7 },
  { symptomCode: "G23", damageCode: "K06", cf: 0.8 },
  { symptomCode: "G24", damageCode: "K06", cf: 0.8 },
  { symptomCode: "G25", damageCode: "K06", cf: 0.6 },
  { symptomCode: "G26", damageCode: "K06", cf: 0.6 },
  { symptomCode: "G27", damageCode: "K07", cf: 0.8 },
  { symptomCode: "G28", damageCode: "K07", cf: 0.7 },
  { symptomCode: "G29", damageCode: "K07", cf: 0.6 },
  { symptomCode: "G30", damageCode: "K08", cf: 0.8 },
  { symptomCode: "G31", damageCode: "K08", cf: 0.9 },
  { symptomCode: "G32", damageCode: "K08", cf: 0.8 },
  { symptomCode: "G33", damageCode: "K08", cf: 0.6 },
  { symptomCode: "G34", damageCode: "K09", cf: 0.8 },
  { symptomCode: "G35", damageCode: "K09", cf: 0.6 },
  { symptomCode: "G36", damageCode: "K09", cf: 0.7 },
  { symptomCode: "G37", damageCode: "K10", cf: 0.8 },
  { symptomCode: "G38", damageCode: "K10", cf: 0.7 },
  { symptomCode: "G39", damageCode: "K10", cf: 0.6 },
  { symptomCode: "G40", damageCode: "K11", cf: 0.7 },
  { symptomCode: "G41", damageCode: "K11", cf: 0.8 },
  { symptomCode: "G42", damageCode: "K11", cf: 0.7 },
  { symptomCode: "G43", damageCode: "K12", cf: 0.8 },
  { symptomCode: "G44", damageCode: "K12", cf: 0.7 },
  { symptomCode: "G45", damageCode: "K12", cf: 0.8 },
  { symptomCode: "G46", damageCode: "K12", cf: 0.6 },
  { symptomCode: "G47", damageCode: "K13", cf: 0.9 },
  { symptomCode: "G48", damageCode: "K13", cf: 0.6 },
  { symptomCode: "G49", damageCode: "K13", cf: 0.6 },
  { symptomCode: "G50", damageCode: "K13", cf: 0.6 },
  { symptomCode: "G51", damageCode: "K13", cf: 0.6 },
  { symptomCode: "G52", damageCode: "K14", cf: 0.8 },
  { symptomCode: "G53", damageCode: "K14", cf: 0.7 },
  { symptomCode: "G54", damageCode: "K14", cf: 0.8 },
  { symptomCode: "G55", damageCode: "K14", cf: 0.7 },
];

export const PREMISE_COUNTS = {
  symptoms: SYMPTOMS.length, // 55 gejala unik
  relations: RELATIONS.length, // 55 pasangan premis
  forwardChainingRules: DAMAGES.length, // 14 aturan gabungan, 1 per kerusakan
  atomicCfRules: RELATIONS.length, // 55 aturan CF atomik
  totalRuleEntries: DAMAGES.length + RELATIONS.length, // 69 entri aturan
};

export function formatRupiah(n: number): string {
  return "Rp" + n.toLocaleString("id-ID");
}
