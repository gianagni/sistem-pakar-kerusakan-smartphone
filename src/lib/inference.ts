// Mesin inferensi: Forward Chaining + Certainty Factor.
// Forward Chaining: gejala yang dipilih pengguna dicocokkan dengan bagian IF
// dari setiap rule kerusakan. Certainty Factor: nilai CF tiap gejala yang
// cocok digabung dengan rumus CFcombine = CF1 + CF2 x (1 - CF1).
// Referensi: Shortliffe dan Buchanan (1975), Arhami (2005), Noviardi (2022).

import { DAMAGES, RELATIONS, SYMPTOMS, type Damage } from "./data";

export const MIN_CF = 0.6;
export const MIN_MATCHED_SYMPTOMS = 2;

export function combineCf(cf1: number, cf2: number): number {
  return cf1 + cf2 * (1 - cf1);
}

export function combineCfList(values: number[]): number {
  if (values.length === 0) return 0;
  let result = values[0];
  for (let i = 1; i < values.length; i++) {
    result = combineCf(result, values[i]);
  }
  return result;
}

export type DiagnosisResult = {
  damage: Damage;
  cf: number;
  cfPercent: number;
  matchedSymptoms: { code: string; name: string; cf: number }[];
  confident: boolean;
};

/** 14 aturan gabungan Forward Chaining: satu rule IF-THEN per kerusakan. */
export function forwardChainingRules() {
  return DAMAGES.map((damage) => {
    const relations = RELATIONS.filter((r) => r.damageCode === damage.code);
    return {
      code: `R-${damage.code}`,
      if: relations.map((r) => r.symptomCode),
      then: damage.code,
      name: damage.name,
    };
  });
}

/** 55 aturan CF atomik: satu rule IF gejala THEN kerusakan (CF) per relasi. */
export function atomicCfRules() {
  return RELATIONS.map((r, i) => ({
    code: `R-CF-${String(i + 1).padStart(2, "0")}`,
    if: r.symptomCode,
    then: r.damageCode,
    cf: r.cf,
  }));
}

export function diagnose(selectedCodes: string[]): DiagnosisResult[] {
  const selected = [...new Set(selectedCodes)].filter((code) =>
    SYMPTOMS.some((s) => s.code === code)
  );

  const results: DiagnosisResult[] = DAMAGES.map((damage) => {
    const relations = RELATIONS.filter((r) => r.damageCode === damage.code);
    const matched = relations
      .filter((r) => selected.includes(r.symptomCode))
      .map((r) => {
        const symptom = SYMPTOMS.find((s) => s.code === r.symptomCode)!;
        return { code: symptom.code, name: symptom.name, cf: r.cf };
      });
    const cf = combineCfList(matched.map((m) => m.cf));
    return {
      damage,
      cf,
      cfPercent: Math.round(cf * 1000) / 10,
      matchedSymptoms: matched,
      confident:
        matched.length >= MIN_MATCHED_SYMPTOMS && cf >= MIN_CF,
    };
  });

  return results
    .filter((r) => r.matchedSymptoms.length > 0)
    .sort((a, b) => b.cf - a.cf || b.matchedSymptoms.length - a.matchedSymptoms.length);
}
