import { DAMAGES, PREMISE_COUNTS, RELATIONS, SYMPTOMS } from "@/lib/data";
import { atomicCfRules, forwardChainingRules } from "@/lib/inference";

export default function BasisPengetahuanPage() {
  const fcRules = forwardChainingRules();
  const cfRules = atomicCfRules();
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Basis Pengetahuan</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Semua gejala, kerusakan, relasi, dan aturan yang dipakai mesin inferensi.
        </p>
      </div>
      <section className="grid grid-cols-2 gap-px border-y border-[#dbe0ec] py-4 text-left sm:grid-cols-4">
        <div className="px-3 py-1 first:pl-0"><p className="text-2xl font-bold text-[#9d174d]">{PREMISE_COUNTS.symptoms}</p><p className="text-xs text-slate-600">Gejala unik</p></div>
        <div className="px-3 py-1"><p className="text-2xl font-bold text-[#92400e]">14</p><p className="text-xs text-slate-600">Kerusakan</p></div>
        <div className="px-3 py-1"><p className="text-2xl font-bold text-[#1e40af]">{PREMISE_COUNTS.relations}</p><p className="text-xs text-slate-600">Pasangan premis</p></div>
        <div className="px-3 py-1"><p className="text-2xl font-bold text-[#5b21b6]">{PREMISE_COUNTS.totalRuleEntries}</p><p className="text-xs text-slate-600">Entri aturan</p></div>
      </section>
      <p className="text-sm text-slate-600">
        Hitungan premis: 55 gejala unik, 55 pasangan premis, 14 aturan
        Forward Chaining + 55 aturan CF atomik = 69 entri aturan. Semua angka
        di atas 45.
      </p>

      <section className="rounded-2xl border border-[#dbe0ec] bg-white p-5">
        <h2 className="text-lg font-bold">Tabel Gejala (55)</h2>
        <table className="mt-3 w-full text-sm">
          <thead><tr className="border-b text-left"><th className="py-2">Kode</th><th>Gejala</th></tr></thead>
          <tbody>
            {SYMPTOMS.map((s) => (
              <tr key={s.code} className="border-b"><td className="py-1 font-mono">{s.code}</td><td>{s.name}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="rounded-2xl border border-[#dbe0ec] bg-white p-5">
        <h2 className="text-lg font-bold">Tabel Kerusakan (14)</h2>
        <table className="mt-3 w-full text-sm">
          <thead><tr className="border-b text-left"><th className="py-2">Kode</th><th>Kerusakan</th><th>Solusi</th></tr></thead>
          <tbody>
            {DAMAGES.map((d) => (
              <tr key={d.code} className="border-b"><td className="py-1 font-mono">{d.code}</td><td>{d.name}</td><td>{d.solution}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="rounded-2xl border border-[#dbe0ec] bg-white p-5">
        <h2 className="text-lg font-bold">Tabel Relasi Gejala-Kerusakan (55)</h2>
        <table className="mt-3 w-full text-sm">
          <thead><tr className="border-b text-left"><th className="py-2">Gejala</th><th>Kerusakan</th><th>CF</th></tr></thead>
          <tbody>
            {RELATIONS.map((r, i) => (
              <tr key={i} className="border-b"><td className="py-1 font-mono">{r.symptomCode}</td><td className="font-mono">{r.damageCode}</td><td>{r.cf}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="rounded-2xl border border-[#dbe0ec] bg-white p-5">
        <h2 className="text-lg font-bold">Aturan Forward Chaining (14)</h2>
        <ul className="mt-3 space-y-1 text-sm">
          {fcRules.map((r) => (
            <li key={r.code} className="font-mono text-xs">IF {r.if.join(" AND ")} THEN {r.then} ({r.name})</li>
          ))}
        </ul>
        <h2 className="mt-6 text-lg font-bold">Aturan CF Atomik (55)</h2>
        <ul className="mt-3 space-y-1 text-sm">
          {cfRules.map((r) => (
            <li key={r.code} className="font-mono text-xs">IF {r.if} THEN {r.then} (CF {r.cf})</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
