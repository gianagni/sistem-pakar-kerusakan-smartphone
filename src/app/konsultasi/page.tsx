"use client";

// Konsultasi, revamp 27 Nov 2026: hierarchy dirapikan.
// Urutan baca: judul halaman (H1) -> grup kerusakan (judul grup jauh
// lebih kecil) -> gejala (isi kecil) -> bar Diagnosa yang menempel
// (satu CTA utama) -> hasil diagnosa (paling menonjol, angka CF besar
// yang menghitung naik). Hasil tidak lagi tenggelam di antara checklist.

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Loader2, Sparkles } from "lucide-react";
import DamageIcon from "@/components/DamageIcon";
import { CountUp, Reveal } from "@/components/motion";
import { DAMAGES, RELATIONS, SYMPTOMS, formatRupiah } from "@/lib/data";
import { MIN_CF } from "@/lib/inference";
import { damageDisplayName, damagePastel } from "@/lib/theme";

type Result = {
  damage: { code: string; name: string; solution: string; costMin: number; costMax: number };
  cf: number;
  cfPercent: number;
  matchedSymptoms: { code: string; name: string; cf: number }[];
  confident: boolean;
};

export default function KonsultasiPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [results, setResults] = useState<Result[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Tile di beranda mengarah ke #K01..#K14: gulir ke grup kerusakan itu.
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    const el = document.getElementById(hash);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
  }, []);

  const grouped = useMemo(
    () =>
      DAMAGES.map((damage) => ({
        damage,
        symptoms: RELATIONS.filter((r) => r.damageCode === damage.code).map(
          (r) => SYMPTOMS.find((s) => s.code === r.symptomCode)!
        ),
      })),
    []
  );

  function toggle(code: string) {
    setSelected((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  }

  async function diagnose() {
    if (selected.length === 0) {
      setError("Pilih minimal 1 gejala terlebih dahulu.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms: selected }),
      });
      const data = await res.json();
      setResults(data.results as Result[]);
      setTimeout(() => {
        document.getElementById("hasil-diagnosa")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch {
      setError("Gagal menghitung diagnosa. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Header halaman: H1, lalu satu kalimat penjelasan kecil. */}
      <Reveal>
        <div className="rounded-3xl border border-[#dbe0ec] bg-white p-6 md:p-7">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Konsultasi</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            Centang semua gejala yang dialami HP kamu. Gejala dikelompokkan
            per kerusakan supaya mudah dibaca. Klik tile di beranda untuk
            langsung lompat ke salah satu kerusakan di bawah.
          </p>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#fce7f3] px-3 py-1 text-xs font-semibold text-[#9d174d]">
            <Sparkles className="h-3.5 w-3.5" />
            {selected.length} gejala dipilih
          </p>
        </div>
      </Reveal>

      {/* Grup kerusakan: judul grup text-base (jauh di bawah H1), gejala
          text-sm, jarak antar grup 2rem supaya ritmenya jelas. */}
      <div className="space-y-6">
        {grouped.map(({ damage, symptoms }) => {
          const pastel = damagePastel(damage.code);
          const chosen = symptoms.filter((s) => selected.includes(s.code)).length;
          return (
            <section
              key={damage.code}
              id={damage.code}
              className="scroll-mt-6 overflow-hidden rounded-3xl border border-[#dbe0ec] bg-white shadow-sm"
            >
              <div className="flex items-center gap-3 px-5 py-4" style={{ backgroundColor: pastel.bg }}>
                <span className="icon-badge flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white" style={{ color: pastel.text }}>
                  <DamageIcon code={damage.code} className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-base font-bold leading-snug">
                    {damageDisplayName(damage.name, damage.code)}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {damage.code}, {symptoms.length} gejala
                    {chosen > 0 ? `, ${chosen} dipilih` : ""}
                  </p>
                </div>
                {chosen > 0 && (
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-bold" style={{ color: pastel.text }}>
                    {chosen} dipilih
                  </span>
                )}
              </div>
              <div className="space-y-1 p-4">
                {symptoms.map((s) => {
                  const checked = selected.includes(s.code);
                  return (
                    <label
                      key={s.code}
                      className={`flex cursor-pointer items-start gap-3 rounded-2xl px-3 py-2.5 text-sm transition-colors ${
                        checked ? "bg-[#fdf2f8] ring-1 ring-[#f9a8d4]" : "hover:bg-slate-50"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggle(s.code)}
                        className="check-pop mt-0.5 h-5 w-5 shrink-0 accent-pink-600"
                      />
                      <span className="leading-relaxed">
                        <span className="text-xs font-medium text-slate-500">{s.code}</span> {s.name}
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {error && <p className="rounded-2xl bg-red-100 p-3 text-sm text-red-800">{error}</p>}

      {/* Bar aksi menempel: satu CTA utama yang selalu terlihat, jadi
          pengguna tidak perlu gulir ke bawah untuk menekan Diagnosa. */}
      <div className="sticky bottom-4 z-10">
        <motion.div whileTap={{ scale: 0.98 }} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#dbe0ec] bg-white/95 p-4 shadow-xl backdrop-blur">
          <p className="text-sm text-slate-600">
            <span className="text-base font-bold text-slate-900">{selected.length}</span> gejala dipilih
            <span className="block text-xs text-slate-500">Minimal 1 gejala, makin banyak makin yakin hasilnya.</span>
          </p>
          <button
            onClick={diagnose}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full bg-[#151530] px-7 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-[#232350] disabled:opacity-50"
          >
            {loading && <Loader2 className="h-5 w-5 animate-spin" />}
            {loading ? "Menghitung..." : "Diagnosa"}
          </button>
        </motion.div>
      </div>

      {results && (
        <section id="hasil-diagnosa" className="scroll-mt-6 space-y-5">
          <Reveal>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Hasil Diagnosa</h2>
            <p className="mt-1 text-sm text-slate-600">
              Diurutkan dari yang paling yakin. Hasil teratas adalah yang paling cocok.
            </p>
          </Reveal>
          {results.length === 0 && <p>Tidak ada kerusakan yang cocok.</p>}
          {results[0] && results[0].cf < MIN_CF && (
            <p className="rounded-2xl bg-amber-100 p-4 text-sm text-amber-900">
              Hasil tidak meyakinkan (CF tertinggi di bawah 60 persen). Sarankan
              bawa HP ke teknisi untuk pemeriksaan langsung.
            </p>
          )}
          {results.map((r, i) => {
            const pastel = damagePastel(r.damage.code);
            // Hasil teratas adalah satu-satunya tempat yang berani:
            // panel navy dengan angka CF besar yang menghitung naik.
            if (i === 0) {
              return (
                <motion.article
                  key={r.damage.code}
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 220, damping: 22 }}
                  className="overflow-hidden rounded-3xl bg-[#151530] text-white shadow-xl"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 px-6 py-6">
                    <div className="flex items-center gap-4">
                      <span className="icon-badge flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-[#151530]">
                        <DamageIcon code={r.damage.code} className="h-7 w-7" />
                      </span>
                      <div>
                        <p className="text-xs font-medium text-slate-300">Hasil paling cocok</p>
                        <h3 className="text-xl font-bold leading-snug">{damageDisplayName(r.damage.name, r.damage.code)}</h3>
                        <p className="text-xs text-slate-300">
                          {r.damage.code}, {r.matchedSymptoms.length} gejala cocok
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <CountUp value={r.cfPercent} className="text-6xl font-bold leading-none text-[#fce7f3]" />
                      <p className="mt-1 text-xs text-slate-300">Nilai CF</p>
                    </div>
                  </div>
                  <div className="space-y-2 border-t border-white/15 px-6 py-5 text-sm leading-relaxed">
                    <p className="text-slate-200">
                      <strong>Gejala yang cocok:</strong>{" "}
                      {r.matchedSymptoms.map((m) => `${m.code} (${Math.round(m.cf * 100)}%)`).join(", ")}
                    </p>
                    <p>
                      <strong>Solusi:</strong> {r.damage.solution}
                    </p>
                    <p>
                      <strong>Estimasi biaya awal:</strong> {formatRupiah(r.damage.costMin)} - {formatRupiah(r.damage.costMax)}
                    </p>
                    {!r.confident && (
                      <p className="text-xs text-amber-300">
                        Hasil ini belum meyakinkan (butuh minimal 2 gejala dan CF minimal 60 persen).
                      </p>
                    )}
                  </div>
                </motion.article>
              );
            }
            return (
              <motion.article
                key={r.damage.code}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * i, type: "spring", stiffness: 240, damping: 24 }}
                className="overflow-hidden rounded-3xl border border-[#dbe0ec] border-l-8 bg-white shadow-sm"
                style={{ borderLeftColor: pastel.bg }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span className="icon-badge flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white" style={{ color: pastel.text }}>
                      <DamageIcon code={r.damage.code} className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold leading-snug">{damageDisplayName(r.damage.name, r.damage.code)}</h3>
                      <p className="text-xs text-slate-600">
                        {r.damage.code}, {r.matchedSymptoms.length} gejala cocok
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#fce7f3] px-4 py-1.5 text-sm font-bold text-[#9d174d]">
                    CF {r.cfPercent}%
                  </span>
                </div>
                <div className="space-y-2 px-5 pb-5 text-sm leading-relaxed">
                  <p className="text-slate-700">
                    <strong>Gejala yang cocok:</strong>{" "}
                    {r.matchedSymptoms.map((m) => `${m.code} (${Math.round(m.cf * 100)}%)`).join(", ")}
                  </p>
                  <p>
                    <strong>Solusi:</strong> {r.damage.solution}
                  </p>
                  <p className="rounded-xl bg-slate-50 px-3 py-2">
                    <strong>Estimasi biaya awal:</strong> {formatRupiah(r.damage.costMin)} - {formatRupiah(r.damage.costMax)}
                  </p>
                  {!r.confident && (
                    <p className="text-xs text-amber-700">
                      Hasil ini belum meyakinkan (butuh minimal 2 gejala dan CF minimal 60 persen).
                    </p>
                  )}
                </div>
              </motion.article>
            );
          })}
          <p className="text-xs text-slate-500">
            Estimasi biaya adalah estimasi awal yang wajib divalidasi teknisi.
          </p>
        </section>
      )}
    </div>
  );
}
