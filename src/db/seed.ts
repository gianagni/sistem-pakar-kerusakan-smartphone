// Seed database: membuat tabel bila belum ada, lalu mengisi 55 gejala,
// 14 kerusakan, dan 55 relasi dari src/lib/data.ts.
// Jalankan: npm run db:seed (butuh DATABASE_URL, lihat .env.example).
// Nilai CF dan estimasi biaya adalah estimasi awal yang wajib divalidasi teknisi.
import { Pool } from "pg";
import { DAMAGES, RELATIONS, SYMPTOMS } from "../lib/data";

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error("DATABASE_URL belum diisi. Salin .env.example menjadi .env.");
    process.exit(1);
  }
  const pool = new Pool({ connectionString: url });
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS symptoms (
        id SERIAL PRIMARY KEY,
        code VARCHAR(10) NOT NULL UNIQUE,
        name TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS damages (
        id SERIAL PRIMARY KEY,
        code VARCHAR(10) NOT NULL UNIQUE,
        name TEXT NOT NULL,
        solution TEXT NOT NULL,
        cost_min INTEGER NOT NULL,
        cost_max INTEGER NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS symptom_damage (
        id SERIAL PRIMARY KEY,
        symptom_code VARCHAR(10) NOT NULL,
        damage_code VARCHAR(10) NOT NULL,
        cf_value NUMERIC(3,2) NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS consultations (
        id SERIAL PRIMARY KEY,
        selected_symptom_codes JSONB NOT NULL,
        result_damage_code VARCHAR(10),
        result_cf NUMERIC(4,3),
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS admin_users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(100) NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);
    for (const s of SYMPTOMS) {
      await pool.query(
        "INSERT INTO symptoms (code, name) VALUES ($1, $2) ON CONFLICT (code) DO UPDATE SET name = EXCLUDED.name",
        [s.code, s.name]
      );
    }
    for (const d of DAMAGES) {
      await pool.query(
        "INSERT INTO damages (code, name, solution, cost_min, cost_max) VALUES ($1, $2, $3, $4, $5) ON CONFLICT (code) DO UPDATE SET name = EXCLUDED.name, solution = EXCLUDED.solution, cost_min = EXCLUDED.cost_min, cost_max = EXCLUDED.cost_max",
        [d.code, d.name, d.solution, d.costMin, d.costMax]
      );
    }
    await pool.query("DELETE FROM symptom_damage");
    for (const r of RELATIONS) {
      await pool.query(
        "INSERT INTO symptom_damage (symptom_code, damage_code, cf_value) VALUES ($1, $2, $3)",
        [r.symptomCode, r.damageCode, r.cf]
      );
    }
    const counts = await pool.query(
      "SELECT (SELECT count(*) FROM symptoms) AS gejala, (SELECT count(*) FROM damages) AS kerusakan, (SELECT count(*) FROM symptom_damage) AS relasi"
    );
    console.log("Seed selesai:", counts.rows[0]);
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
