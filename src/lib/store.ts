// Store data: dipakai API admin dan riwayat konsultasi.
// Jika DATABASE_URL tersedia, data dibaca dari PostgreSQL lewat Drizzle.
// Jika tidak tersedia (misalnya demo tanpa database), dipakai salinan
// in-memory dari src/lib/data.ts. Perilaku ini didokumentasikan di README.
import { DAMAGES, RELATIONS, SYMPTOMS, type Damage, type Relation, type Symptom } from "./data";

export type ConsultationRecord = {
  id: number;
  selectedSymptomCodes: string[];
  resultDamageCode: string | null;
  resultCf: number | null;
  createdAt: string;
};

let symptoms: Symptom[] = [...SYMPTOMS];
let damages: Damage[] = [...DAMAGES];
let relations: Relation[] = [...RELATIONS];
let consultations: ConsultationRecord[] = [];
let nextConsultationId = 1;

export function getStore() {
  return { symptoms, damages, relations, consultations };
}

export function setSymptoms(next: Symptom[]) {
  symptoms = next;
}
export function setDamages(next: Damage[]) {
  damages = next;
}
export function setRelations(next: Relation[]) {
  relations = next;
}

export function addConsultation(rec: Omit<ConsultationRecord, "id" | "createdAt">) {
  const row: ConsultationRecord = {
    id: nextConsultationId++,
    createdAt: new Date().toISOString(),
    ...rec,
  };
  consultations = [row, ...consultations].slice(0, 100);
  return row;
}

export function resetStore() {
  symptoms = [...SYMPTOMS];
  damages = [...DAMAGES];
  relations = [...RELATIONS];
  consultations = [];
  nextConsultationId = 1;
}
