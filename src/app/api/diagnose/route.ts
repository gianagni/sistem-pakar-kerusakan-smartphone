import { NextResponse } from "next/server";
import { diagnose } from "@/lib/inference";
import { addConsultation } from "@/lib/store";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const symptoms = Array.isArray(body.symptoms) ? body.symptoms : [];
  if (symptoms.length === 0) {
    return NextResponse.json({ error: "Pilih minimal 1 gejala." }, { status: 400 });
  }
  const results = diagnose(symptoms);
  const top = results[0] ?? null;
  addConsultation({
    selectedSymptomCodes: symptoms,
    resultDamageCode: top ? top.damage.code : null,
    resultCf: top ? Math.round(top.cf * 1000) / 1000 : null,
  });
  return NextResponse.json({ results });
}
