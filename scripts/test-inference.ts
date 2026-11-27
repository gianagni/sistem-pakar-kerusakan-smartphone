// Uji mesin inferensi langsung, tanpa database dan tanpa Docker.
// Jalankan: npm run test:inference
// Harapan: K01 lengkap -> Kerusakan baterai teratas, K02 lengkap -> Kerusakan LCD teratas.
import { combineCf, diagnose } from "../src/lib/inference";
import { DAMAGES, PREMISE_COUNTS, RELATIONS, SYMPTOMS } from "../src/lib/data";

function assert(cond: boolean, msg: string) {
  if (!cond) {
    console.error("GAGAL:", msg);
    process.exitCode = 1;
  } else {
    console.log("OK:", msg);
  }
}

console.log("Jumlah gejala:", SYMPTOMS.length);
console.log("Jumlah kerusakan:", DAMAGES.length);
console.log("Jumlah relasi:", RELATIONS.length);
console.log("Jumlah entri aturan:", PREMISE_COUNTS.totalRuleEntries);

assert(SYMPTOMS.length === 55, "gejala harus 55");
assert(DAMAGES.length === 14, "kerusakan harus 14");
assert(RELATIONS.length === 55, "relasi harus 55");
assert(PREMISE_COUNTS.totalRuleEntries === 69, "entri aturan harus 69");

// CFcombine: 0,9 dan 0,8 = 0,9 + 0,8 x (1 - 0,9) = 0,98
const cf = combineCf(0.9, 0.8);
assert(Math.abs(cf - 0.98) < 0.0001, `CFcombine 0,9 dan 0,8 harus 0,98, dapat ${cf}`);

const k01 = diagnose(["G01", "G02", "G03", "G04", "G05"]);
console.log("K01 lengkap, teratas:", k01[0]?.damage.code, k01[0]?.damage.name, "CF", k01[0]?.cfPercent + "%");
assert(k01[0]?.damage.code === "K01", "K01 lengkap harus menghasilkan Kerusakan baterai teratas");
assert(k01[0] ? k01[0].cf >= 0.6 : false, "CF K01 lengkap harus >= 0,6");

const k02 = diagnose(["G06", "G07", "G08", "G09", "G10", "G11"]);
console.log("K02 lengkap, teratas:", k02[0]?.damage.code, k02[0]?.damage.name, "CF", k02[0]?.cfPercent + "%");
assert(k02[0]?.damage.code === "K02", "K02 lengkap harus menghasilkan Kerusakan LCD teratas");
assert(k02[0] ? k02[0].cf >= 0.6 : false, "CF K02 lengkap harus >= 0,6");

// Satu gejala saja tidak boleh langsung meyakinkan (butuh minimal 2 gejala)
const satu = diagnose(["G02"]);
assert(satu[0] ? !satu[0].confident : false, "satu gejala saja tidak boleh confident");

// Tanpa gejala, hasil kosong
assert(diagnose([]).length === 0, "tanpa gejala hasil harus kosong");

if (!process.exitCode) console.log("Semua uji inferensi lolos.");
