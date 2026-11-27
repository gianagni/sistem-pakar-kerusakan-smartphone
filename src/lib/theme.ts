// Palet gaya referensi Pinterest Dito: dashboard medis dengan sidebar navy
// gelap, tile pastel, dan kartu putih membulat. Tidak ada gambar eksternal,
// tidak ada foto dokter. Warna hanya CSS, ikon hanya Lucide (lucide-react).
//
// Arah visual (lihat docs/08-frontend-design-skill.md): "meja kerja
// teknisi". Navy adalah meja kerja, tile pastel adalah baki berisi
// komponen per kerusakan, dan satu angka CF besar adalah hasil ukur
// yang paling penting. Warna pastel per kerusakan dipakai sebagai kode
// kategori, bukan hiasan.

export const NAVY = "#151530";
export const NAVY_SOFT = "#1e1e3d";
export const PAPER = "#eef0f7";
export const INK = "#0f172a";
export const SIGNAL_BG = "#fce7f3";
export const SIGNAL_TEXT = "#9d174d";
export const LINE = "#dbe0ec";

/** Token inti (4-6 warna dasar, sesuai skill frontend-design). */
export const TOKENS = {
  benchNavy: NAVY,
  paper: PAPER,
  ink: INK,
  signalBg: SIGNAL_BG,
  signalText: SIGNAL_TEXT,
  line: LINE,
} as const;

export type Pastel = { bg: string; soft: string; text: string };

export const DAMAGE_PASTEL: Record<string, Pastel> = {
  K01: { bg: "#fce7f3", soft: "#fdf2f8", text: "#9d174d" },
  K02: { bg: "#fef3c7", soft: "#fffbeb", text: "#92400e" },
  K03: { bg: "#dbeafe", soft: "#eff6ff", text: "#1e40af" },
  K04: { bg: "#ede9fe", soft: "#f5f3ff", text: "#5b21b6" },
  K05: { bg: "#d1fae5", soft: "#ecfdf5", text: "#065f46" },
  K06: { bg: "#ffedd5", soft: "#fff7ed", text: "#9a3412" },
  K07: { bg: "#e0f2fe", soft: "#f0f9ff", text: "#075985" },
  K08: { bg: "#ffe4e6", soft: "#fff1f2", text: "#9f1239" },
  K09: { bg: "#ccfbf1", soft: "#f0fdfa", text: "#115e59" },
  K10: { bg: "#e0e7ff", soft: "#eef2ff", text: "#3730a3" },
  K11: { bg: "#ecfccb", soft: "#f7fee7", text: "#3f6212" },
  K12: { bg: "#f5d0fe", soft: "#fdf4ff", text: "#86198f" },
  K13: { bg: "#cffafe", soft: "#ecfeff", text: "#155e75" },
  K14: { bg: "#e5e7eb", soft: "#f9fafb", text: "#374151" },
};

export function damagePastel(code: string): Pastel {
  return DAMAGE_PASTEL[code] ?? { bg: "#f1f5f9", soft: "#f8fafc", text: "#334155" };
}

/** Nama pendek tile dengan title case yang konsisten (Bahasa Indonesia).
    Dulu damageShortName hanya membuang kata "Kerusakan", sehingga nama
    di data ("Kerusakan baterai", "Kerusakan touchscreen", ...) jadi
    huruf kecil semua di tile ("baterai", "touchscreen"). Sekarang ada
    pemetaan eksplisit per kode, jadi tidak ada lagi tile yang huruf
    besarnya acak. */
export const DAMAGE_SHORT_NAME: Record<string, string> = {
  K01: "Baterai",
  K02: "LCD / Display",
  K03: "Touchscreen",
  K04: "Speaker / Audio",
  K05: "Mikrofon",
  K06: "Kamera",
  K07: "Konektor SIM / Sinyal",
  K08: "Port USB / Charging",
  K09: "WiFi",
  K10: "Bluetooth",
  K11: "Sensor",
  K12: "Tombol dan Vibrator",
  K13: "Software / Bootloop",
  K14: "Mainboard / IC Power dan Overheat",
};

export function damageShortName(name: string, code?: string): string {
  if (code && DAMAGE_SHORT_NAME[code]) return DAMAGE_SHORT_NAME[code];
  const short = name.replace(/^Kerusakan\s+/i, "").trim();
  // Fallback: title case per kata, kecuali kata sambung dan akronim.
  const keepLower = new Set(["dan", "di", "ke", "dari"]);
  const keepUpper = new Set(["lcd", "sim", "usb", "wifi", "ic"]);
  return short
    .split(/\s+/)
    .map((w) => {
      const lower = w.toLowerCase();
      if (keepLower.has(lower)) return lower;
      if (keepUpper.has(lower)) return lower === "wifi" ? "WiFi" : lower.toUpperCase();
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

/** Nama lengkap kerusakan dengan title case yang sama, untuk judul
    grup konsultasi dan kartu hasil. */
export function damageDisplayName(name: string, code?: string): string {
  if (code && DAMAGE_SHORT_NAME[code]) return `Kerusakan ${DAMAGE_SHORT_NAME[code]}`;
  return name;
}
