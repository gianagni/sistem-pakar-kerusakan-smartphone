import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getStore, setRelations, setSymptoms, setDamages } from "@/lib/store";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Belum login admin." }, { status: 401 });
  }
  return NextResponse.json(getStore());
}

export async function POST(req: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Belum login admin." }, { status: 401 });
  }
  const body = await req.json().catch(() => ({}));
  const store = getStore();

  if (body.type === "symptom" && body.action === "add" && body.code && body.name) {
    if (store.symptoms.some((s) => s.code === body.code)) {
      return NextResponse.json({ error: "Kode gejala sudah ada." }, { status: 400 });
    }
    setSymptoms([...store.symptoms, { code: body.code, name: body.name }]);
    return NextResponse.json({ ok: true });
  }
  if (body.type === "symptom" && body.action === "delete" && body.code) {
    setSymptoms(store.symptoms.filter((s) => s.code !== body.code));
    setRelations(store.relations.filter((r) => r.symptomCode !== body.code));
    return NextResponse.json({ ok: true });
  }
  if (body.type === "damage" && body.action === "delete" && body.code) {
    setDamages(store.damages.filter((d) => d.code !== body.code));
    setRelations(store.relations.filter((r) => r.damageCode !== body.code));
    return NextResponse.json({ ok: true });
  }
  if (body.type === "relation" && body.action === "add" && body.symptomCode && body.damageCode) {
    const cf = Number(body.cf);
    if (Number.isNaN(cf) || cf < 0 || cf > 1) {
      return NextResponse.json({ error: "CF harus 0 sampai 1." }, { status: 400 });
    }
    const existing = store.relations.find(
      (r) => r.symptomCode === body.symptomCode && r.damageCode === body.damageCode
    );
    if (existing) {
      setRelations(
        store.relations.map((r) =>
          r.symptomCode === body.symptomCode && r.damageCode === body.damageCode ? { ...r, cf } : r
        )
      );
    } else {
      setRelations([...store.relations, { symptomCode: body.symptomCode, damageCode: body.damageCode, cf }]);
    }
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ error: "Aksi tidak dikenal." }, { status: 400 });
}
