"use client";

import { useEffect, useState } from "react";

type Store = {
  symptoms: { code: string; name: string }[];
  damages: { code: string; name: string; solution: string; costMin: number; costMax: number }[];
  relations: { symptomCode: string; damageCode: string; cf: number }[];
  consultations: { id: number; selectedSymptomCodes: string[]; resultDamageCode: string | null; resultCf: number | null; createdAt: string }[];
};

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [store, setStore] = useState<Store | null>(null);
  const [tab, setTab] = useState<"gejala" | "kerusakan" | "relasi" | "riwayat">("gejala");
  const [notice, setNotice] = useState("");

  async function load() {
    const res = await fetch("/api/admin/data");
    if (res.ok) {
      setStore(await res.json());
      setLoggedIn(true);
    }
  }
  useEffect(() => {
    load();
  }, []);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (res.ok) {
      setLoginError("");
      await load();
    } else {
      setLoginError("Login gagal. Periksa username dan password, atau isi ADMIN_PASSWORD_HASH di .env.");
    }
  }

  async function callApi(body: unknown) {
    const res = await fetch("/api/admin/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (res.ok) {
      setNotice("Tersimpan.");
      await load();
    } else {
      setNotice(data.error || "Gagal menyimpan.");
    }
  }

  if (!loggedIn) {
    return (
      <div className="mx-auto max-w-md space-y-4 rounded-2xl border border-[#dbe0ec] bg-white p-6">
        <h1 className="text-xl font-bold">Login Admin</h1>
        <p className="text-sm text-slate-600">
          Login admin memakai akun dari env (ADMIN_USERNAME dan
          ADMIN_PASSWORD_HASH). Lihat .env.example.
        </p>
        <form onSubmit={login} className="space-y-3">
          <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" className="w-full rounded border px-3 py-2" />
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="w-full rounded border px-3 py-2" />
          {loginError && <p className="text-sm text-red-700">{loginError}</p>}
          <button className="w-full rounded-lg bg-[#151530] px-4 py-2 font-semibold text-white">Masuk</button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">Admin</h1>
        <button
          onClick={async () => { await fetch("/api/admin/logout", { method: "POST" }); setLoggedIn(false); setStore(null); }}
          className="rounded-lg border px-3 py-2 text-sm"
        >
          Keluar
        </button>
      </div>
      <p className="rounded-lg bg-amber-100 p-3 text-sm text-amber-900">
        Nilai CF dan estimasi biaya di sini adalah estimasi awal yang wajib
        divalidasi teknisi. Perubahan di halaman ini tersimpan di database
        bila DATABASE_URL tersedia, atau di memori server bila tidak.
      </p>
      {notice && <p className="text-sm text-green-700">{notice}</p>}
      <div className="flex flex-wrap gap-2">
        {(["gejala", "kerusakan", "relasi", "riwayat"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-full px-4 py-2 text-sm ${tab === t ? "bg-[#151530] text-white" : "border border-[#dbe0ec] bg-white"}`}>
            {t === "gejala" ? "Gejala" : t === "kerusakan" ? "Kerusakan" : t === "relasi" ? "Relasi dan CF" : "Riwayat Konsultasi"}
          </button>
        ))}
      </div>

      {tab === "gejala" && store && (
        <section className="rounded-2xl border border-[#dbe0ec] bg-white p-5">
          <h2 className="font-bold">Gejala ({store.symptoms.length})</h2>
          <ul className="mt-3 space-y-1 text-sm">
            {store.symptoms.map((s) => (
              <li key={s.code} className="flex justify-between gap-2 border-b py-1">
                <span><span className="font-mono">{s.code}</span> {s.name}</span>
                <button className="text-red-700" onClick={() => callApi({ type: "symptom", action: "delete", code: s.code })}>Hapus</button>
              </li>
            ))}
          </ul>
          <form
            className="mt-4 flex flex-wrap gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              callApi({ type: "symptom", action: "add", code: String(f.get("code")), name: String(f.get("name")) });
            }}
          >
            <input name="code" placeholder="Kode, mis. G56" className="rounded border px-3 py-2 text-sm" required />
            <input name="name" placeholder="Nama gejala" className="flex-1 rounded border px-3 py-2 text-sm" required />
            <button className="rounded-lg bg-[#151530] px-4 py-2 text-sm text-white">Tambah</button>
          </form>
        </section>
      )}

      {tab === "kerusakan" && store && (
        <section className="rounded-2xl border border-[#dbe0ec] bg-white p-5">
          <h2 className="font-bold">Kerusakan ({store.damages.length})</h2>
          <ul className="mt-3 space-y-1 text-sm">
            {store.damages.map((d) => (
              <li key={d.code} className="flex justify-between gap-2 border-b py-1">
                <span><span className="font-mono">{d.code}</span> {d.name} - {d.solution}</span>
                <button className="text-red-700" onClick={() => callApi({ type: "damage", action: "delete", code: d.code })}>Hapus</button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tab === "relasi" && store && (
        <section className="rounded-2xl border border-[#dbe0ec] bg-white p-5">
          <h2 className="font-bold">Relasi dan CF ({store.relations.length})</h2>
          <ul className="mt-3 space-y-1 text-sm">
            {store.relations.map((r, i) => (
              <li key={i} className="border-b py-1 font-mono">{r.symptomCode} -&gt; {r.damageCode} (CF {r.cf})</li>
            ))}
          </ul>
          <form
            className="mt-4 flex flex-wrap gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              callApi({ type: "relation", action: "add", symptomCode: String(f.get("symptomCode")), damageCode: String(f.get("damageCode")), cf: Number(f.get("cf")) });
            }}
          >
            <input name="symptomCode" placeholder="G01" className="rounded border px-3 py-2 text-sm" required />
            <input name="damageCode" placeholder="K01" className="rounded border px-3 py-2 text-sm" required />
            <input name="cf" type="number" step="0.1" min="0" max="1" placeholder="CF 0,8" className="rounded border px-3 py-2 text-sm" required />
            <button className="rounded-lg bg-[#151530] px-4 py-2 text-sm text-white">Tambah / Ubah CF</button>
          </form>
        </section>
      )}

      {tab === "riwayat" && store && (
        <section className="rounded-2xl border border-[#dbe0ec] bg-white p-5">
          <h2 className="font-bold">Riwayat Konsultasi ({store.consultations.length})</h2>
          {store.consultations.length === 0 && <p className="mt-2 text-sm text-slate-600">Belum ada konsultasi yang tersimpan di sesi ini.</p>}
          <ul className="mt-3 space-y-2 text-sm">
            {store.consultations.map((c) => (
              <li key={c.id} className="border-b py-1">
                #{c.id} - {c.selectedSymptomCodes.join(", ")} -&gt; {c.resultDamageCode ?? "-"} (CF {c.resultCf ?? "-"})
                <span className="block text-xs text-slate-500">{c.createdAt}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
