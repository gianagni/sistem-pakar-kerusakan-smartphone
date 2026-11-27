"use client";

// Beranda, revamp 27 Nov 2026: hierarchy dirapikan dulu, baru motion.
// Urutan baca satu arah, dari atas ke bawah:
//   1. H1 "HP kamu kenapa?" (paling besar, satu-satunya yang besar)
//   2. CTA Mulai Konsultasi (satu tombol utama)
//   3. Angka premis (sekunder, kecil, satu baris redup)
//   4. Grid tile kerusakan (H2 jauh lebih kecil dari H1)
//   5. Cara Memakai (paling tenang)
// Tidak ada dua elemen yang ukurannya mirip tapi perannya beda.

import Link from "next/link";
import { motion } from "framer-motion";
import { BatteryCharging, Smartphone, Sparkles, Wrench } from "lucide-react";
import DamageIcon from "@/components/DamageIcon";
import { Reveal, Stagger, staggerItem } from "@/components/motion";
import { DAMAGES, PREMISE_COUNTS, RELATIONS } from "@/lib/data";
import { damagePastel, damageShortName } from "@/lib/theme";

export default function Home() {
  return (
    <div className="space-y-12">
      {/* Hero: satu hal utama. Judul paling besar, CTA kedua, angka
          premis ketiga dan kecil. Ikon melayang di kanan adalah satu
          momen lucu, bukan hiasan di tiap sudut. */}
      <section className="relative overflow-hidden rounded-3xl bg-[#151530] p-7 text-white shadow-xl md:p-10">
        {/* Glow lembut di belakang hero, berdenyut pelan. */}
        <div aria-hidden="true" className="animate-glow pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#9d174d]/40 blur-3xl" />
        <div aria-hidden="true" className="animate-glow pointer-events-none absolute -bottom-28 -left-10 h-64 w-64 rounded-full bg-indigo-500/30 blur-3xl" />

        {/* Maskot meja kerja: HP, kunci inggris, dan percik, melayang
            dengan kecepatan berbeda. Disembunyikan di layar kecil supaya
            tidak berebut perhatian dengan judul. */}
        <div aria-hidden="true" className="pointer-events-none absolute right-8 top-8 hidden items-start gap-3 md:flex">
          <span className="animate-float-slow flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-amber-300">
            <Wrench className="h-6 w-6" />
          </span>
          <span className="animate-float mt-8 flex h-16 w-16 items-center justify-center rounded-full bg-[#fce7f3] text-[#9d174d] shadow-lg">
            <Smartphone className="h-8 w-8" />
          </span>
          <span className="animate-float-slow flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-emerald-300">
            <BatteryCharging className="h-5 w-5" />
          </span>
          <span className="animate-float mt-16 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-pink-300">
            <Sparkles className="h-5 w-5" />
          </span>
        </div>

        <div className="relative">
          <Reveal>
            <p className="text-xs font-medium text-slate-400">
              Sistem Pakar &middot; Forward Chaining + Certainty Factor
            </p>
            <h1 className="mt-3 max-w-xl text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              HP kamu kenapa?
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
              Pilih kerusakan yang paling dekat dengan yang kamu alami, lalu
              centang gejalanya. Sistem menghitung seberapa yakin tiap
              kerusakan dari gejala yang kamu pilih.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                <Link
                  href="/konsultasi"
                  className="inline-block rounded-full bg-[#fce7f3] px-7 py-3.5 text-base font-bold text-[#151530] shadow-lg transition hover:bg-white"
                >
                  Mulai Konsultasi
                </Link>
              </motion.div>
              <Link
                href="/basis-pengetahuan"
                className="rounded-full border border-white/25 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-white/60 hover:text-white"
              >
                Lihat Basis Pengetahuan
              </Link>
            </div>
          </Reveal>

          {/* Angka premis: sekunder, kecil, satu baris. Dulu angkanya
              setinggi judul dan bersaing dengannya; sekarang hanya
              catatan kecil di bawah CTA. */}
          <p className="mt-8 border-t border-white/10 pt-5 text-xs leading-relaxed text-slate-400">
            <span className="font-bold text-white">55</span> gejala &middot;{" "}
            <span className="font-bold text-white">14</span> kerusakan &middot;{" "}
            <span className="font-bold text-white">55</span> pasangan premis &middot;{" "}
            <span className="font-bold text-white">{PREMISE_COUNTS.totalRuleEntries}</span> entri aturan
          </p>
        </div>
      </section>

      {/* Baki komponen: H2 jauh lebih kecil dari H1, tile masuk
          bertahap saat load, ikon goyang saat hover. */}
      <section aria-label="Daftar kerusakan">
        <Reveal>
          <h2 className="text-xl font-bold md:text-2xl">Pilih kerusakan yang paling dekat</h2>
          <p className="mt-1 text-sm text-slate-600">
            Klik satu tile untuk langsung lompat ke gejalanya di halaman Konsultasi.
          </p>
        </Reveal>
        <Stagger className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4" stagger={0.035}>
          {DAMAGES.map((damage) => {
            const pastel = damagePastel(damage.code);
            const count = RELATIONS.filter((r) => r.damageCode === damage.code).length;
            return (
              <motion.div key={damage.code} variants={staggerItem} whileHover={{ y: -5 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href={`/konsultasi#${damage.code}`}
                  className="group block rounded-3xl border border-transparent p-5 text-left shadow-sm transition-shadow hover:border-slate-300 hover:shadow-lg"
                  style={{ backgroundColor: pastel.bg }}
                >
                  <span
                    className="icon-badge flex h-12 w-12 items-center justify-center rounded-full bg-white"
                    style={{ color: pastel.text }}
                  >
                    <DamageIcon code={damage.code} className="h-6 w-6" />
                  </span>
                  <span className="mt-4 block text-base font-bold leading-snug text-slate-900">
                    {damageShortName(damage.name, damage.code)}
                  </span>
                  <span className="mt-1 block text-xs text-slate-600">
                    {damage.code}, {count} gejala
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </Stagger>
      </section>

      {/* Cara memakai: paling tenang, H2 sama besar dengan section di
          atasnya, langkah bernomor dengan jarak yang konsisten. */}
      <Reveal>
        <section className="rounded-3xl border border-[#dbe0ec] bg-white p-6 md:p-8">
          <h2 className="text-xl font-bold md:text-2xl">Cara memakai</h2>
          <ol className="mt-5 space-y-4">
            {[
              "Centang semua gejala yang dialami HP kamu di halaman Konsultasi.",
              "Klik Diagnosa. Sistem menghitung nilai CF tiap kerusakan.",
              "Baca hasil teratas, gejala yang cocok, solusi, dan estimasi biaya.",
              "Jika hasil di bawah 60 persen, bawa HP ke teknisi untuk pemeriksaan langsung.",
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#fce7f3] text-sm font-bold text-[#9d174d]">
                  {i + 1}
                </span>
                <span className="pt-0.5 text-sm leading-relaxed text-slate-700">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500">
            Hasil sistem ini adalah perkiraan awal, bukan vonis final. Perbaikan
            tetap dilakukan teknisi.
          </p>
        </section>
      </Reveal>
    </div>
  );
}
